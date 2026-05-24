const mongoose = require('mongoose')

const paymentSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  membership: { type: mongoose.Schema.Types.ObjectId, ref: 'Membership' },
  amount: { type: Number, required: true },
  method: { type: String, enum: ['cash', 'upi', 'card', 'online'], default: 'cash' },
  status: { type: String, enum: ['paid', 'pending', 'failed'], default: 'pending' },
  invoiceNumber: { type: String, unique: true },
  paidAt: { type: Date },
  notes: { type: String, default: '' },
}, { timestamps: true })

module.exports = mongoose.model('Payment', paymentSchema)