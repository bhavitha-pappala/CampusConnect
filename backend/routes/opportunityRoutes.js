const express = require('express')
const Opportunity = require('../models/Opportunity')
const authMiddleware = require('../middleware/authMiddleware')
const adminMiddleware = require('../middleware/adminMiddleware')
const router = express.Router()
const crypto = require('crypto')
const { syncBrabbleHackathons } = require('../services/opportunitySyncService')
const {
  syncJobicyInternships
} = require('../services/internshipSyncService')
const {
  syncTechsnapWorkshops
} = require('../services/workshopSyncService')
// Get All Active Opportunities
router.get('/', async (req, res) => {
  try {
    const opportunities = await Opportunity.find({
      status: 'Active'
    }).sort({ createdAt: -1 })

    res.status(200).json({
      success: true,
      count: opportunities.length,
      opportunities
    })

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    })
  }
})

// Get Single Opportunity by ID
router.get('/:id', async (req, res) => {
  try {
    const opportunity = await Opportunity.findById(req.params.id)

    if (!opportunity) {
      return res.status(404).json({
        success: false,
        message: 'Opportunity not found'
      })
    }

    res.status(200).json({
      success: true,
      opportunity
    })

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    })
  }
})

// Add New Opportunity (Admin Only)
router.post(
  '/',
  authMiddleware,
  adminMiddleware,
  async (req, res) => {
    try {
      const {
        title,
        company,
        description,
        type,
        location,
        mode,
        stipend,
        duration,
        deadline,
        eligibility,
        skillsRequired
      } = req.body

      const opportunity = await Opportunity.create({
        title,
        company,
        description,
        type,
        location,
        mode,
        stipend,
        duration,
        deadline,
        eligibility,
        skillsRequired,
        postedBy: req.user.id
      })

      res.status(201).json({
        success: true,
        message: 'Opportunity created successfully!',
        opportunity
      })

    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      })
    }
  }
)

// Delete Opportunity (Admin Only)
router.delete(
  '/:id',
  authMiddleware,
  adminMiddleware,
  async (req, res) => {
    try {
      const opportunity = await Opportunity.findByIdAndDelete(
        req.params.id
      )

      if (!opportunity) {
        return res.status(404).json({
          success: false,
          message: 'Opportunity not found'
        })
      }

      res.status(200).json({
        success: true,
        message: 'Opportunity deleted successfully!'
      })

    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      })
    }
  }
)

// Update Opportunity (Admin Only)
router.put(
  '/:id',
  authMiddleware,
  adminMiddleware,
  async (req, res) => {
    try {
      const opportunity = await Opportunity.findByIdAndUpdate(
        req.params.id,
        req.body,
        {
          new: true,
          runValidators: true
        }
      )

      if (!opportunity) {
        return res.status(404).json({
          success: false,
          message: 'Opportunity not found'
        })
      }

      res.status(200).json({
        success: true,
        message: 'Opportunity updated successfully!',
        opportunity
      })

    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      })
    }
  }
)

// Manually synchronize Brabble hackathons
router.post('/sync/brabble', async (req, res) => {
  try {
    const expectedSecret = process.env.SYNC_SECRET
    const receivedSecret = req.headers['x-sync-secret']

    if (!expectedSecret || !receivedSecret) {
      return res.status(401).json({
        success: false,
        message: 'Unauthorized sync request'
      })
    }

    const expectedBuffer = Buffer.from(expectedSecret)
    const receivedBuffer = Buffer.from(receivedSecret)

    if (
      expectedBuffer.length !== receivedBuffer.length ||
      !crypto.timingSafeEqual(expectedBuffer, receivedBuffer)
    ) {
      return res.status(401).json({
        success: false,
        message: 'Unauthorized sync request'
      })
    }

    const result = await syncBrabbleHackathons()

    res.status(200).json({
      success: true,
      message: 'Brabble synchronization completed',
      result
    })

  } catch (error) {
    console.error('Brabble sync failed:', error.message)

    res.status(500).json({
      success: false,
      message: error.message
    })
  }
})

// Manually synchronize Jobicy internships
router.post('/sync/jobicy', async (req, res) => {
  try {
    const expectedSecret = process.env.SYNC_SECRET
    const receivedSecret = req.headers['x-sync-secret']
  
    if (!expectedSecret || !receivedSecret) {
      return res.status(401).json({
        success: false,
        message: 'Unauthorized sync request'
      })
    }

    const expectedBuffer = Buffer.from(expectedSecret)
    const receivedBuffer = Buffer.from(receivedSecret)

    if (
      expectedBuffer.length !== receivedBuffer.length ||
      !crypto.timingSafeEqual(expectedBuffer, receivedBuffer)
    ) {
      return res.status(401).json({
        success: false,
        message: 'Unauthorized sync request'
      })
    }

    const result = await syncJobicyInternships()

    res.status(200).json({
      success: true,
      message: 'Jobicy internship synchronization completed',
      result
    })

  } catch (error) {
    console.error('Jobicy sync failed:', error.message)

    res.status(500).json({
      success: false,
      message: error.message
    })
  }
})

// Manually synchronize Techsnap workshops
router.post('/sync/techsnap', async (req, res) => {
  try {
    const expectedSecret = process.env.SYNC_SECRET
    const receivedSecret = req.headers['x-sync-secret']

    if (!expectedSecret || !receivedSecret) {
      return res.status(401).json({
        success: false,
        message: 'Unauthorized sync request'
      })
    }

    const expectedBuffer = Buffer.from(expectedSecret)
    const receivedBuffer = Buffer.from(receivedSecret)

    if (
      expectedBuffer.length !== receivedBuffer.length ||
      !crypto.timingSafeEqual(expectedBuffer, receivedBuffer)
    ) {
      return res.status(401).json({
        success: false,
        message: 'Unauthorized sync request'
      })
    }

    const result = await syncTechsnapWorkshops()

    res.status(200).json({
      success: true,
      message: 'Techsnap workshop synchronization completed',
      result
    })
  } catch (error) {
    console.error('Techsnap workshop sync failed:', error.message)

    res.status(500).json({
      success: false,
      message: error.message
    })
  }
})

module.exports = router