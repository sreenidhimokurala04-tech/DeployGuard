# DeployGuard – Smart Deployment Monitoring System

DeployGuard is a MERN stack-based deployment monitoring application designed to monitor deployment records, track deployment statuses, and evaluate deployment readiness through an interactive dashboard.

## Features

- Interactive deployment dashboard
- Create and manage deployment records
- Track Development, Testing, and Production environments
- Monitor Pending, Successful, and Failed deployments
- Deployment readiness score out of 100
- Readiness checklist with browser persistence
- Search deployments by project name
- Filter deployments by environment and status
- Deployment analytics and success rate
- Deployment history with timestamps
- REST API integration with MongoDB Atlas
- Automated UI testing using Playwright

## Technology Stack

**Frontend**
- React.js
- Vite
- CSS

**Backend**
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose

**Testing and Tools**
- Playwright
- Postman
- Visual Studio Code
- Git and GitHub

## Project Structure

```text
DeployGuard/
├── client/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── tests/
│   │   └── dashboard.spec.js
│   ├── playwright.config.js
│   └── package.json
│
├── server/
│   ├── config/
│   │   └── db.js
│   ├── models/
│   │   └── Deployment.js
│   ├── routes/
│   │   └── deploymentRoutes.js
│   ├── .env
│   ├── .gitignore
│   ├── package.json
│   └── server.js
│
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/sreenidhimokurala04-tech/DeployGuard.git
cd DeployGuard
```

### 2. Backend setup

```bash
cd server
npm install
```

Create a `.env` file inside the server folder:

```env
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string
```

Start the backend:

```bash
node server.js
```

Backend runs at:

`http://localhost:5000`

### 3. Frontend setup

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Frontend runs at:

`http://localhost:5173`

## API Endpoints

Base URL: `http://localhost:5000/api/deployments`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Retrieve deployments |
| POST | `/` | Create deployment |
| PUT | `/:id/status` | Update deployment status |
| DELETE | `/:id` | Delete deployment |

## Automated Testing with Playwright

Playwright is used to automate dashboard testing.

Install dependencies:

```bash
cd client
npm install
npx playwright install chromium
```

Run tests:

```bash
npx playwright test
```

Open the HTML test report:

```bash
npx playwright show-report
```

### Current Test Results

- Total automated tests: 8
- Passed: 8
- Failed: 0

## Database

DeployGuard uses MongoDB Atlas to store deployment records.

Each deployment includes:
- Project name
- Environment
- Version
- Deployment status
- Created and updated timestamps

## Deployment Simulation

DeployGuard currently functions as a deployment monitoring and tracking system. It manages deployment records and readiness checks; it does not execute real application deployments.

## Future Enhancements

- Real deployment pipeline integration
- User authentication and role-based access
- Advanced monitoring and notifications
- Deployment logs and error tracking
- CI/CD integration

## Author

**Sreenidhi Mokurala**

GitHub: [sreenidhimokurala04-tech](https://github.com/sreenidhimokurala04-tech)

## Repository

[DeployGuard – GitHub](https://github.com/sreenidhimokurala04-tech/DeployGuard)