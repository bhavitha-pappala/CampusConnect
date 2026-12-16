
const mongoose = require('mongoose')

const applicationSchema = new mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },

    opportunity: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Opportunity',
      required: true
    },

    fullName: {
      type: String,
      required: true
    },

    email: {
      type: String,
      required: true
    },

    resume: {
      type: String,
      default: ''
    },

    coverLetter: {
      type: String,
      default: ''
    },

    skills: {
      type: [String],
      default: []
    },

    status: {
      type: String,
      enum: [
        'Pending',
        'Under Review',
        'Shortlisted',
        'Rejected',
        'Accepted'
      ],
      default: 'Pending'
    }
  },
  {
    timestamps: true
  }
)

// Prevent the same student from applying twice
applicationSchema.index(
  { student: 1, opportunity: 1 },
  { unique: true }
)

module.exports = mongoose.model('Application', applicationSchema)
