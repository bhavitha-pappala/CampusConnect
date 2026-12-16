
const mongoose = require('mongoose')

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },

    password: {
      type: String,
      required: true
    },

    college: {
      type: String,
      required: true
    },

    branch: {
      type: String,
      required: true
    },

    year: {
      type: Number,
      required: true
    },

    skills: {
      type: [String],
      default: []
    },

    role: {
      type: String,
      enum: ['student', 'admin'],
      default: 'student'
    }
  },
  {
    timestamps: true
  }
)

module.exports = mongoose.model('User', userSchema)
