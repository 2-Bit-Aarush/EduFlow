const db = require('../config/db');

exports.getTimetable = (req, res) => {
  const rawDay = req.query.day;

  if (!rawDay) {
    return res.status(400).json({ message: 'Day is required' });
  }

  // Normalize day (Monday / monday / MONDAY → Monday)
  const day =
    rawDay.charAt(0).toUpperCase() +
    rawDay.slice(1).toLowerCase();

  const branch = req.user.branch;

  console.log('FETCHING TIMETABLE FOR:', branch, day);

  db.all(
    `SELECT * FROM timetable
     WHERE branch = ? AND day = ?
     ORDER BY startTime`,
    [branch, day],
    (err, rows) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.json(rows);
    }
  );
};
