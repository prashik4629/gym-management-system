const express = require('express')
const router = express.Router()
const { protect, adminOnly } = require('../middleware/authMiddleware')
const { createMembership, getMyMembership, getAllMemberships, updateMembershipStatus } = require('../controllers/membershipController')

router.post('/', protect, adminOnly, createMembership)
router.get('/my', protect, getMyMembership)
router.get('/', protect, adminOnly, getAllMemberships)
router.put('/:id', protect, adminOnly, updateMembershipStatus)
router.delete('/:id', protect, adminOnly, require('../controllers/membershipController').deleteMembership)

module.exports = router