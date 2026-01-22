const db = require('../config/db');

exports.uploadNote = (req, res) => {
    if (!req.file) {
        return res.status(400).json({ message: 'No file uploaded.' });
    }

    const { subject, topic, semester } = req.body;
    const { branch, id: uploaderId } = req.user;
    const fileUrl = `/uploads/${req.file.filename}`;
    const fileType = req.file.mimetype.startsWith('image/') ? 'image' : 'pdf';

    if (!subject || !topic || !semester) {
        return res.status(400).json({ message: 'Subject, topic, and semester are required.' });
    }

    const sql = `INSERT INTO notes (uploaderId, branch, subject, topic, semester, fileType, fileUrl) VALUES (?, ?, ?, ?, ?, ?, ?)`;
    db.run(sql, [uploaderId, branch, subject, topic, semester, fileType, fileUrl], function (err) {
        if (err) {
            return res.status(500).json({ message: 'Database error.', error: err.message });
        }
        res.status(201).json({
            message: 'Note uploaded successfully.',
            note: {
                id: this.lastID,
                uploaderId,
                branch,
                subject,
                topic,
                semester,
                fileType,
                fileUrl,
                timestamp: new Date()
            }
        });
    });
};

exports.getAllNotes = (req, res) => {
    const sql = `SELECT notes.*, users.email as uploaderEmail FROM notes JOIN users ON notes.uploaderId = users.id ORDER BY timestamp DESC`;
    db.all(sql, [], (err, rows) => {
        if (err) {
            return res.status(500).json({ message: 'Database error.', error: err.message });
        }
        res.json(rows);
    });
};
