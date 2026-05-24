const Attendance = require('../models/Attendance')

const markAttendance = async (req, res, next) => {
  try {
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    const tomorrow = new Date(today)
    tomorrow.setDate(tomorrow.getDate() + 1)

    const existing = await Attendance.findOne({ user: req.user._id, date: { $gte: today, $lt: tomorrow } })
    if (existing) return res.status(400).json({ success: false, message: 'Attendance already marked for today' })

    const attendance = await Attendance.create({ user: req.user._id, date: new Date(), checkIn: new Date() })
    res.status(201).json({ success: true, attendance })
  } catch (error) { next(error) }
}

const getMyAttendance = async (req, res, next) => {
  try {
    const attendance = await Attendance.find({ user: req.user._id }).sort({ date: -1 }).limit(30)
    res.json({ success: true, attendance })
  } catch (error) { next(error) }
}

const getAttendanceStats = async (req, res, next) => {
  try {
    const total = await Attendance.countDocuments({ user: req.user._id })
    const thisMonth = new Date()
    thisMonth.setDate(1); thisMonth.setHours(0, 0, 0, 0)
    const monthlyCount = await Attendance.countDocuments({ user: req.user._id, date: { $gte: thisMonth } })
    res.json({ success: true, stats: { total, thisMonth: monthlyCount } })
  } catch (error) { next(error) }
}

const getAllAttendance = async (req, res, next) => {
  try {
    const attendance = await Attendance.find().populate('user', 'name email').sort({ date: -1 }).limit(100)
    res.json({ success: true, attendance })
  } catch (error) { next(error) }
}

module.exports = { markAttendance, getMyAttendance, getAllAttendance, getAttendanceStats }