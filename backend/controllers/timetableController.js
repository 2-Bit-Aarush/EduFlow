const db = require('../config/db');

exports.getTimetable = (req, res) => {
  const day = req.query.day;
  const branch = req.user.branch;

  db.all(
    `SELECT * FROM timetable WHERE branch = ? AND day = ? ORDER BY startTime`,
    [branch, day],
    (err, rows) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.json(rows);
    }
  );
};
