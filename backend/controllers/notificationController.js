const Notification = require('../models/Notification')

const getMyNotifications = async (req, res, next) => {
  try {
    const notifications = await Notification.find({ user: req.user._id }).sort({ createdAt: -1 }).limit(20)
    res.json({ success: true, notifications })
  } catch (error) { next(error) }
}

const markAsRead = async (req, res, next) => {
  try {
    await Notification.findByIdAndUpdate(req.params.id, { isRead: true })
    res.json({ success: true, message: 'Marked as read' })
  } catch (error) { next(error) }
}

const createNotification = async (req, res, next) => {
  try {
    const notification = await Notification.create(req.body)
    res.status(201).json({ success: true, notification })
  } catch (error) { next(error) }
}

module.exports = { getMyNotifications, markAsRead, createNotification }