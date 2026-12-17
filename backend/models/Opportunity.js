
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

    // External opportunity tracking
    source: {
      type: String,
      default: 'CampusConnect'
    },

    externalId: {
      type: String
    },

    sourceUrl: {
      type: String
    },

    isExternal: {
      type: Boolean,
      default: false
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

// Prevent duplicate imports from the same source
opportunitySchema.index(
  { source: 1, externalId: 1 },
  {
    unique: true,
    partialFilterExpression: {
      isExternal: true,
      externalId: { $type: 'string' }
    }
  }
)

module.exports = mongoose.model('Opportunity', opportunitySchema)
