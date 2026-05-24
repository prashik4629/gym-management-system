const Workout = require('../models/Workout')

const getWorkouts = async (req, res, next) => {
  try {
    const { level, category } = req.query
    let query = { $or: [{ isGlobal: true }, { assignedTo: req.user._id }] }
    if (level) query.level = level
    if (category) query.category = category
    const workouts = await Workout.find(query)
    res.json({ success: true, workouts })
  } catch (error) { next(error) }
}

const createWorkout = async (req, res, next) => {
  try {
    const workout = await Workout.create(req.body)
    res.status(201).json({ success: true, workout })
  } catch (error) { next(error) }
}

const updateWorkout = async (req, res, next) => {
  try {
    const workout = await Workout.findByIdAndUpdate(req.params.id, req.body, { new: true })
    res.json({ success: true, workout })
  } catch (error) { next(error) }
}

const deleteWorkout = async (req, res, next) => {
  try {
    await Workout.findByIdAndDelete(req.params.id)
    res.json({ success: true, message: 'Workout deleted' })
  } catch (error) { next(error) }
}

module.exports = { getWorkouts, createWorkout, updateWorkout, deleteWorkout }