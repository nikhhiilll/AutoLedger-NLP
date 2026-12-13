<?php
declare(strict_types=1);
require_once __DIR__ . '/../../includes/bootstrap.php';
requireMethod('POST');
requireValidCsrf();

$data = readJsonInput();
$name = trim((string) ($data['name'] ?? ''));
$email = strtolower(trim((string) ($data['email'] ?? '')));
$password = (string) ($data['password'] ?? '');

if ($name === '' || mb_strlen($name) > 100) {
    jsonResponse(['success' => false, 'message' => 'Please enter a name (up to 100 characters).'], 422);
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL) || strlen($email) > 190) {
    jsonResponse(['success' => false, 'message' => 'Please enter a valid email address.'], 422);
}
if (strlen($password) < 8) {
    jsonResponse(['success' => false, 'message' => 'Password must contain at least 8 characters.'], 422);
}

$pdo = getPDO();
$check = $pdo->prepare('SELECT id FROM users WHERE email = :email LIMIT 1');
$check->execute(['email' => $email]);
if ($check->fetch()) {
    jsonResponse(['success' => false, 'message' => 'An account with this email already exists.'], 409);
}

$hash = password_hash($password, PASSWORD_DEFAULT);
$insert = $pdo->prepare('INSERT INTO users (name, email, password_hash) VALUES (:name, :email, :password_hash)');
$insert->execute(['name' => $name, 'email' => $email, 'password_hash' => $hash]);

jsonResponse(['success' => true, 'message' => 'Account created. You can now sign in.'], 201);
