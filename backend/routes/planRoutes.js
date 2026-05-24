const express = require('express')
const router = express.Router()
const { protect, adminOnly } = require('../middleware/authMiddleware')
const { getPlans, createPlan, updatePlan, deletePlan } = require('../controllers/planController')

router.get('/', getPlans)
router.post('/', protect, adminOnly, createPlan)
router.put('/:id', protect, adminOnly, updatePlan)
router.delete('/:id', protect, adminOnly, deletePlan)

module.exports = router