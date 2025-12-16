# Agent Platform Backend

A robust NestJS backend for the Agent Platform application with MongoDB integration.

## Features

- **RESTful API** for agent management
- **MongoDB** integration with Mongoose
- **Data validation** with class-validator
- **CORS** enabled for frontend integration
- **Modular architecture** with separate modules for different features
- **Error handling** and logging
- **Pagination** and search functionality
- **Statistics** endpoints

## Quick Start

### Prerequisites

- Node.js (v18 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### Installation

1. Navigate to the backend directory:
\`\`\`bash
cd backend
\`\`\`

2. Install dependencies:
\`\`\`bash
npm install
\`\`\`

3. Set up environment variables:
\`\`\`bash
cp .env.example .env
\`\`\`

Edit `.env` file with your MongoDB connection string:
\`\`\`env
MONGO_URI=mongodb://localhost:27017/agent-platform
PORT=5000
\`\`\`

4. Start the development server:
\`\`\`bash
npm run start:dev
\`\`\`

The server will start on `http://localhost:5000`

## API Endpoints

### Agents (Direct Creation - Account Page)

- `POST /api/agents` - Create a new agent directly
- `GET /api/agents` - Get all agents (with pagination and search)
- `GET /api/agents/:id` - Get agent by ID
- `PATCH /api/agents/:id` - Update agent
- `PATCH /api/agents/:id/toggle-status` - Toggle agent active/inactive status
- `DELETE /api/agents/:id` - Delete agent
- `GET /api/agents/stats` - Get agent statistics

### Agent Requests (Services Page)

- `POST /api/agent-requests` - Submit agent request (services page)
- `GET /api/agent-requests` - Get all agent requests
- `GET /api/agent-requests/:id` - Get agent request by ID
- `GET /api/agent-requests/request/:requestId` - Get by request ID
- `PATCH /api/agent-requests/:id` - Update agent request
- `DELETE /api/agent-requests/:id` - Delete agent request
- `GET /api/agent-requests/stats` - Get agent request statistics

### Engineer Setup

- `POST /api/engineer` - Submit engineer request
- `GET /api/engineer` - Get all engineer requests
- `GET /api/engineer/:id` - Get engineer request by ID
- `GET /api/engineer/tracking/:trackingId` - Get by tracking ID
- `PATCH /api/engineer/:id` - Update engineer request
- `DELETE /api/engineer/:id` - Delete engineer request
- `GET /api/engineer/stats` - Get engineer statistics

### Agent Updates

- `POST /api/updates` - Submit agent update request
- `GET /api/updates` - Get all update requests
- `GET /api/updates/:id` - Get update request by ID
- `GET /api/updates/request/:requestId` - Get by request ID
- `PATCH /api/updates/:id` - Update request
- `DELETE /api/updates/:id` - Delete update request
- `GET /api/updates/stats` - Get update statistics

### Discussions

- `POST /api/discussions` - Create discussion
- `GET /api/discussions` - Get all discussions
- `GET /api/discussions/:id` - Get discussion by ID
- `POST /api/discussions/:id/messages` - Add message to discussion
- `PATCH /api/discussions/:id` - Update discussion
- `DELETE /api/discussions/:id` - Delete discussion
- `GET /api/discussions/stats` - Get discussion statistics

### Support

- `POST /api/support` - Create support ticket (with email notification)
- `GET /api/support` - Get all support tickets
- `GET /api/support/:id` - Get support ticket by ID
- `PATCH /api/support/:id` - Update support ticket
- `DELETE /api/support/:id` - Delete support ticket
- `GET /api/support/stats` - Get support statistics

## Frontend Integration Examples

### Account Page - Create Agent (Direct)
\`\`\`javascript
const response = await fetch('http://localhost:5000/api/agents', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    name: 'Customer Support Bot',
    purpose: 'Handle customer inquiries',
    functions: ['Chat Interface', 'Email Processing'],
    description: 'An AI agent that helps with customer support...'
  })
});
\`\`\`

### Services Page - Request Agent
\`\`\`javascript
const response = await fetch('http://localhost:5000/api/agent-requests', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    name: 'Marketing Assistant',
    purpose: 'Help with marketing campaigns',
    requirements: 'Need integration with social media APIs...',
    complexity: 'intermediate'
  })
});
\`\`\`

### Account Page - My Agents (Fetch with Search)
\`\`\`javascript
const response = await fetch('http://localhost:5000/api/agents?search=support&status=active&page=1&limit=10');
\`\`\`

### Account Page - Toggle Agent Status
\`\`\`javascript
const response = await fetch(`http://localhost:5000/api/agents/${agentId}/toggle-status`, {
  method: 'PATCH'
});
\`\`\`

## Database Schema

### Agent Schema
\`\`\`typescript
{
  name: string;           // Required, unique
  purpose: string;        // Required
  functions: string[];    // Array of function names
  description: string;    // Required, detailed description
  status: 'active' | 'inactive' | 'pending';
  createdAt: Date;
  lastUpdated: Date;
}
\`\`\`

### Support Ticket Schema
\`\`\`typescript
{
  name: string;           // User's name
  email: string;          // User's email
  subject: string;        // Ticket subject
  message: string;        // Detailed message
  priority: 'low' | 'medium' | 'high';
  status: 'open' | 'in-progress' | 'resolved' | 'closed';
  createdAt: Date;
  lastUpdated: Date;
}
\`\`\`

## Development

### Available Scripts

- `npm run start` - Start production server
- `npm run start:dev` - Start development server with hot reload
- `npm run start:debug` - Start server in debug mode
- `npm run build` - Build for production
- `npm run test` - Run tests
- `npm run lint` - Run ESLint

### Project Structure

\`\`\`
backend/
├── src/
│   ├── agents/          # Agent module
│   │   ├── agents.controller.ts
│   │   ├── agents.service.ts
│   │   ├── agents.dto.ts
│   │   ├── agents.schema.ts
│   │   └── agents.module.ts
│   ├── support/         # Support module
│   │   ├── support.controller.ts
│   │   ├── support.service.ts
│   │   ├── support.dto.ts
│   │   ├── support.schema.ts
│   │   └── support.module.ts
│   ├── app.module.ts    # Main application module
│   └── main.ts          # Application entry point
├── .env                 # Environment variables
├── package.json
└── tsconfig.json
\`\`\`

## Deployment

### Environment Variables for Production

\`\`\`env
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/agent-platform
PORT=5000
NODE_ENV=production
FRONTEND_URL=https://your-frontend-domain.com
\`\`\`

### Deploy to Railway/Render/DigitalOcean

1. Build the application:
\`\`\`bash
npm run build
\`\`\`

2. Start production server:
\`\`\`bash
npm run start:prod
\`\`\`

The backend is designed to be deployed independently and will automatically:
- Connect to MongoDB
- Create collections as needed
- Handle CORS for your frontend domain
- Provide comprehensive logging

## Support

For issues or questions, please check the logs or create a support ticket through the application.
