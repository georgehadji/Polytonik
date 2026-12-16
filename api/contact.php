<?php
// POLYTONIK contact form. GET gives the page a signed one-time form token; POST checks the message and emails it
// to the studio. Nothing is stored except hashed rate counters and used token ids.
// Secrets live outside the web root, in polytonik-form/ beside public_html (see server/contact-config.example.php).
declare(strict_types=1);
ini_set('display_errors', '0');
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Robots-Tag: noindex');

const TO = 'hello@polytonik.co';
const MIN_SECONDS = 3;       // a person takes longer than this to fill the form
const MAX_SECONDS = 7200;    // tokens older than two hours are refused
const TOKENS_PER_HOUR = 30;  // per connection
const SENDS_PER_HOUR = 5;    // per connection
const SENDS_PER_DAY = 100;   // all connections together, so a flood cannot fill the mailbox
const MAX_BYTES = 20000;
// Same order as contact.page.topics in src/i18n/en.ts; the form sends the index.
const KINDS = ['Website', 'AI app', 'Android app', 'Software for Greek text or books', 'Research tool', 'Something else'];

function reply(int $status, array $body): void
{
    http_response_code($status);
    echo json_encode($body);
    exit;
}

function fail(int $status, string $code): void
{
    reply($status, ['ok' => false, 'error' => $code]);
}

// The HMAC key for form tokens and IP hashes: made once, kept beside the config.
function secret_key(string $dir): string
{
    $file = $dir . '/secret.key';
    $key = @file_get_contents($file);
    if (is_string($key) && strlen($key) === 64) return $key;
    $fh = @fopen($file, 'x');
    if ($fh) {
        $key = bin2hex(random_bytes(32));
        fwrite($fh, $key);
        fclose($fh);
        @chmod($file, 0600);
        return $key;
    }
    $key = @file_get_contents($file);
    if (is_string($key) && strlen($key) === 64) return $key;
    fail(503, 'down');
    return '';
}

// Sliding-window counter in one locked file. False when the limit is reached.
function within_limit(string $file, int $max, int $window): bool
{
    $fh = @fopen($file, 'c+');
    if (!$fh) fail(503, 'down');
    flock($fh, LOCK_EX);
    $now = time();
    $times = json_decode((string) stream_get_contents($fh), true);
    $times = array_values(array_filter(is_array($times) ? $times : [], function ($t) use ($now, $window) {
        return is_int($t) && $t > $now - $window;
    }));
    $ok = count($times) < $max;
    if ($ok) $times[] = $now;
    ftruncate($fh, 0);
    rewind($fh);
    fwrite($fh, json_encode($times));
    flock($fh, LOCK_UN);
    fclose($fh);
    return $ok;
}

function siteverify(string $secret, string $response, string $ip): ?array
{
    $data = http_build_query(['secret' => $secret, 'response' => $response, 'remoteip' => $ip]);
    $url = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';
    if (function_exists('curl_init')) {
        $ch = curl_init($url);
        curl_setopt_array($ch, [CURLOPT_POST => true, CURLOPT_POSTFIELDS => $data, CURLOPT_RETURNTRANSFER => true, CURLOPT_TIMEOUT => 10]);
        $raw = curl_exec($ch);
        curl_close($ch);
    } else {
        $raw = @file_get_contents($url, false, stream_context_create(['http' => [
            'method' => 'POST', 'header' => "Content-Type: application/x-www-form-urlencoded\r\n", 'content' => $data, 'timeout' => 10,
        ]]));
    }
    $out = is_string($raw) ? json_decode($raw, true) : null;
    return is_array($out) ? $out : null;
}

$dir = dirname((string) ($_SERVER['DOCUMENT_ROOT'] ?? '')) . '/polytonik-form';
$cfg = is_file($dir . '/config.php') ? require $dir . '/config.php' : null;
if (!is_array($cfg) || empty($cfg['turnstile_secret'])) fail(503, 'down');
@mkdir($dir . '/rate', 0700, true);
@mkdir($dir . '/used', 0700, true);
$key = secret_key($dir);

// Requests from this site only.
$host = strtolower((string) preg_replace('/:\d+$/', '', (string) ($_SERVER['HTTP_HOST'] ?? '')));
if (($_SERVER['HTTP_SEC_FETCH_SITE'] ?? 'same-origin') !== 'same-origin') fail(403, 'down');
$ip = (string) ($_SERVER['REMOTE_ADDR'] ?? '');
$who = substr(hash_hmac('sha256', $ip, $key), 0, 32);
$method = $_SERVER['REQUEST_METHOD'] ?? '';

if (random_int(1, 50) === 1) {
    foreach (array_merge(glob($dir . '/used/*') ?: [], glob($dir . '/rate/*') ?: []) as $f) {
        if (@filemtime($f) < time() - 86400) @unlink($f);
    }
}

if ($method === 'GET') {
    if (!within_limit($dir . '/rate/t-' . $who, TOKENS_PER_HOUR, 3600)) fail(429, 'busy');
    $stamp = time() . '.' . bin2hex(random_bytes(16));
    reply(200, ['ok' => true, 'token' => $stamp . '.' . hash_hmac('sha256', $stamp, $key)]);
}
if ($method !== 'POST') {
    header('Allow: GET, POST');
    fail(405, 'down');
}

$origin = strtolower((string) parse_url((string) ($_SERVER['HTTP_ORIGIN'] ?? ''), PHP_URL_HOST));
if ($origin === '' || $origin !== $host) fail(403, 'down');
if ((int) ($_SERVER['CONTENT_LENGTH'] ?? 0) > MAX_BYTES) fail(413, 'invalid');
if (!within_limit($dir . '/rate/s-' . $who, SENDS_PER_HOUR, 3600)) fail(429, 'busy');

$in = function (string $k): string {
    $v = $_POST[$k] ?? '';
    return is_string($v) ? $v : '';
};
// The hidden trap fields, one after each real field: people never see them, bots fill them.
// A filled trap gets a success reply and nothing is sent.
foreach (['nickname', 'reference', 'homepage', 'website'] as $trap) {
    if ($in($trap) !== '') reply(200, ['ok' => true]);
}

// Form token: signed here, at least MIN_SECONDS old, used once.
$parts = explode('.', $in('token'));
if (count($parts) !== 3 || !ctype_digit($parts[0]) || !preg_match('/^[0-9a-f]{32}$/', $parts[1])
    || !hash_equals(hash_hmac('sha256', $parts[0] . '.' . $parts[1], $key), $parts[2])) fail(400, 'expired');
$age = time() - (int) $parts[0];
if ($age < MIN_SECONDS || $age > MAX_SECONDS) fail(400, 'expired');

foreach (['name', 'email', 'kind', 'message', 'lang'] as $k) {
    if (!preg_match('//u', $in($k))) fail(400, 'invalid');
}
$clean = function (string $s): string {
    return trim((string) preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/u', '', $s));
};
$len = function (string $s): int {
    return (int) preg_match_all('/./us', $s);
};
$name = (string) preg_replace('/\s+/u', ' ', $clean($in('name')));
$email = $clean($in('email'));
$kind = $in('kind');
$message = str_replace("\r\n", "\n", $clean($in('message')));
$lang = $in('lang') === 'el' ? 'Greek' : 'English';
$bad = [];
if ($len($name) < 1 || $len($name) > 100) $bad[] = 'name';
// ASCII address only, nothing that could open a second header line or a second recipient.
if (strlen($email) > 254 || preg_match('/[\s,;<>"\'\\\\]/', $email) || !filter_var($email, FILTER_VALIDATE_EMAIL)) $bad[] = 'email';
if (!ctype_digit($kind) || !isset(KINDS[(int) $kind])) $bad[] = 'kind';
if ($len($message) < 10 || $len($message) > 5000) $bad[] = 'message';
if ($bad) reply(400, ['ok' => false, 'error' => 'invalid', 'fields' => $bad]);

$used = @fopen($dir . '/used/' . $parts[1], 'x');
if (!$used) fail(400, 'expired');
fclose($used);

$cf = $in('cf-turnstile-response');
if ($cf === '' || strlen($cf) > 2048) fail(400, 'check');
$check = siteverify((string) $cfg['turnstile_secret'], $cf, $ip);
if ($check === null) fail(503, 'down');
if (($check['success'] ?? false) !== true) fail(400, 'check');
// Cloudflare's test keys answer for another host and action; 'testing' => true in the config skips this check.
if (empty($cfg['testing']) && (strtolower((string) ($check['hostname'] ?? '')) !== $host || ($check['action'] ?? '') !== 'contact')) fail(400, 'check');

if (!within_limit($dir . '/rate/all', SENDS_PER_DAY, 86400)) fail(503, 'down');

// Headers hold only constants and the checked address; the visitor's text goes in the base64 body.
$label = KINDS[(int) $kind];
$body = "Name: $name\nEmail: $email\nKind of work: $label\nWritten in: $lang\n\n$message\n";
$headers = implode("\r\n", [
    'From: POLYTONIK website <' . TO . '>',
    'Reply-To: ' . $email,
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: base64',
]);
if (!mail(TO, 'Website form: ' . $label, chunk_split(base64_encode($body)), $headers, '-f' . TO)) fail(500, 'down');
reply(200, ['ok' => true]);
