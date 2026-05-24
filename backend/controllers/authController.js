const User = require('../models/User')
const bcrypt = require('bcryptjs')
const crypto = require('crypto')
const generateToken = require('../utils/generateToken')
const sendEmail = require('../utils/sendEmail')

// @POST /api/auth/register
const register = async (req, res, next) => {
  try {
    const { name, email, password, phone, gender, dateOfBirth } = req.body

    const userExists = await User.findOne({ email })
    if (userExists) return res.status(400).json({ success: false, message: 'Email already registered' })

    const salt = await bcrypt.genSalt(10)
    const hashedPassword = await bcrypt.hash(password, salt)

    const user = await User.create({ name, email, password: hashedPassword, phone, gender, dateOfBirth })

    res.status(201).json({
      success: true,
      token: generateToken(user._id),
      user: { _id: user._id, name: user.name, email: user.email, role: user.role },
    })
  } catch (error) {
    next(error)
  }
}

// @POST /api/auth/login
const login = async (req, res, next) => {
  try {
    const { email, password } = req.body

    const user = await User.findOne({ email })
    if (!user) return res.status(401).json({ success: false, message: 'Invalid email or password' })

    const isMatch = await bcrypt.compare(password, user.password)
    if (!isMatch) return res.status(401).json({ success: false, message: 'Invalid email or password' })

    if (!user.isActive) return res.status(403).json({ success: false, message: 'Account suspended. Contact admin.' })

    res.json({
      success: true,
      token: generateToken(user._id),
      user: { _id: user._id, name: user.name, email: user.email, role: user.role },
    })
  } catch (error) {
    next(error)
  }
}

// @POST /api/auth/forgot-password
const forgotPassword = async (req, res, next) => {
  try {
    const user = await User.findOne({ email: req.body.email })
    if (!user) return res.status(404).json({ success: false, message: 'No user with that email' })

    const resetToken = crypto.randomBytes(20).toString('hex')
    user.resetPasswordToken = crypto.createHash('sha256').update(resetToken).digest('hex')
    user.resetPasswordExpire = Date.now() + 10 * 60 * 1000 // 10 mins
    await user.save()

    const resetUrl = `${process.env.FRONTEND_URL}/reset-password/${resetToken}`

    await sendEmail({
      to: user.email,
      subject: 'Password Reset Request',
      html: `<p>Click <a href="${resetUrl}">here</a> to reset your password. Link expires in 10 minutes.</p>`,
    })

    res.json({ success: true, message: 'Reset email sent' })
  } catch (error) {
    next(error)
  }
}

// @PUT /api/auth/reset-password/:token
const resetPassword = async (req, res, next) => {
  try {
    const hashedToken = crypto.createHash('sha256').update(req.params.token).digest('hex')
    const user = await User.findOne({ resetPasswordToken: hashedToken, resetPasswordExpire: { $gt: Date.now() } })

    if (!user) return res.status(400).json({ success: false, message: 'Invalid or expired token' })

    const salt = await bcrypt.genSalt(10)
    user.password = await bcrypt.hash(req.body.password, salt)
    user.resetPasswordToken = undefined
    user.resetPasswordExpire = undefined
    await user.save()

    res.json({ success: true, message: 'Password reset successful' })
  } catch (error) {
    next(error)
  }
}

module.exports = { register, login, forgotPassword, resetPassword }