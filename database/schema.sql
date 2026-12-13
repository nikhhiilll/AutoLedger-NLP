
CREATE DATABASE IF NOT EXISTS autoledger_db;

USE autoledger_db;


-- Users Table

CREATE TABLE IF NOT EXISTS users (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(190) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);


-- Transactions Table

CREATE TABLE IF NOT EXISTS transactions (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT UNSIGNED NOT NULL,
    description VARCHAR(180) NOT NULL,
    category VARCHAR(40) DEFAULT 'Other',
    transaction_date DATE NOT NULL,
    payment_method VARCHAR(40) DEFAULT 'UPI',
    type ENUM('income', 'expense') NOT NULL,
    amount DECIMAL(12,2) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (user_id)
    REFERENCES users(id)
    ON DELETE CASCADE,

    INDEX idx_transactions_user_date
    (user_id, transaction_date),

    INDEX idx_transactions_user_category
    (user_id, category)
);


SHOW TABLES;
