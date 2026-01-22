const express = require('express');
const router = express.Router();

const authMiddleware = require('../middleware/authMiddleware');
const timetableController = require('../controllers/timetableController');

router.get('/', authMiddleware, timetableController.getTimetable);

module.exports = router;
