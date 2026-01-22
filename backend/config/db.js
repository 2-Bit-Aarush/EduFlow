const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// Connect to SQLite database
const dbPath = path.resolve(__dirname, '../college.db');
const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error('Error opening database ' + dbPath + ': ' + err.message);
    } else {
        console.log('Connected to the SQLite database.');
        initDb();
    }
});

function initDb() {
    db.serialize(() => {
        // Users Table
        db.run(`CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            email TEXT UNIQUE NOT NULL,
            password TEXT NOT NULL,
            branch TEXT NOT NULL,
            semester INTEGER
        )`);

        // Timetable Table
        db.run(`CREATE TABLE IF NOT EXISTS timetable (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            branch TEXT NOT NULL,
            day TEXT NOT NULL,
            subject TEXT NOT NULL,
            startTime TEXT NOT NULL,
            endTime TEXT NOT NULL,
            faculty TEXT,
            room TEXT,
            type TEXT CHECK(type IN ('lecture', 'lab')) DEFAULT 'lecture'
        )`);

        // Notes Table
        db.run(`CREATE TABLE IF NOT EXISTS notes (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            uploaderId INTEGER NOT NULL,
            branch TEXT NOT NULL,
            subject TEXT NOT NULL,
            topic TEXT NOT NULL,
            semester INTEGER,
            fileType TEXT CHECK(fileType IN ('image', 'pdf')),
            fileUrl TEXT NOT NULL,
            timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (uploaderId) REFERENCES users(id)
        )`);
    });
}

module.exports = db;
