
const express = require('express')
const Application = require('../models/Application')
const Opportunity = require('../models/Opportunity')
const authMiddleware = require('../middleware/authMiddleware')
const adminMiddleware = require('../middleware/adminMiddleware')

const router = express.Router()

// Apply for an Opportunity
router.post('/:opportunityId', authMiddleware, async (req, res) => {
  try {
    const { fullName, email, resume, coverLetter, skills } = req.body

    const opportunity = await Opportunity.findById(req.params.opportunityId)

    if (!opportunity) {
      return res.status(404).json({
        success: false,
        message: 'Opportunity not found'
      })
    }

    const application = await Application.create({
      student: req.user.id,
      opportunity: req.params.opportunityId,
      fullName,
      email,
      resume,
      coverLetter,
      skills
    })

    console.log('Application submitted by student:', req.user.id)
    console.log('Created application ID:', application._id)

    res.status(201).json({
      success: true,
      message: 'Application submitted successfully!',
      application
    })
  } catch (error) {
    console.error('Application Submission Error:', error.message)

    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: 'You have already applied for this opportunity.'
      })
    }

    res.status(500).json({
      success: false,
      message: error.message
    })
  }
})


// Get Logged-in Student's Applications
router.get('/my-applications', authMiddleware, async (req, res) => {
  try {
    console.log('Logged-in student ID:', req.user.id)

    const applications = await Application.find({
      student: req.user.id
    })
      .populate('opportunity', 'title company type location stipend deadline')
      .sort({ createdAt: -1 })

    console.log('Applications found:', applications.length)
    console.log('Applications:', applications)

    res.status(200).json({
      success: true,
      count: applications.length,
      applications
    })
  } catch (error) {
    console.error('Fetch Applications Error:', error.message)

    res.status(500).json({
      success: false,
      message: error.message
    })
  }
})


// Admin - Get All Applications
router.get('/all', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const applications = await Application.find()
      .populate('student', 'name email college branch year')
      .populate('opportunity', 'title company type')
      .sort({ createdAt: -1 })

    res.status(200).json({
      success: true,
      count: applications.length,
      applications
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    })
  }
})


// Admin - Update Application Status
router.patch(
  '/:applicationId/status',
  authMiddleware,
  adminMiddleware,
  async (req, res) => {
    try {
      const { status } = req.body

      const allowedStatuses = [
        'Pending',
        'Under Review',
        'Shortlisted',
        'Rejected',
        'Accepted'
      ]

      if (!allowedStatuses.includes(status)) {
        return res.status(400).json({
          success: false,
          message: 'Invalid application status'
        })
      }

      const application = await Application.findByIdAndUpdate(
        req.params.applicationId,
        { status },
        { new: true, runValidators: true }
      )

      if (!application) {
        return res.status(404).json({
          success: false,
          message: 'Application not found'
        })
      }

      res.status(200).json({
        success: true,
        message: 'Application status updated successfully!',
        application
      })
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      })
    }
  }
)


// Student - Withdraw Application
router.delete('/:applicationId', authMiddleware, async (req, res) => {
  try {
    const application = await Application.findOneAndDelete({
      _id: req.params.applicationId,
      student: req.user.id
    })

    if (!application) {
      return res.status(404).json({
        success: false,
        message: 'Application not found or access denied'
      })
    }

    res.status(200).json({
      success: true,
      message: 'Application withdrawn successfully!'
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    })
  }
})

module.exports = router
