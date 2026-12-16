
const express = require('express')
const axios = require('axios')
const multer = require('multer')
const FormData = require('form-data')

const router = express.Router()

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 5 * 1024 * 1024
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype === 'application/pdf') {
      cb(null, true)
    } else {
      cb(new Error('Only PDF files are allowed'))
    }
  }
})

router.post('/analyze', upload.single('resume'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'Please upload a PDF resume'
      })
    }

    const formData = new FormData()

    formData.append('file', req.file.buffer, {
      filename: req.file.originalname,
      contentType: 'application/pdf'
    })

    const response = await axios.post(
      `${process.env.AI_SERVICE_URL || 'http://127.0.0.1:8000'}/analyze-resume`,
      formData,
      {
        headers: formData.getHeaders(),
        maxBodyLength: Infinity
      }
    )

    res.json(response.data)

  } catch (error) {
    console.error('Resume Analysis Error:', error.response?.data || error.message)

    res.status(error.response?.status || 500).json({
      success: false,
      message: error.response?.data?.detail || 'Unable to analyze resume'
    })
  }
})

module.exports = router
