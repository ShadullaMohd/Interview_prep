# Interview Prep App

A full-stack PERN (PostgreSQL, Express, React, Node.js) application for practicing interview questions. Users can select a role (Frontend, Backend, or React Developer) and practice answering interview questions with feedback.

## Tech Stack

- **Frontend**: React 18, Vite, Tailwind CSS, React Router, Axios
- **Backend**: Node.js, Express.js
- **Database**: PostgreSQL
- **Architecture**: RESTful API with clean architecture (Controller → Service → Model)

## Project Structure

```
interview-prep-app/
├── frontend/          # React frontend application
├── backend/           # Express backend API
├── database/          # Database schema and migrations
└── README.md          # This file
```

## Prerequisites

Before you begin, ensure you have the following installed:

- Node.js (v18 or higher)
- npm or yarn
- PostgreSQL (v12 or higher)
- Git

## Setup Instructions

### 1. Clone the Repository

```bash
git clone <repository-url>
cd interview-prep-app
```

### 2. Database Setup

1. **Create PostgreSQL Database**:

```bash
# Login to PostgreSQL
psql -U postgres

# Create database
CREATE DATABASE interview_prep;

# Exit psql
\q
```

2. **Run Schema**:

```bash
# Run the schema file
psql -U postgres -d interview_prep -f database/schema.sql
```

This will create the necessary tables and insert sample questions.

### 3. Backend Setup

1. **Navigate to backend directory**:

```bash
cd backend
```

2. **Install dependencies**:

```bash
npm install
```

3. **Configure environment variables**:

Create a `.env` file in the `backend` directory:

```bash
cp .env.example .env
```

Edit `.env` with your database credentials:

```env
DB_USER=postgres
DB_HOST=localhost
DB_NAME=interview_prep
DB_PASSWORD=your_password
DB_PORT=5432

PORT=5000
NODE_ENV=development
```

4. **Start the backend server**:

```bash
npm run dev
```

The backend server will run on `http://localhost:5000`

### 4. Frontend Setup

1. **Open a new terminal and navigate to frontend directory**:

```bash
cd frontend
```

2. **Install dependencies**:

```bash
npm install
```

3. **Start the development server**:

```bash
npm run dev
```

The frontend will run on `http://localhost:3000`

## API Endpoints

### GET `/api/interview/questions?role={role}`
Get interview questions for a specific role.

**Query Parameters:**
- `role` (required): `frontend`, `backend`, or `react`

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "role": "frontend",
      "question": "Explain the difference between let, const, and var...",
      "created_at": "2024-01-01T00:00:00.000Z"
    }
  ]
}
```

### POST `/api/interview/answer`
Submit an answer for an interview question.

**Request Body:**
```json
{
  "interviewId": 1,
  "userAnswer": "let and const are block-scoped..."
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "interview_id": 1,
    "user_answer": "let and const are block-scoped...",
    "feedback": null,
    "score": null,
    "created_at": "2024-01-01T00:00:00.000Z"
  }
}
```

### POST `/api/interview/feedback`
Submit feedback for an answer.

**Request Body:**
```json
{
  "answerId": 1,
  "feedback": "Great explanation! You covered all the key points...",
  "score": 85
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "interview_id": 1,
    "user_answer": "let and const are block-scoped...",
    "feedback": "Great explanation!...",
    "score": 85,
    "created_at": "2024-01-01T00:00:00.000Z"
  }
}
```

## Database Schema

### `interviews` Table
- `id` (SERIAL PRIMARY KEY)
- `role` (VARCHAR) - Role type (frontend, backend, react)
- `question` (TEXT) - Interview question
- `created_at` (TIMESTAMP) - Creation timestamp

### `answers` Table
- `id` (SERIAL PRIMARY KEY)
- `interview_id` (INTEGER) - Foreign key to interviews
- `user_answer` (TEXT) - User's answer
- `feedback` (TEXT) - Feedback on the answer
- `score` (INTEGER) - Score from 0-100
- `created_at` (TIMESTAMP) - Creation timestamp

## Features

- ✅ Role-based question selection (Frontend, Backend, React)
- ✅ Interactive interview interface
- ✅ Answer submission
- ✅ Feedback and scoring system
- ✅ Responsive design with Tailwind CSS
- ✅ Clean architecture with separation of concerns
- ✅ Error handling and loading states
- ✅ RESTful API design

## Development

### Backend Development

```bash
cd backend
npm run dev  # Starts server with auto-reload
```

### Frontend Development

```bash
cd frontend
npm run dev  # Starts Vite dev server
```

### Building for Production

**Frontend:**
```bash
cd frontend
npm run build
```

**Backend:**
```bash
cd backend
npm start
```

## Troubleshooting

### Database Connection Issues

1. Ensure PostgreSQL is running
2. Verify database credentials in `.env`
3. Check if database `interview_prep` exists
4. Verify tables were created correctly

### Port Already in Use

- Backend: Change `PORT` in `backend/.env`
- Frontend: Update `vite.config.js` server port

### CORS Issues

The backend is configured to allow CORS from `http://localhost:3000`. If using a different port, update `backend/src/app.js`.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

ISC

## Author

Created as a full-stack project demonstration.
