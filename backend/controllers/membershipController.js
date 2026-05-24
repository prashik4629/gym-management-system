const Membership = require('../models/Membership')

const createMembership = async (req, res, next) => {
  try {
    const { user, plan, startDate, endDate, paymentStatus } = req.body
    await Membership.updateMany({ user }, { status: 'expired' })
    const membership = await Membership.create({ user, plan, startDate, endDate, paymentStatus, status: 'active' })
    const populated = await membership.populate(['user', 'plan'])
    res.status(201).json({ success: true, membership: populated })
  } catch (error) { next(error) }
}

const getMyMembership = async (req, res, next) => {
  try {
    const membership = await Membership.findOne({ user: req.user._id, status: 'active' }).populate('plan')
    res.json({ success: true, membership })
  } catch (error) { next(error) }
}

const getAllMemberships = async (req, res, next) => {
  try {
    const memberships = await Membership.find().populate('user', 'name email').populate('plan', 'name price').sort({ createdAt: -1 })
    res.json({ success: true, memberships })
  } catch (error) { next(error) }
}

const updateMembershipStatus = async (req, res, next) => {
  try {
    const membership = await Membership.findByIdAndUpdate(req.params.id, req.body, { new: true })
    res.json({ success: true, membership })
  } catch (error) { next(error) }
}

const deleteMembership = async (req, res, next) => {
  try {
    await Membership.findByIdAndDelete(req.params.id)
    res.json({ success: true, message: 'Membership deleted' })
  } catch (error) { next(error) }
}

module.exports = { createMembership, getMyMembership, getAllMemberships, updateMembershipStatus, deleteMembership }