const express = require('express')
const router = express.Router()
const { protect, adminOnly } = require('../middleware/authMiddleware')
const { markAttendance, getMyAttendance, getAllAttendance, getAttendanceStats } = require('../controllers/attendanceController')

router.post('/mark', protect, markAttendance)
router.get('/my', protect, getMyAttendance)
router.get('/stats', protect, getAttendanceStats)
router.get('/', protect, adminOnly, getAllAttendance)

module.exports = router