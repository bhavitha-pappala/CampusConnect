
const express = require('express')
const router = express.Router()

const User = require('../models/User')
const Opportunity = require('../models/Opportunity')
const Application = require('../models/Application')

const authMiddleware = require('../middleware/authMiddleware')
const adminMiddleware = require('../middleware/adminMiddleware')

// Get dashboard statistics
router.get(
  '/stats',
  authMiddleware,
  adminMiddleware,
  async (req, res) => {
    try {
      const totalStudents = await User.countDocuments({
        role: 'student'
      })

      const totalAdmins = await User.countDocuments({
        role: 'admin'
      })

      const totalOpportunities = await Opportunity.countDocuments()

      const totalApplications = await Application.countDocuments()

      const pendingApplications = await Application.countDocuments({
        status: 'Pending'
      })

      res.json({
        success: true,
        stats: {
          totalStudents,
          totalAdmins,
          totalOpportunities,
          totalApplications,
          pendingApplications
        }
      })
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      })
    }
  }
)

module.exports = router