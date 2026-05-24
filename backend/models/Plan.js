const mongoose = require('mongoose')

const planSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  description: { type: String, default: '' },
  price: { type: Number, required: true },
  durationInDays: { type: Number, required: true },
  features: [{ type: String }],
  isActive: { type: Boolean, default: true },
  discount: { type: Number, default: 0 },
}, { timestamps: true })

module.exports = mongoose.model('Plan', planSchema)