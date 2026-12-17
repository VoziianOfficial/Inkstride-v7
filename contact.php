<?php
declare(strict_types=1);
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
function finish(int $status): void {
    http_response_code($status);
    echo json_encode(['ok' => $status === 200]);
    exit;
}
if ($_SERVER['REQUEST_METHOD'] !== 'POST') finish(405);
if (($_SERVER['HTTP_SEC_FETCH_SITE'] ?? '') === 'cross-site') finish(403);
$raw = file_get_contents(__DIR__ . '/config/config.js');
$config = json_decode(trim(substr($raw, strpos($raw, '{')), " ;\r\n\t"), true);
$to = $config['email'] ?? '';
$subject = $config['form']['subject'] ?? '';
if (!filter_var($to, FILTER_VALIDATE_EMAIL) || !$subject || preg_match('/[\r\n]/', $subject)) finish(500);
function field(string $key, int $max): string {
    $value = $_POST[$key] ?? '';
    if (!is_string($value) || strlen($value) > $max || !trim($value) || str_contains($value, "\0")) finish(422);
    return trim($value);
}
$name = field('name', 400);
$email = field('email', 254);
$topic = field('topic', 200);
$message = field('message', 12000);
if (!filter_var($email, FILTER_VALIDATE_EMAIL) || preg_match('/[\r\n]/', $name) || !in_array($topic, $config['form']['topics'], true) || !empty($_POST['website']) || field('privacy', 3) !== 'yes') finish(422);
$lock = @fopen(sys_get_temp_dir().'/'.hash('sha256',__DIR__.$_SERVER['REMOTE_ADDR']).'.limit', 'c+');
if (!$lock || !flock($lock, LOCK_EX)) finish(503);
if (time() - intval(stream_get_contents($lock)) < 30) finish(429);
$body = "From: $name\nEmail: $email\nTopic: $topic\n\n$message";
$headers = ['From'=>$to, 'Reply-To'=>$email, 'Content-Type'=>'text/plain; charset=UTF-8', 'MIME-Version'=>'1.0'];
if (!function_exists('mail') || !@mail($to, '=?UTF-8?B?'.base64_encode($subject).'?=', $body, $headers)) finish(503);
rewind($lock);
fwrite($lock, (string)time());
fclose($lock);
finish(200);
