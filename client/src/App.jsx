
import { useState, useEffect } from 'react'
import './App.css'

const defaultChecks = [
  { label: 'Environment configured', completed: false },
  { label: 'Tests passed', completed: false },
  { label: 'Database connected', completed: false },
  { label: 'Build completed', completed: false },
  { label: 'Configuration verified', completed: false }
]

function App() {
  const [deployments, setDeployments] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [projectName, setProjectName] = useState('')
  const [environment, setEnvironment] = useState('Development')
  const [version, setVersion] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [searchTerm, setSearchTerm] = useState('')
  const [environmentFilter, setEnvironmentFilter] = useState('All')
  const [statusFilter, setStatusFilter] = useState('All')

  // Load saved readiness checks from browser storage
  const [readinessChecks, setReadinessChecks] = useState(() => {
    try {
      const savedChecks = localStorage.getItem('deployguardReadiness')
      return savedChecks ? JSON.parse(savedChecks) : defaultChecks
    } catch {
      return defaultChecks
    }
  })

  // Automatically save checklist whenever it changes
  useEffect(() => {
    localStorage.setItem(
      'deployguardReadiness',
      JSON.stringify(readinessChecks)
    )
  }, [readinessChecks])

  // Load deployments from backend
  useEffect(() => {
    async function loadDeployments() {
      try {
        const response = await fetch('http://localhost:5000/api/deployments')

        if (!response.ok) {
          throw new Error('Could not load deployments')
        }

        const data = await response.json()
        setDeployments(data)
      } catch (err) {
        console.error(err)
        setError('Unable to connect to the backend. Please check the server.')
      } finally {
        setLoading(false)
      }
    }

    loadDeployments()
  }, [])

  // Dashboard statistics
  const successful = deployments.filter(
    deployment => deployment.status === 'Successful'
  ).length

  const failed = deployments.filter(
    deployment => deployment.status === 'Failed'
  ).length

  const pending = deployments.filter(
    deployment => deployment.status === 'Pending'
  ).length

  // Deployment analytics
  const successRate = deployments.length === 0
    ? 0
    : Math.round((successful / deployments.length) * 100)

  const developmentCount = deployments.filter(
    deployment => deployment.environment === 'Development'
  ).length

  const testingCount = deployments.filter(
    deployment => deployment.environment === 'Testing'
  ).length

  const productionCount = deployments.filter(
    deployment => deployment.environment === 'Production'
  ).length

  // Readiness score
  const readinessScore = Math.round(
    (readinessChecks.filter(check => check.completed).length /
      readinessChecks.length) * 100
  )

  // Search and filters
  const filteredDeployments = deployments.filter(deployment => {
    const matchesSearch = deployment.projectName
      .toLowerCase()
      .includes(searchTerm.toLowerCase())

    const matchesEnvironment =
      environmentFilter === 'All' ||
      deployment.environment === environmentFilter

    const matchesStatus =
      statusFilter === 'All' ||
      deployment.status === statusFilter

    return matchesSearch && matchesEnvironment && matchesStatus
  })

  // Create deployment
  async function handleSubmit(event) {
    event.preventDefault()
    setError('')

    const newDeployment = {
      projectName: projectName.trim(),
      environment,
      version: version.trim()
    }

    try {
      const response = await fetch('http://localhost:5000/api/deployments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(newDeployment)
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Failed to create deployment')
      }

      setDeployments(previous => [data, ...previous])
      setProjectName('')
      setVersion('')
      setEnvironment('Development')
      setShowForm(false)
    } catch (err) {
      console.error(err)
      setError(err.message || 'Unable to create deployment')
    }
  }

  // Update deployment status
  async function handleStatusChange(id, status) {
    setError('')

    try {
      const response = await fetch(
        `http://localhost:5000/api/deployments/${id}/status`,
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ status })
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Failed to update status')
      }

      setDeployments(previous =>
        previous.map(deployment =>
          deployment._id === id ? data : deployment
        )
      )
    } catch (err) {
      console.error(err)
      setError(err.message || 'Unable to update deployment status')
    }
  }

  // Delete deployment
  async function handleDelete(id) {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this deployment?'
    )

    if (!confirmDelete) return

    setError('')

    try {
      const response = await fetch(
        `http://localhost:5000/api/deployments/${id}`,
        {
          method: 'DELETE'
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Failed to delete deployment')
      }

      setDeployments(previous =>
        previous.filter(deployment => deployment._id !== id)
      )
    } catch (err) {
      console.error(err)
      setError(err.message || 'Unable to delete deployment')
    }
  }

  // Update checklist
  function handleChecklistChange(index) {
    setReadinessChecks(previous =>
      previous.map((item, i) =>
        i === index
          ? { ...item, completed: !item.completed }
          : item
      )
    )
  }

  return (
    <div className="app">
      <header className="header">
        <h2>DeployGuard</h2>
        <span>Deployment Monitoring System</span>
      </header>

      <main className="dashboard">
        <div className="welcome">
          <h1>Deployment Dashboard</h1>
          <p>Monitor and manage your software deployments.</p>
        </div>

        <section className="stats">
          <div className="stat-card">
            <h3>Total Deployments</h3>
            <p>{deployments.length}</p>
          </div>
          <div className="stat-card">
            <h3>Successful</h3>
            <p>{successful}</p>
          </div>
          <div className="stat-card">
            <h3>Failed</h3>
            <p>{failed}</p>
          </div>
          <div className="stat-card">
            <h3>Pending</h3>
            <p>{pending}</p>
          </div>
        </section>

        <section className="deployment-section">
          <h2>Deployment Analytics</h2>
          <h3>Success Rate: {successRate}%</h3>

          <div className="readiness-progress">
            <div
              className="readiness-progress-fill"
              style={{ width: `${successRate}%` }}
            />
          </div>

          <p>
            {successful} successful out of {deployments.length} total deployments.
          </p>

          <h3>Environment Distribution</h3>
          <p>Development: {developmentCount}</p>
          <p>Testing: {testingCount}</p>
          <p>Production: {productionCount}</p>
        </section>

        <section className="deployment-section">
          <h2>Deployment Readiness</h2>
          <h3>Readiness Score: {readinessScore}/100</h3>

          <div className="readiness-progress">
            <div
              className="readiness-progress-fill"
              style={{ width: `${readinessScore}%` }}
            />
          </div>

          <p>
            {readinessScore === 100
              ? 'All readiness checks completed!'
              : 'Complete all checks to reach 100% readiness.'}
          </p>

          {readinessChecks.map((check, index) => (
            <div key={index}>
              <label>
                <input
                  type="checkbox"
                  checked={check.completed}
                  onChange={() => handleChecklistChange(index)}
                />
                {check.label}
              </label>
            </div>
          ))}
        </section>

        <section className="deployment-section">
          <h2>Recent Deployments</h2>

          {error && <p role="alert">{error}</p>}

          <input
            type="text"
            placeholder="Search by project name..."
            value={searchTerm}
            onChange={event => setSearchTerm(event.target.value)}
          />

          <select
            value={environmentFilter}
            onChange={event => setEnvironmentFilter(event.target.value)}
          >
            <option value="All">All Environments</option>
            <option value="Development">Development</option>
            <option value="Testing">Testing</option>
            <option value="Production">Production</option>
          </select>

          <select
            value={statusFilter}
            onChange={event => setStatusFilter(event.target.value)}
          >
            <option value="All">All Statuses</option>
            <option value="Pending">Pending</option>
            <option value="Successful">Successful</option>
            <option value="Failed">Failed</option>
          </select>

          {loading ? (
            <p>Loading deployments...</p>
          ) : filteredDeployments.length === 0 ? (
            <p>No matching deployments found.</p>
          ) : (
            filteredDeployments.map(deployment => (
              <div key={deployment._id}>
                <h3>{deployment.projectName}</h3>
                <p>Environment: {deployment.environment}</p>
                <p>Version: {deployment.version}</p>
                <p>Status:</p>

                <select
                  value={deployment.status}
                  onChange={event =>
                    handleStatusChange(deployment._id, event.target.value)
                  }
                >
                  <option value="Pending">Pending</option>
                  <option value="Successful">Successful</option>
                  <option value="Failed">Failed</option>
                </select>

                <button
                  type="button"
                  onClick={() => handleDelete(deployment._id)}
                >
                  Delete
                </button>
              </div>
            ))
          )}

          <button
            type="button"
            onClick={() => setShowForm(previous => !previous)}
          >
            + New Deployment
          </button>

          {showForm && (
            <form onSubmit={handleSubmit}>
              <h3>Create Deployment</h3>

              <p>Project Name</p>
              <input
                type="text"
                value={projectName}
                onChange={event => setProjectName(event.target.value)}
                placeholder="Enter project name"
                required
              />

              <p>Environment</p>
              <select
                value={environment}
                onChange={event => setEnvironment(event.target.value)}
              >
                <option value="Development">Development</option>
                <option value="Testing">Testing</option>
                <option value="Production">Production</option>
              </select>

              <p>Version</p>
              <input
                type="text"
                value={version}
                onChange={event => setVersion(event.target.value)}
                placeholder="Example: 1.0.0"
                required
              />

              <br />
              <br />

              <button type="submit">Create Deployment</button>
            </form>
          )}
        </section>

        <section className="deployment-section">
          <h2>Deployment History</h2>

          {deployments.length === 0 ? (
            <p>No deployment history available.</p>
          ) : (
            deployments.map(deployment => (
              <div key={deployment._id}>
                <h3>{deployment.projectName}</h3>
                <p>Version: {deployment.version}</p>
                <p>Environment: {deployment.environment}</p>
                <p>Status: {deployment.status}</p>
                <p>
                  Created: {deployment.createdAt
                    ? new Date(deployment.createdAt).toLocaleString()
                    : 'Date unavailable'}
                </p>
              </div>
            ))
          )}
        </section>
      </main>
    </div>
  )
}

export default App
