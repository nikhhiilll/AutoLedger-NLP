<?php
declare(strict_types=1);

function ensureCsrfToken(): string
{
    if (empty($_SESSION['csrf_token'])) {
        $_SESSION['csrf_token'] = bin2hex(random_bytes(32));
    }
    return $_SESSION['csrf_token'];
}

function requireValidCsrf(): void
{
    $provided = $_SERVER['HTTP_X_CSRF_TOKEN'] ?? '';
    $stored = $_SESSION['csrf_token'] ?? '';
    if (!$stored || !$provided || !hash_equals($stored, $provided)) {
        jsonResponse(['success' => false, 'message' => 'Your session security token expired. Refresh the page and try again.'], 419);
    }
}

function requireLogin(): int
{
    if (empty($_SESSION['user_id'])) {
        jsonResponse(['success' => false, 'message' => 'Please sign in to continue.'], 401);
    }
    return (int) $_SESSION['user_id'];
}