-- Stock Management System Database Schema

-- Users table
CREATE TABLE users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    email VARCHAR(255) UNIQUE NOT NULL,
    username VARCHAR(100) NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Pieces (Parts) table
CREATE TABLE pieces (
    id VARCHAR(36) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    quantity INT NOT NULL DEFAULT 0,
    min_quantity INT NOT NULL,
    max_quantity INT NOT NULL,
    category VARCHAR(100) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_category (category),
    INDEX idx_name (name)
);

-- Piece transactions (log of movements)
CREATE TABLE piece_transactions (
    id INT PRIMARY KEY AUTO_INCREMENT,
    piece_id VARCHAR(36) NOT NULL,
    transaction_type ENUM('ADD', 'REMOVE', 'ADJUST') NOT NULL,
    quantity INT NOT NULL,
    previous_quantity INT NOT NULL,
    new_quantity INT NOT NULL,
    reason VARCHAR(255),
    user_id INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (piece_id) REFERENCES pieces(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
    INDEX idx_piece_id (piece_id),
    INDEX idx_created_at (created_at)
);

-- Alerts table (for stock alerts)
CREATE TABLE alerts (
    id INT PRIMARY KEY AUTO_INCREMENT,
    piece_id VARCHAR(36) NOT NULL,
    alert_type ENUM('LOW_STOCK', 'OVERSTOCKED') NOT NULL,
    message TEXT,
    is_resolved BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    resolved_at TIMESTAMP NULL,
    FOREIGN KEY (piece_id) REFERENCES pieces(id) ON DELETE CASCADE,
    INDEX idx_piece_id (piece_id),
    INDEX idx_alert_type (alert_type)
);

-- Categories reference table
CREATE TABLE categories (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) UNIQUE NOT NULL,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert default categories
INSERT INTO categories (name, description) VALUES
('Moteur', 'Pièces de moteur'),
('Électronique', 'Composants électroniques'),
('Hydraulique', 'Systèmes hydrauliques'),
('Mécanique', 'Pièces mécaniques'),
('Autre', 'Autres pièces');
