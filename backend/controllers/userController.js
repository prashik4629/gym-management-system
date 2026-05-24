const User = require('../models/User')

const getProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id).select('-password')
    res.json({ success: true, user })
  } catch (error) { next(error) }
}

const updateProfile = async (req, res, next) => {
  try {
    const { name, phone, address, dateOfBirth, gender } = req.body
    const user = await User.findByIdAndUpdate(
      req.user._id,
      { name, phone, address, dateOfBirth, gender },
      { new: true }
    ).select('-password')
    res.json({ success: true, user })
  } catch (error) { next(error) }
}

const getAllUsers = async (req, res, next) => {
  try {
    const { search } = req.query
    let query = { role: 'member' }
    if (search) query.$or = [
      { name: { $regex: search, $options: 'i' } },
      { email: { $regex: search, $options: 'i' } }
    ]
    const users = await User.find(query).select('-password').sort({ createdAt: -1 })
    res.json({ success: true, users })
  } catch (error) { next(error) }
}

const getUserById = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id).select('-password')
    if (!user) return res.status(404).json({ success: false, message: 'User not found' })
    res.json({ success: true, user })
  } catch (error) { next(error) }
}

const deleteUser = async (req, res, next) => {
  try {
    await User.findByIdAndDelete(req.params.id)
    res.json({ success: true, message: 'User deleted successfully' })
  } catch (error) { next(error) }
}

const adminUpdateUser = async (req, res, next) => {
  try {
    const { name, phone, address, gender, isActive } = req.body
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { name, phone, address, gender, isActive },
      { new: true }
    ).select('-password')
    if (!user) return res.status(404).json({ success: false, message: 'User not found' })
    res.json({ success: true, user })
  } catch (error) { next(error) }
}

module.exports = { getProfile, updateProfile, getAllUsers, deleteUser, getUserById, adminUpdateUser }