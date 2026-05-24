const express = require('express')
const cors = require('cors')
const connectDB = require('./config/db')

require('dotenv').config()

connectDB()

const app = express()

app.use(cors())
app.use(express.json())

app.use('/api/auth', require('./routes/authRoutes'))
app.use('/api/users', require('./routes/userRoutes'))
app.use('/api/plans', require('./routes/planRoutes'))
app.use('/api/memberships', require('./routes/membershipRoutes'))
app.use('/api/attendance', require('./routes/attendanceRoutes'))
app.use('/api/payments', require('./routes/paymentRoutes'))
app.use('/api/workouts', require('./routes/workoutRoutes'))
app.use('/api/notifications', require('./routes/notificationRoutes'))

app.use((err, req, res, next) => {
  const status = err.statusCode || 500
  res.status(status).json({ success: false, message: err.message || 'Server Error' })
})

const PORT = process.env.PORT || 5000
app.listen(PORT, () => console.log(`Server running on port ${PORT}`))