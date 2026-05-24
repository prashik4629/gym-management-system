const express = require('express')
const router = express.Router()
const { protect, adminOnly } = require('../middleware/authMiddleware')
const { getProfile, updateProfile, getAllUsers, deleteUser, getUserById, adminUpdateUser } = require('../controllers/userController')

router.get('/profile', protect, getProfile)
router.put('/profile', protect, updateProfile)
router.get('/', protect, adminOnly, getAllUsers)
router.get('/:id', protect, adminOnly, getUserById)
router.delete('/:id', protect, adminOnly, deleteUser)
router.put('/:id/admin', protect, adminOnly, adminUpdateUser)

module.exports = router