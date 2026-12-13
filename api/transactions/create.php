
<?php

require_once __DIR__ . '/../../includes/bootstrap.php';

requireMethod('POST');
requireValidCsrf();

$userId = requireLogin();

$data = readJsonInput();

$description = trim((string) ($data['description'] ?? ''));
$category = trim((string) ($data['category'] ?? 'Other'));
$type = (string) ($data['type'] ?? 'expense');
$payment = trim((string) ($data['payment'] ?? 'UPI'));
$date = (string) ($data['date'] ?? '');
$amount = filter_var($data['amount'] ?? null, FILTER_VALIDATE_FLOAT);

$allowedTypes = ['income', 'expense'];

$allowedCategories = [
    'Food',
    'Transport',
    'Shopping',
    'Salary',
    'Bills',
    'Entertainment',
    'Other'
];

$allowedPayments = [
    'UPI',
    'Cash',
    'Debit card',
    'Credit card',
    'Bank transfer',
    'Other'
];

// Validate description
if ($description === '' || mb_strlen($description) > 180) {
    jsonResponse([
        'success' => false,
        'message' => 'Enter a description up to 180 characters.'
    ], 422);
}

// Validate amount
if ($amount === false || $amount <= 0 || $amount > 999999999) {
    jsonResponse([
        'success' => false,
        'message' => 'Enter a valid amount greater than zero.'
    ], 422);
}

// Validate transaction details
if (
    !in_array($type, $allowedTypes, true) ||
    !in_array($category, $allowedCategories, true) ||
    !in_array($payment, $allowedPayments, true)
) {
    jsonResponse([
        'success' => false,
        'message' => 'Select valid transaction details.'
    ], 422);
}

// Validate date format
$dateObject = DateTime::createFromFormat('!Y-m-d', $date);

if (!$dateObject || $dateObject->format('Y-m-d') !== $date) {
    jsonResponse([
        'success' => false,
        'message' => 'Select a valid transaction date.'
    ], 422);
}

// Current month date validation
$today = date('Y-m-d');
$firstDayOfMonth = date('Y-m-01');

if ($date < $firstDayOfMonth || $date > $today) {
    jsonResponse([
        'success' => false,
        'message' => 'Only current month transactions up to today are allowed.'
    ], 422);
}

// Save transaction
$pdo = getPDO();

$stmt = $pdo->prepare(
    'INSERT INTO transactions
    (user_id, description, category, transaction_date, payment_method, type, amount)
    VALUES
    (:user_id, :description, :category, :transaction_date, :payment_method, :type, :amount)'
);

$stmt->execute([
    'user_id' => $userId,
    'description' => $description,
    'category' => $category,
    'transaction_date' => $date,
    'payment_method' => $payment,
    'type' => $type,
    'amount' => $amount
]);

jsonResponse([
    'success' => true,
    'message' => 'Transaction saved successfully.',
    'id' => (int) $pdo->lastInsertId()
], 201);
