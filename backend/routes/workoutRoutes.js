const express = require('express')
const router = express.Router()
const { protect, adminOnly } = require('../middleware/authMiddleware')
const { getWorkouts, createWorkout, updateWorkout, deleteWorkout } = require('../controllers/workoutController')

router.get('/', protect, getWorkouts)
router.post('/', protect, adminOnly, createWorkout)
router.put('/:id', protect, adminOnly, updateWorkout)
router.delete('/:id', protect, adminOnly, deleteWorkout)

module.exports = router