<?php
declare(strict_types=1);

/*
 * PHP 7.4+; no Composer packages or additional project files are required.
 * The ONLY recipient is "email" in config/config.js (read afresh on every POST).
 * Keep that file as window.siteConfig = { ...valid JSON... }; with quoted keys,
 * no comments, functions or trailing commas inside the configuration object.
 *
 * Hosting setup (DigitalOcean / Hetzner via Ploi, or shared hosting / Hostinger):
 * - Enable PHP for contact.php. A static-only host cannot run this handler.
 * - With an existing mail relay, leave CONTACT_SMTP_HOST empty to use mail().
 * - Otherwise set these variables in the PHP-FPM / hosting environment, or edit
 *   their defaults below IN THIS PHP FILE. A .env file is not loaded by this code.
 *   CONTACT_MAIL_FROM: a sender authorised by the mail provider, e.g. forms@your-domain.tld
 *   CONTACT_SMTP_HOST: the mail provider's SMTP hostname
 *   CONTACT_SMTP_PORT: 587 (STARTTLS), 465 (implicit TLS), or a supported alternative
 *   CONTACT_SMTP_ENCRYPTION: tls (STARTTLS) or ssl (implicit TLS)
 *   CONTACT_SMTP_USERNAME / CONTACT_SMTP_PASSWORD: the provider's credentials
 * - Never put SMTP passwords in config.js: that file is public.
 * - DigitalOcean blocks 25/465/587; use a provider offering STARTTLS on 2525,
 *   if permitted by your network. Hetzner Cloud allows 587 by default.
 * - Configure SPF/DKIM for the SENDING domain in DNS (Cloudflare if used).
 * - Behind Cloudflare, configure trusted real-IP handling in the web server so
 *   REMOTE_ADDR is the visitor IP. Do not blindly trust client-supplied IP headers.
 * - Exclude config/config.js from long-lived CDN caches, and purge it after edits.
 *   Do not cache contact.php responses or block its same-origin POSTs in the WAF.
 * A successful response means the mail transport accepted the message, not that
 * the destination mailbox has confirmed delivery. Test the final mailbox after deploy.
 */
$mailSettings = [
    'from' => getenv('CONTACT_MAIL_FROM') ?: '',
    'host' => getenv('CONTACT_SMTP_HOST') ?: '',
    'port' => getenv('CONTACT_SMTP_PORT') ?: '587',
    'encryption' => getenv('CONTACT_SMTP_ENCRYPTION') ?: 'tls',
    'username' => getenv('CONTACT_SMTP_USERNAME') ?: '',
    'password' => getenv('CONTACT_SMTP_PASSWORD') ?: '',
];

@ini_set('display_errors', '0');
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store, max-age=0');
header('X-Content-Type-Options: nosniff');

function finish(int $status): void
{
    http_response_code($status);
    echo json_encode(['ok' => $status === 200]);
    exit;
}

function field(string $key, int $max): string
{
    $value = $_POST[$key] ?? '';
    if (!is_string($value) || strlen($value) > $max || !trim($value)
        || strpos($value, "\0") !== false || !preg_match('//u', $value)) {
        finish(422);
    }
    return trim($value);
}

function encodedHeader(string $value): string
{
    // Fold encoded words without splitting a UTF-8 character or exceeding 75 bytes.
    $chunks = [];
    $chunk = '';
    foreach (preg_split('//u', $value, -1, PREG_SPLIT_NO_EMPTY) as $character) {
        if (strlen($chunk . $character) > 42) {
            $chunks[] = $chunk;
            $chunk = '';
        }
        $chunk .= $character;
    }
    $chunks[] = $chunk;
    return implode("\r\n ", array_map(static function (string $part): string {
        return '=?UTF-8?B?' . base64_encode($part) . '?=';
    }, $chunks));
}

function smtpTimeout($socket, float $deadline): void
{
    $remaining = $deadline - microtime(true);
    if ($remaining <= 0) {
        throw new RuntimeException('SMTP deadline exceeded.');
    }
    $seconds = (int) $remaining;
    stream_set_timeout($socket, $seconds, max(1, (int) (($remaining - $seconds) * 1000000)));
}

function smtpWrite($socket, string $data, float $deadline): void
{
    while ($data !== '') {
        smtpTimeout($socket, $deadline);
        $written = @fwrite($socket, $data);
        if ($written === false || $written === 0) {
            throw new RuntimeException('SMTP write failed.');
        }
        $data = substr($data, $written);
    }
}

function smtpReply($socket, array $expected, float $deadline): string
{
    $reply = '';
    $code = null;
    for ($i = 0; $i < 100; $i++) {
        smtpTimeout($socket, $deadline);
        $line = @fgets($socket, 515);
        if ($line === false || !preg_match('/^([0-9]{3})([ -])[^\r\n]*\r?\n$/', $line, $match)
            || ($code !== null && $code !== (int) $match[1])) {
            throw new RuntimeException('Invalid or missing SMTP response.');
        }
        $code = (int) $match[1];
        $reply .= $line;
        if ($match[2] === ' ') {
            if (!in_array($code, $expected, true)) {
                // Do not log server replies: they may contain addresses or credentials.
                throw new RuntimeException('SMTP rejected a command (status ' . $code . ').');
            }
            return $reply;
        }
    }
    throw new RuntimeException('SMTP response is too long.');
}

function smtpCommand($socket, string $command, array $expected, float $deadline): string
{
    smtpWrite($socket, $command . "\r\n", $deadline);
    return smtpReply($socket, $expected, $deadline);
}

function sendSmtp(array $settings, string $from, string $to, string $subject, array $headers, string $body): void
{
    $host = trim($settings['host']);
    $encryption = strtolower(trim($settings['encryption']));
    $port = filter_var($settings['port'], FILTER_VALIDATE_INT, ['options' => ['min_range' => 1, 'max_range' => 65535]]);
    if ((!filter_var($host, FILTER_VALIDATE_DOMAIN, FILTER_FLAG_HOSTNAME) && !filter_var($host, FILTER_VALIDATE_IP))
        || !$port || !in_array($encryption, ['tls', 'ssl'], true)
        || (($settings['username'] === '') !== ($settings['password'] === ''))
        || strlen($settings['username']) > 500 || strlen($settings['password']) > 500) {
        throw new RuntimeException('Invalid SMTP settings.');
    }
    if (!extension_loaded('openssl') || !function_exists('stream_socket_client')) {
        throw new RuntimeException('SMTP requires PHP OpenSSL and stream sockets.');
    }
    $context = stream_context_create(['ssl' => [
        'verify_peer' => true,
        'verify_peer_name' => true,
        'allow_self_signed' => false,
        'peer_name' => $host,
        'SNI_enabled' => true,
    ]]);
    $target = filter_var($host, FILTER_VALIDATE_IP, FILTER_FLAG_IPV6) ? '[' . $host . ']' : $host;
    $deadline = microtime(true) + 20;
    $socket = @stream_socket_client(($encryption === 'ssl' ? 'ssl://' : 'tcp://') . $target . ':' . $port,
        $errorNumber, $errorMessage, 5, STREAM_CLIENT_CONNECT, $context);
    if (!$socket) {
        throw new RuntimeException('SMTP connection failed. Check host, port and network access.');
    }
    try {
        $domain = substr(strrchr($from, '@'), 1);
        smtpReply($socket, [220], $deadline);
        $capabilities = smtpCommand($socket, 'EHLO ' . $domain, [250], $deadline);
        if ($encryption === 'tls') {
            smtpCommand($socket, 'STARTTLS', [220], $deadline);
            smtpTimeout($socket, $deadline);
            if (@stream_socket_enable_crypto($socket, true, STREAM_CRYPTO_METHOD_TLS_CLIENT) !== true) {
                throw new RuntimeException('SMTP TLS negotiation failed.');
            }
            $capabilities = smtpCommand($socket, 'EHLO ' . $domain, [250], $deadline);
        }
        if ($settings['username'] !== '') {
            preg_match('/^250[ -]AUTH[ =]([^\r\n]+)/mi', $capabilities, $auth);
            $methods = preg_split('/\s+/', strtoupper(trim($auth[1] ?? '')));
            if (in_array('PLAIN', $methods, true)) {
                smtpCommand($socket, 'AUTH PLAIN', [334], $deadline);
                smtpCommand($socket, base64_encode("\0" . $settings['username'] . "\0" . $settings['password']), [235], $deadline);
            } elseif (in_array('LOGIN', $methods, true)) {
                smtpCommand($socket, 'AUTH LOGIN', [334], $deadline);
                smtpCommand($socket, base64_encode($settings['username']), [334], $deadline);
                smtpCommand($socket, base64_encode($settings['password']), [235], $deadline);
            } else {
                throw new RuntimeException('SMTP server does not offer supported authentication.');
            }
        }
        smtpCommand($socket, 'MAIL FROM:<' . $from . '>', [250], $deadline);
        smtpCommand($socket, 'RCPT TO:<' . $to . '>', [250, 251], $deadline);
        smtpCommand($socket, 'DATA', [354], $deadline);
        $lines = ['To: ' . $to, 'Subject: ' . $subject];
        foreach ($headers as $key => $value) {
            $lines[] = $key . ': ' . $value;
        }
        $data = implode("\r\n", $lines) . "\r\n\r\n" . $body;
        $data = preg_replace('/^\./m', '..', $data);
        smtpWrite($socket, rtrim($data, "\r\n") . "\r\n.\r\n", $deadline);
        smtpReply($socket, [250], $deadline);
        // The message is already accepted. A failed QUIT must not trigger a retry.
        @fwrite($socket, "QUIT\r\n");
    } finally {
        fclose($socket);
    }
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    finish(405);
}
if (($_SERVER['HTTP_SEC_FETCH_SITE'] ?? '') === 'cross-site') {
    finish(403);
}
if (!empty($_SERVER['HTTP_ORIGIN'])) {
    $origin = parse_url($_SERVER['HTTP_ORIGIN']);
    $requestHost = parse_url('http://' . ($_SERVER['HTTP_HOST'] ?? ''));
    if (!$origin || !$requestHost || !in_array($origin['scheme'] ?? '', ['http', 'https'], true)
        || strtolower($origin['host'] ?? '') !== strtolower($requestHost['host'] ?? '')
        || ($origin['port'] ?? ($origin['scheme'] === 'https' ? 443 : 80))
            !== ($requestHost['port'] ?? ($origin['scheme'] === 'https' ? 443 : 80))) {
        finish(403);
    }
}
if ((int) ($_SERVER['CONTENT_LENGTH'] ?? 0) > 32768) {
    finish(413);
}

try {
    $raw = @file_get_contents(__DIR__ . '/config/config.js');
    if (!is_string($raw) || !preg_match('/\A(?:\xEF\xBB\xBF)?\s*window\.siteConfig\s*=\s*(\{.*\})\s*;?\s*\z/s', $raw, $match)) {
        throw new RuntimeException('Cannot read the site configuration assignment.');
    }
    $config = json_decode($match[1], true, 64, JSON_THROW_ON_ERROR);
    $to = is_string($config['email'] ?? null) ? trim($config['email']) : '';
    $subject = is_string($config['form']['subject'] ?? null) ? trim($config['form']['subject']) : '';
    $topics = $config['form']['topics'] ?? null;
    if (!filter_var($to, FILTER_VALIDATE_EMAIL) || strlen($to) > 254 || preg_match('/[\r\n\x00]/', $to)
        || $subject === '' || strlen($subject) > 500 || preg_match('/[\x00-\x1f\x7f]/', $subject)
        || !is_array($topics) || !$topics) {
        throw new RuntimeException('Invalid recipient, subject or form topics in config/config.js.');
    }
    foreach ($topics as &$configuredTopic) {
        if (!is_string($configuredTopic) || !trim($configuredTopic) || strlen($configuredTopic) > 200
            || preg_match('/[\x00-\x1f\x7f]/', $configuredTopic)) {
            throw new RuntimeException('Invalid form topic in config/config.js.');
        }
        $configuredTopic = trim($configuredTopic);
    }
    unset($configuredTopic);
} catch (Throwable $error) {
    error_log('Contact form configuration: ' . $error->getMessage());
    finish(500);
}

$name = field('name', 400);
$email = field('email', 254);
$topic = field('topic', 200);
$message = field('message', 12000);
$honeypot = $_POST['website'] ?? '';
if (!filter_var($email, FILTER_VALIDATE_EMAIL) || preg_match('/[\x00-\x1f\x7f]/', $email . $name . $topic)
    || !in_array($topic, $topics, true) || !is_string($honeypot) || $honeypot !== '' || field('privacy', 3) !== 'yes') {
    finish(422);
}

// Only use REMOTE_ADDR, restored by a trusted proxy configuration when necessary.
$lockPath = sys_get_temp_dir() . '/contact-' . hash('sha256', __DIR__ . '|' . ($_SERVER['REMOTE_ADDR'] ?? 'unknown')) . '.limit';
$lock = @fopen($lockPath, 'c+');
if (!$lock) {
    error_log('Contact form: cannot open the rate-limit file in the PHP temporary directory.');
    finish(503);
}
@chmod($lockPath, 0600);
if (!@flock($lock, LOCK_EX | LOCK_NB)) {
    header('Retry-After: 30');
    finish(429);
}
$wait = 30 - (time() - (int) stream_get_contents($lock));
if ($wait > 0) {
    header('Retry-After: ' . min(30, $wait));
    finish(429);
}
// Reserve this attempt before connecting, so failed transports cannot be hammered.
rewind($lock);
if (!ftruncate($lock, 0) || fwrite($lock, (string) time()) === false || !fflush($lock)) {
    fclose($lock);
    finish(503);
}

try {
    $from = trim($mailSettings['from']);
    if ($from === '') {
        $domain = strtolower(preg_replace('/^www\./i', '', $_SERVER['SERVER_NAME'] ?? ''));
        if (!filter_var($domain, FILTER_VALIDATE_DOMAIN, FILTER_FLAG_HOSTNAME) || strpos($domain, '.') === false
            || filter_var($domain, FILTER_VALIDATE_IP)) {
            throw new RuntimeException('Set CONTACT_MAIL_FROM to an authorised sender address.');
        }
        $from = 'no-reply@' . $domain;
    }
    if (!filter_var($from, FILTER_VALIDATE_EMAIL) || strlen($from) > 254 || preg_match('/[\r\n\x00]/', $from)) {
        throw new RuntimeException('Invalid CONTACT_MAIL_FROM sender.');
    }
    $body = "From: $name\nEmail: $email\nTopic: $topic\nPrivacy acknowledged: yes\n\n$message";
    $body = chunk_split(base64_encode(preg_replace('/\r\n|\r|\n/', "\r\n", $body)), 76, "\r\n");
    $subject = encodedHeader($subject);
    $headers = [
        'From' => $from,
        'Reply-To' => $email,
        'Date' => gmdate('D, d M Y H:i:s') . ' +0000',
        'Message-ID' => '<' . bin2hex(random_bytes(16)) . '@' . substr(strrchr($from, '@'), 1) . '>',
        'MIME-Version' => '1.0',
        'Content-Type' => 'text/plain; charset=UTF-8',
        'Content-Transfer-Encoding' => 'base64',
    ];
    if (trim($mailSettings['host']) !== '') {
        sendSmtp($mailSettings, $from, $to, $subject, $headers, $body);
    } elseif (!function_exists('mail') || !@mail($to, $subject, $body, $headers, '-f' . escapeshellarg($from))) {
        throw new RuntimeException('PHP mail() failed. Configure a hosting mail relay or CONTACT_SMTP_HOST.');
    }
} catch (Throwable $error) {
    error_log('Contact form delivery: ' . $error->getMessage());
    fclose($lock);
    finish(503);
}
fclose($lock);
finish(200);
