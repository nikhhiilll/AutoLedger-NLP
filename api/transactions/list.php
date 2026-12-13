<?php
declare(strict_types=1);
require_once __DIR__ . '/../../includes/bootstrap.php';
requireMethod('GET');
$userId = requireLogin();

$stmt = getPDO()->prepare(
    'SELECT id, description AS name, category, transaction_date AS date, payment_method AS payment, type, amount
     FROM transactions WHERE user_id = :user_id ORDER BY transaction_date DESC, id DESC'
);
$stmt->execute(['user_id' => $userId]);
jsonResponse(['success' => true, 'transactions' => $stmt->fetchAll()]);
