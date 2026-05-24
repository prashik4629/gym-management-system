const express = require('express')
const router = express.Router()
const { protect, adminOnly } = require('../middleware/authMiddleware')
const { createPayment, getMyPayments, getAllPayments, updatePayment } = require('../controllers/paymentController')

router.post('/', protect, adminOnly, createPayment)
router.get('/my', protect, getMyPayments)
router.get('/', protect, adminOnly, getAllPayments)
router.put('/:id', protect, adminOnly, updatePayment)

module.exports = router