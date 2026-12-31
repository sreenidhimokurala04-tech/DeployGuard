const express = require('express')
const router = express.Router()
const Deployment = require('../models/Deployment')

// GET: Get all deployments
router.get('/', async (req, res) => {
  try {
    const deployments = await Deployment.find().sort({ createdAt: -1 })
    res.status(200).json(deployments)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// POST: Create a deployment
router.post('/', async (req, res) => {
  try {
    const { projectName, environment, version } = req.body

    const deployment = await Deployment.create({
      projectName,
      environment,
      version
    })

    res.status(201).json(deployment)
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
})

// PUT: Update deployment status
router.put('/:id/status', async (req, res) => {
  try {
    const { status } = req.body

    const allowedStatuses = ['Pending', 'Successful', 'Failed']

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        message: 'Invalid deployment status'
      })
    }

    const deployment = await Deployment.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    )

    if (!deployment) {
      return res.status(404).json({
        message: 'Deployment not found'
      })
    }

    res.status(200).json(deployment)
  } catch (error) {
    res.status(500).json({
      message: error.message
    })
  }
})

// DELETE: Delete a deployment
router.delete('/:id', async (req, res) => {
  try {
    const deployment = await Deployment.findByIdAndDelete(req.params.id)

    if (!deployment) {
      return res.status(404).json({
        message: 'Deployment not found'
      })
    }

    res.status(200).json({
      message: 'Deployment deleted successfully'
    })
  } catch (error) {
    res.status(500).json({
      message: error.message
    })
  }
})
module.exports = router