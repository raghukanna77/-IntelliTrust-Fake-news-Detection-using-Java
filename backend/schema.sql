-- Create database
CREATE DATABASE IF NOT EXISTS intellitrust_db;
USE intellitrust_db;

-- Users table
CREATE TABLE IF NOT EXISTS users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(50) NOT NULL DEFAULT 'USER',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- News Analysis table
CREATE TABLE IF NOT EXISTS news_analysis (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(500) NOT NULL,
    content TEXT NOT NULL,
    fake_probability DOUBLE,
    credibility_score DOUBLE,
    risk_level VARCHAR(50),
    explanation TEXT,
    source_url VARCHAR(1000),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    user_id BIGINT,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Domain Blacklist table
CREATE TABLE IF NOT EXISTS domain_blacklist (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    domain VARCHAR(255) NOT NULL UNIQUE,
    reason VARCHAR(500),
    added_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    added_by BIGINT,
    FOREIGN KEY (added_by) REFERENCES users(id) ON DELETE SET NULL
);

-- Insert a default admin user (password: admin123)
INSERT INTO users (name, email, password, role) VALUES 
('Admin User', 'admin@intellitrust.com', '$2a$10$8.UnVuG9HHgffUDAlk8qaOGM4PtD.pK2c8SkqDwL7S1YqVlqcD9bG', 'ADMIN');

-- Insert some sample blacklisted domains
INSERT INTO domain_blacklist (domain, reason, added_by) VALUES 
('fakenews.com', 'Known fake news propagator', 1),
('clickbaitnews.net', 'Clickbait content', 1),
('unreliablenews.org', 'Consistently unreliable source', 1);
