const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const mysql = require('mysql2');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const app = express();
const PORT = 3000;
const SECRET_KEY = 'mindfulease_secret_key'; // In production, use .env

// Middleware
app.use(cors());
app.use(bodyParser.json());

// --- DATABASE CONNECTION & SETUP ---
const dbConfig = {
    host: 'localhost',
    user: 'root',
    password: '',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
    multipleStatements: true
};

const db = mysql.createPool(dbConfig);

// Initialize Database & Tables automatically
const initDatabase = () => {
    const initSQL = `
        CREATE DATABASE IF NOT EXISTS mindfulease_db;
        USE mindfulease_db;
        
        CREATE TABLE IF NOT EXISTS users (
            id INT AUTO_INCREMENT PRIMARY KEY,
            username VARCHAR(50) NOT NULL,
            email VARCHAR(100) NOT NULL UNIQUE,
            password VARCHAR(255) NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        );

        CREATE TABLE IF NOT EXISTS journals (
            id INT AUTO_INCREMENT PRIMARY KEY,
            user_id INT, 
            title VARCHAR(255) NOT NULL,
            content TEXT NOT NULL,
            mood VARCHAR(50) DEFAULT 'neutral',
            date VARCHAR(100),
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        );

        CREATE TABLE IF NOT EXISTS moods (
            id INT AUTO_INCREMENT PRIMARY KEY,
            user_id INT,
            mood VARCHAR(50) NOT NULL,
            date VARCHAR(100),
            note VARCHAR(255),
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        );
    `;

    db.query(initSQL, (err) => {
        if (err) {
            console.error('❌ Error initializing database:', err.message);
        } else {
            console.log('✅ Database tables "users", "journals", and "moods" are ready!');

            // Migration: Add user_id if missing (Safe to run, ignores duplicate error)
            const migrationSQL = `
                ALTER TABLE journals ADD COLUMN user_id INT;
                ALTER TABLE moods ADD COLUMN user_id INT;
            `;
            db.query(migrationSQL, (migErr) => {
                // Ignore duplicate column errors (code 1060 or ER_DUP_FIELDNAME)
                if (migErr && migErr.code !== 'ER_DUP_FIELDNAME' && !migErr.message.includes("Duplicate column")) {
                    console.log('ℹ️ Schema check:', migErr.message);
                } else {
                    console.log('✅ Schema ensured: user_id columns present.');
                }
            });
        }
    });
};

initDatabase();

// Helper to execute queries on the correct DB
const queryDB = (sql, params, callback) => {
    db.query(`USE mindfulease_db; ${sql}`, params, (err, results) => {
        if (err) {
            callback(err, null);
        } else {
            callback(null, results[1]);
        }
    });
};

// --- MIDDLEWARE ---
const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) return res.status(401).json({ success: false, message: 'Access Token Required' });

    jwt.verify(token, SECRET_KEY, (err, user) => {
        if (err) return res.status(403).json({ success: false, message: 'Invalid Token' });
        req.user = user;
        next();
    });
};

// --- ROUTES ---

app.get('/', (req, res) => {
    res.send(`
        <h1>MindfulEase Backend is Running! 🚀</h1>
        <p>Database Status: Connected (MySQL)</p>
        <p>Try accessing: <a href="/api/journals">/api/journals</a></p>
    `);
});

// --- AUTH ROUTES ---

// REGISTER
app.post('/api/auth/register', async (req, res) => {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
        return res.status(400).json({ success: false, message: 'All fields are required' });
    }

    try {
        const hashedPassword = await bcrypt.hash(password, 10);
        const query = "INSERT INTO users (username, email, password) VALUES (?, ?, ?)";

        queryDB(query, [username, email, hashedPassword], (err, result) => {
            if (err) {
                if (err.code === 'ER_DUP_ENTRY') {
                    return res.status(409).json({ success: false, message: 'Email already exists' });
                }
                return res.status(500).json({ success: false, error: err.message });
            }

            // Auto-login logic: Generate token immediately
            const token = jwt.sign({ id: result.insertId, email, username }, SECRET_KEY, { expiresIn: '7d' });

            res.status(201).json({
                success: true,
                message: 'User registered successfully',
                token,
                user: { id: result.insertId, username, email }
            });
        });
    } catch (e) {
        res.status(500).json({ success: false, error: e.message });
    }
});

// LOGIN
app.post('/api/auth/login', (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ success: false, message: 'Email and password required' });
    }

    const query = "SELECT * FROM users WHERE email = ?";
    queryDB(query, [email], async (err, results) => {
        if (err) return res.status(500).json({ success: false, error: err.message });

        if (results.length === 0) {
            return res.status(401).json({ success: false, message: 'Invalid email or password' });
        }

        const user = results[0];
        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(401).json({ success: false, message: 'Invalid email or password' });
        }

        const token = jwt.sign({ id: user.id, email: user.email, username: user.username }, SECRET_KEY, { expiresIn: '7d' });

        res.json({
            success: true,
            message: 'Login successful',
            token,
            user: { id: user.id, username: user.username, email: user.email }
        });
    });
});

// GET CURRENT USER (Protected)
app.get('/api/auth/me', authenticateToken, (req, res) => {
    res.json({ success: true, user: req.user });
});

// --- JOURNAL ROUTES ---

// 1. GET /api/journals (Protected & Filtered by User + Legacy Support)
app.get('/api/journals', authenticateToken, (req, res) => {
    const userId = req.user.id;
    // Allow seeing own journals AND legacy journals (no user_id)
    const query = "SELECT * FROM journals WHERE (user_id = ? OR user_id IS NULL) ORDER BY date DESC";
    queryDB(query, [userId], (err, results) => {
        if (err) {
            return res.status(500).json({ success: false, error: err.message });
        }
        res.json({ success: true, data: results });
    });
});

// 2. POST /api/journals (Now Protected)
app.post('/api/journals', authenticateToken, (req, res) => {
    const { title, content, mood } = req.body;
    const userId = req.user.id;

    if (!title || !content) {
        return res.status(400).json({ success: false, message: "Title and content are required" });
    }

    const date = new Date().toISOString();
    // Assuming adding user_id later if needed, for now just inserting
    const query = "INSERT INTO journals (title, content, mood, date, user_id) VALUES (?, ?, ?, ?, ?)";

    queryDB(query, [title, content, mood || 'neutral', date, userId], (err, result) => {
        if (err) {
            return res.status(500).json({ success: false, error: err.message });
        }
        res.status(201).json({
            success: true,
            message: "Journal created successfully",
            data: { id: result.insertId, title, content, mood, date }
        });
    });
});

// 2.5 DELETE /api/journals/:id
// 2.5 DELETE /api/journals/:id (Protected)
app.delete('/api/journals/:id', authenticateToken, (req, res) => {
    const { id } = req.params;
    const userId = req.user.id; // Verify ownership

    // Ideally check if journal belongs to user first, but for now assuming ID is sufficient logic if we want simple delete, 
    // BUT strictly we must match user_id. 
    const query = "DELETE FROM journals WHERE id = ? AND user_id = ?";

    queryDB(query, [id, userId], (err, result) => {
        if (err) {
            return res.status(500).json({ success: false, error: err.message });
        }
        if (result.affectedRows === 0) {
            return res.status(404).json({ success: false, message: "Journal not found or you don't have permission" });
        }
        res.json({ success: true, message: "Journal deleted successfully" });
    });
});

// --- MOODS ROUTES ---

// 3. GET /api/moods (Protected & Filtered + Legacy)
app.get('/api/moods', authenticateToken, (req, res) => {
    const userId = req.user.id;
    // Allow seeing own moods AND legacy moods (no user_id)
    const query = "SELECT * FROM moods WHERE (user_id = ? OR user_id IS NULL) ORDER BY date DESC";
    queryDB(query, [userId], (err, results) => {
        if (err) {
            return res.status(500).json({ success: false, error: err.message });
        }
        res.json({ success: true, data: results });
    });
});

// 4. POST /api/moods (Protected)
app.post('/api/moods', authenticateToken, (req, res) => {
    const { mood, note } = req.body;
    const userId = req.user.id;

    if (!mood) {
        return res.status(400).json({ success: false, message: "Mood is required" });
    }

    const date = new Date().toISOString();
    // Include user_id in INSERT
    const query = "INSERT INTO moods (mood, note, date, user_id) VALUES (?, ?, ?, ?)";

    queryDB(query, [mood, note || '', date, userId], (err, result) => {
        if (err) {
            return res.status(500).json({ success: false, error: err.message });
        }
        res.status(201).json({
            success: true,
            message: "Mood saved successfully",
            data: { id: result.insertId, mood, note, date }
        });
    });
});

app.get('/api/status', (req, res) => {
    res.json({ message: "MindfulEase Backend is Healthy!" });
});

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
