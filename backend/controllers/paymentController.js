const Payment = require('../models/Payment')

const generateInvoice = () => 'INV-' + Date.now() + '-' + Math.floor(Math.random() * 1000)

const createPayment = async (req, res, next) => {
  try {
    const payment = await Payment.create({ ...req.body, invoiceNumber: generateInvoice(), paidAt: req.body.status === 'paid' ? new Date() : null })
    res.status(201).json({ success: true, payment })
  } catch (error) { next(error) }
}

const getMyPayments = async (req, res, next) => {
  try {
    const payments = await Payment.find({ user: req.user._id }).sort({ createdAt: -1 })
    res.json({ success: true, payments })
  } catch (error) { next(error) }
}

const getAllPayments = async (req, res, next) => {
  try {
    const payments = await Payment.find().populate('user', 'name email').sort({ createdAt: -1 })
    res.json({ success: true, payments })
  } catch (error) { next(error) }
}

const updatePayment = async (req, res, next) => {
  try {
    const payment = await Payment.findByIdAndUpdate(req.params.id, req.body, { new: true })
    res.json({ success: true, payment })
  } catch (error) { next(error) }
}

module.exports = { createPayment, getMyPayments, getAllPayments, updatePayment }