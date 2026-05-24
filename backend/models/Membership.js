const mongoose = require('mongoose')

const membershipSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  plan: { type: mongoose.Schema.Types.ObjectId, ref: 'Plan', required: true },
  startDate: { type: Date, required: true },
  endDate: { type: Date, required: true },
  status: { type: String, enum: ['active', 'expired', 'frozen', 'suspended'], default: 'active' },
  paymentStatus: { type: String, enum: ['paid', 'pending', 'overdue'], default: 'pending' },
  autoRenew: { type: Boolean, default: false },
}, { timestamps: true })

module.exports = mongoose.model('Membership', membershipSchema)