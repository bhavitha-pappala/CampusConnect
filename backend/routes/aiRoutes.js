
const express = require('express')
const axios = require('axios')

const router = express.Router()

router.post('/recommend', async (req, res) => {
  try {
    const response = await axios.post(
      `${process.env.AI_SERVICE_URL || 'http://127.0.0.1:8000'}/recommend`,
      req.body
    )

    res.json(response.data)

  } catch (error) {
    console.error('AI Service Error:', error.message)

    res.status(500).json({
      success: false,
      message: 'Unable to get AI recommendations'
    })
  }
})

router.post('/skill-gap', async (req, res) => {
  try {
    const response = await axios.post(
      `${process.env.AI_SERVICE_URL || 'http://127.0.0.1:8000'}/skill-gap',
      req.body
    )
    res.json(response.data)
  } catch (error) {
    console.error('Skill Gap Error:', error.message)
    res.status(500).json({
      success: false,
      message: 'Unable to analyze skill gap'
    })
  }
})

router.post('/check-eligibility', async (req, res) => {
  try {
    const response = await axios.post(
      '`${process.env.AI_SERVICE_URL || 'http://127.0.0.1:8000'}/check-eligibility',
      req.body
    )
    res.json(response.data)
  } catch (error) {
    console.error('Eligibility Error:', error.message)
    res.status(500).json({
      success: false,
      message: 'Unable to check eligibility'
    })
  }
})

module.exports = router
