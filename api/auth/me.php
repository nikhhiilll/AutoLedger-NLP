<?php
declare(strict_types=1);
require_once __DIR__ . '/../../includes/bootstrap.php';
requireMethod('GET');

if (empty($_SESSION['user_id'])) {
    jsonResponse(['success' => false, 'authenticated' => false], 401);
}
jsonResponse([
    'success' => true,
    'authenticated' => true,
    'user' => ['name' => $_SESSION['user_name'] ?? 'User'],
    'csrf_token' => ensureCsrfToken(),
]);
