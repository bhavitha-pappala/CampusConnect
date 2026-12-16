const express = require('express')
const SavedOpportunity = require('../models/SavedOpportunity')
const Opportunity = require('../models/Opportunity')
const authMiddleware = require('../middleware/authMiddleware')

const router = express.Router()

// Save an Opportunity
router.post('/:opportunityId', authMiddleware, async (req, res) => {
  try {
    const opportunity = await Opportunity.findById(req.params.opportunityId)

    if (!opportunity) {
      return res.status(404).json({
        success: false,
        message: 'Opportunity not found'
      })
    }

    const saved = await SavedOpportunity.create({
      student: req.user.id,
      opportunity: req.params.opportunityId
    })

    res.status(201).json({
      success: true,
      message: 'Opportunity saved successfully!',
      saved
    })
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: 'Opportunity already saved'
      })
    }

    res.status(500).json({
      success: false,
      message: error.message
    })
  }
})


// Get Logged-in Student's Saved Opportunities
router.get('/', authMiddleware, async (req, res) => {
  try {
    const savedOpportunities = await SavedOpportunity.find({
      student: req.user.id
    })
      .populate('opportunity')
      .sort({ createdAt: -1 })

    res.status(200).json({
      success: true,
      count: savedOpportunities.length,
      savedOpportunities
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    })
  }
})


// Remove a Saved Opportunity
router.delete('/:opportunityId', authMiddleware, async (req, res) => {
  try {
    const saved = await SavedOpportunity.findOneAndDelete({
      student: req.user.id,
      opportunity: req.params.opportunityId
    })

    if (!saved) {
      return res.status(404).json({
        success: false,
        message: 'Saved opportunity not found'
      })
    }

    res.status(200).json({
      success: true,
      message: 'Saved opportunity removed successfully!'
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    })
  }
})

module.exports = router