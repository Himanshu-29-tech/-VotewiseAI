# VoteWise AI

VoteWise AI is a modern, full-stack web application designed for Election Process Education. It aims to empower voters by providing interactive tools, a step-by-step election timeline, eligibility checking, and a safe mock voting simulation.

## Features

*   **AI Chat Assistant:** Get instant answers about voter registration, EVMs, the polling process, and more.
*   **Step-by-Step Election Timeline:** Visual journey of the election process from registration to government formation.
*   **Eligibility Checker:** Quickly find out if you meet the requirements to vote in India.
*   **Mock Voting Simulation:** A safe, interactive way to experience how an Electronic Voting Machine (EVM) works.
*   **FAQ Section:** Common questions and answers about the electoral process.
*   **Multilingual Support:** Seamlessly switch between English and Hindi.
*   **Modern Design:** Fully responsive, dark mode support, and smooth animations using Tailwind CSS and Framer Motion.

## Tech Stack

*   **Frontend:** React (Vite), Tailwind CSS v4, Framer Motion, React Router DOM, i18next
*   **Backend:** Node.js, Express.js
*   **Database:** MongoDB, Mongoose

## Project Structure

```text
votewise-ai/
├── backend/
│   ├── controllers/      # Route controllers (chat, faq, vote)
│   ├── models/           # Mongoose schemas
│   ├── routes/           # Express API routes
│   ├── server.js         # Backend entry point
│   └── package.json
└── frontend/
    ├── src/
    │   ├── components/   # Reusable UI components
    │   ├── locales/      # Translation files (en.json, hi.json)
    │   ├── pages/        # Main application pages
    │   ├── App.jsx       # Routing and Theme setup
    │   ├── main.jsx      # Frontend entry point
    │   └── index.css     # Tailwind imports and global styles
    ├── index.html
    ├── vite.config.js
    └── package.json
```

## Getting Started

### Prerequisites

*   Node.js (v18 or higher recommended)
*   MongoDB (running locally on port `27017` or a cloud URI)

### 1. Backend Setup

Open a terminal and navigate to the backend directory:

```bash
cd backend
npm install
```

Create a `.env` file in the `backend/` directory (optional if using default local MongoDB):
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/votewise
```

Start the backend server:
```bash
npm run dev
```

### 2. Frontend Setup

Open a new terminal and navigate to the frontend directory:

```bash
cd frontend
npm install
```

Start the frontend development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`.

## Deployment

### Backend
The backend can be deployed to services like Render, Heroku, or Railway. Ensure you set the `MONGODB_URI` environment variable to your production database (e.g., MongoDB Atlas).

### Frontend
Build the frontend for production:
```bash
cd frontend
npm run build
```
The `dist/` directory can be deployed to Vercel, Netlify, or any static hosting service. Ensure you update the API base URL in the frontend code to point to your deployed backend.
