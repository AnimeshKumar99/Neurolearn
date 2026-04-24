# NeuroLearn - AI Powered Smart Learning Platform

A full-stack, AI-driven personalized learning platform built with React, Node.js, and MongoDB.

## Features
- **User Authentication:** JWT-based role authentication (Student/Admin).
- **Personalized Learning:** Progress tracking and heatmaps.
- **AI Notes Generator:** Generate summaries from text or PDFs.
- **Quiz Generator:** Auto-generated MCQs based on topics.
- **AI Chatbot:** RAG-based doubt solving using embeddings.
- **Gamification:** XP, streaks, and badges.

## Project Structure
- `/frontend` - React.js (Vite) + Tailwind CSS + Recharts
- `/backend` - Node.js + Express + Mongoose
- `/ai-module` - Python FastAPI for RAG and AI generations (or Node.js integration)
- `/database` - Seed scripts and schemas

## Getting Started

### 1. Database Setup
1. Create a MongoDB database (local or Atlas).
2. Get a Pinecone API key for the Vector DB (for RAG).

### 2. Backend Setup
```bash
cd backend
npm install
npm run dev
```
Make sure to add a `.env` file in the `backend` folder:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/neurolearn
JWT_SECRET=your_jwt_secret
OPENAI_API_KEY=your_openai_api_key
PINECONE_API_KEY=your_pinecone_api_key
```

### 3. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

## Deployment
- **Frontend:** Vercel / Netlify
- **Backend:** Render / Railway
- **Database:** MongoDB Atlas
