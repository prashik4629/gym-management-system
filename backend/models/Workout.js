const mongoose = require('mongoose')

const exerciseSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String },
  targetMuscle: { type: String },
  sets: { type: Number },
  reps: { type: String },
  imageUrl: { type: String, default: '' },
})

const workoutSchema = new mongoose.Schema({
  title: { type: String, required: true },
  category: { type: String, enum: ['strength', 'cardio', 'flexibility', 'hiit', 'yoga'], required: true },
  level: { type: String, enum: ['beginner', 'intermediate', 'advanced'], required: true },
  exercises: [exerciseSchema],
  assignedTo: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  isGlobal: { type: Boolean, default: false },
}, { timestamps: true })

module.exports = mongoose.model('Workout', workoutSchema)