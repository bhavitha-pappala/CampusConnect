
const express = require('express')
const cors = require('cors')
require('dotenv').config()

const authMiddleware = require('./middleware/authMiddleware')
const connectDB = require('./config/db')
const authRoutes = require('./routes/authRoutes')
const opportunityRoutes = require('./routes/opportunityRoutes')
const applicationRoutes = require('./routes/applicationRoutes')
const savedOpportunityRoutes = require('./routes/savedOpportunityRoutes')
const User = require('./models/User')
const adminRoutes = require('./routes/adminRoutes')
const aiRoutes = require('./routes/aiRoutes')
const resumeRoutes = require('./routes/resumeRoutes')

const app = express()

// Middleware
app.use(cors())
app.use(express.json())

// Authentication routes
app.use('/api/auth', authRoutes)
app.use('/api/opportunities', opportunityRoutes)
app.use('/api/applications', applicationRoutes)
app.use('/api/saved-opportunities', savedOpportunityRoutes)
app.use('/api/admin', adminRoutes)
app.use('/api/ai', aiRoutes)
app.use('/api/resume', resumeRoutes)

// Home route

app.get('/api/profile', authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password')

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      })
    }

    res.json({
      success: true,
      user
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    })
  }
})


app.put('/api/profile', authMiddleware, async (req, res) => {
  try {
    const { name, college, branch, year, skills } = req.body

    const user = await User.findByIdAndUpdate(
      req.user.id,
      {
        name,
        college,
        branch,
        year,
        skills
      },
      {
        new: true,
        runValidators: true
      }
    ).select('-password')

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      })
    }

    res.json({
      success: true,
      message: 'Profile updated successfully!',
      user
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    })
  }
})

app.get('/api/profile', authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password')

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      })
    }

    res.json({
      success: true,
      user
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    })
  }
})

// API health check
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'CampusConnect API is running successfully!'
  })
})

// Protected Profile Route
app.get('/api/profile', authMiddleware, (req, res) => {
  res.json({
    success: true,
    message: 'Welcome! You are authenticated.',
    user: req.user
  })
})

// Connect database and start server
const startServer = async () => {
  await connectDB()

  const PORT = process.env.PORT || 5000

  app.listen(PORT, () => {
    console.log(`CampusConnect server running on port ${PORT}`)
  })
}

startServer()
