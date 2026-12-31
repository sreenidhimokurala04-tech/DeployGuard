const mongoose = require('mongoose')

const deploymentSchema = new mongoose.Schema(
  {
    projectName: {
      type: String,
      required: true,
      trim: true
    },

    environment: {
      type: String,
      enum: ['Development', 'Testing', 'Production'],
      required: true
    },

    version: {
      type: String,
      required: true,
      trim: true
    },

    status: {
      type: String,
      enum: ['Pending', 'Successful', 'Failed'],
      default: 'Pending'
    }
  },
  {
    timestamps: true
  }
)

module.exports = mongoose.model('Deployment', deploymentSchema)