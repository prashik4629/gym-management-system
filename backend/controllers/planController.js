const Plan = require('../models/Plan')

const getPlans = async (req, res, next) => {
  try {
    const plans = await Plan.find({ isActive: true })
    res.json({ success: true, plans })
  } catch (error) { next(error) }
}

const createPlan = async (req, res, next) => {
  try {
    const plan = await Plan.create(req.body)
    res.status(201).json({ success: true, plan })
  } catch (error) { next(error) }
}

const updatePlan = async (req, res, next) => {
  try {
    const plan = await Plan.findByIdAndUpdate(req.params.id, req.body, { new: true })
    res.json({ success: true, plan })
  } catch (error) { next(error) }
}

const deletePlan = async (req, res, next) => {
  try {
    await Plan.findByIdAndDelete(req.params.id)
    res.json({ success: true, message: 'Plan deleted' })
  } catch (error) { next(error) }
}
module.exports = { getPlans, createPlan, updatePlan, deletePlan }