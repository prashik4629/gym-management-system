const express = require('express')
const router = express.Router()
const { protect, adminOnly } = require('../middleware/authMiddleware')
const { getMyNotifications, markAsRead, createNotification } = require('../controllers/notificationController')

router.get('/', protect, getMyNotifications)
router.put('/:id/read', protect, markAsRead)
router.post('/', protect, adminOnly, createNotification)

module.exports = router