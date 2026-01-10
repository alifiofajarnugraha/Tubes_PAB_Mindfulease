CREATE DATABASE IF NOT EXISTS mindfulease_db;

USE mindfulease_db;

CREATE TABLE IF NOT EXISTS journals (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    content TEXT NOT NULL,
    mood VARCHAR(50) DEFAULT 'neutral',
    date VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert Dummy Data
INSERT INTO journals (title, content, mood, date) VALUES 
('Hari yang Tenang', 'Hari ini saya merasa sangat tenang setelah meditasi pagi.', 'happy', '2023-10-27T08:00:00.000Z'),
('Sedikit Cemas', 'Ada deadline tugas besok, tapi saya mencoba bernapas dalam-dalam.', 'anxious', '2023-10-26T08:00:00.000Z');
