<?php
declare(strict_types=1);
require_once __DIR__ . '/../../includes/bootstrap.php';
requireMethod('POST');
requireValidCsrf();

$data = readJsonInput();
$email = strtolower(trim((string) ($data['email'] ?? '')));
$password = (string) ($data['password'] ?? '');

if (!filter_var($email, FILTER_VALIDATE_EMAIL) || $password === '') {
    jsonResponse(['success' => false, 'message' => 'Enter a valid email and password.'], 422);
}

$pdo = getPDO();
$stmt = $pdo->prepare('SELECT id, name, email, password_hash FROM users WHERE email = :email LIMIT 1');
$stmt->execute(['email' => $email]);
$user = $stmt->fetch();

if (!$user || !password_verify($password, $user['password_hash'])) {
    jsonResponse(['success' => false, 'message' => 'Email or password is incorrect.'], 401);
}

session_regenerate_id(true);
$_SESSION['user_id'] = (int) $user['id'];
$_SESSION['user_name'] = $user['name'];
$_SESSION['csrf_token'] = bin2hex(random_bytes(32));

jsonResponse([
    'success' => true,
    'message' => 'Signed in successfully.',
    'user' => ['name' => $user['name'], 'email' => $user['email']],
]);
