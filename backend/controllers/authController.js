const db = require('../config/db');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'fallback_secret_key_123';

exports.register = async (req, res) => {
    const { email, password, branch, semester } = req.body;

    if (!email || !password || !branch) {
        return res.status(400).json({ message: 'Email, password, and branch are required.' });
    }

    try {
        const hashedPassword = await bcrypt.hash(password, 10);

        const sql = `INSERT INTO users (email, password, branch, semester) VALUES (?, ?, ?, ?)`;
        db.run(sql, [email, hashedPassword, branch, semester], function (err) {
            if (err) {
                if (err.message.includes('UNIQUE constraint failed')) {
                    return res.status(409).json({ message: 'Email already exists.' });
                }
                return res.status(500).json({ message: 'Database error.', error: err.message });
            }
            res.status(201).json({ message: 'User registered successfully.', userId: this.lastID });
        });
    } catch (error) {
        res.status(500).json({ message: 'Server error.', error: error.message });
    }
};

exports.login = (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ message: 'Email and password are required.' });
    }

    const sql = `SELECT * FROM users WHERE email = ?`;
    db.get(sql, [email], async (err, user) => {
        if (err) {
            return res.status(500).json({ message: 'Database error.', error: err.message });
        }
        if (!user) {
            return res.status(401).json({ message: 'Invalid credentials.' });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ message: 'Invalid credentials.' });
        }

        const token = jwt.sign(
  {
    id: user.id,
    branch: user.branch,
    semester: user.semester
  },
  process.env.JWT_SECRET,
  { expiresIn: '1d' }
);


        res.json({
            message: 'Login successful.',
            token,
            user: {
                id: user.id,
                email: user.email,
                branch: user.branch,
                semester: user.semester
            }
        });
    });
};
