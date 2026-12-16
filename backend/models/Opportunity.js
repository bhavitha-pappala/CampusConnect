
const mongoose = require('mongoose')

const opportunitySchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },

    company: {
      type: String,
      required: true
    },

    description: {
      type: String,
      required: true
    },

    type: {
      type: String,
      enum: [
        'Internship',
        'Hackathon',
        'Workshop',
        'Competition',
        'Placement'
      ],
      required: true
    },

    location: {
      type: String,
      default: 'Not specified'
    },

    mode: {
      type: String,
      enum: ['Online', 'Offline', 'Hybrid'],
      default: 'Online'
    },

    stipend: {
      type: String,
      default: 'Not specified'
    },

    duration: {
      type: String,
      default: 'Not specified'
    },

    deadline: {
      type: Date
    },

    eligibility: {
      type: String
    },

    skillsRequired: {
      type: [String],
      default: []
    },

    applicationLink: {
      type: String
    },

    postedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },

    status: {
      type: String,
      enum: ['Active', 'Closed'],
      default: 'Active'
    }
  },
  {
    timestamps: true
  }
)

module.exports = mongoose.model('Opportunity', opportunitySchema)
