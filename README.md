# ApplySense Intelligence

ApplySense is a state-of-the-art career modeling and market fit engine designed to analyze a candidate's resume, calculate multi-dimensional skill vectors using AI, and mathematically compute their objective fit against real-time market centroids.

## Why I Built This

As a job seeker, I often felt uncertainty about:
- Which skills to prioritize
- Which markets were growing
- Whether my trajectory was improving

ApplySense models career direction using vector semantics and statistical normalization to reduce uncertainty through structured prediction.

## Features

- **Document Ingestion & Parsing**: Native PDF parsing to extract raw candidate text while stripping Personally Identifiable Information (PII).
- **Intelligent Structured Extraction**: Leverages Google's `gemini-2.5-flash` model to analyze unstructured resume text and dynamically extract technical skills, tools, and years of experience into a structured JSON schema.
- **High-Dimensional Vector Embeddings**: Utilizes `gemini-embedding-001` to translate the extracted career skills into a 768-dimensional conceptual vector representation.
- **Vector Database Storage**: Upserts the candidate's career DNA into an enterprise-grade Pinecone vector database for rapid similarity querying and persistence.
- **Market Fit Engine**: Mathematically computes the absolute cosine similarity between the candidate's vector and the industry standard centroid (e.g., "Software Engineer") to calculate a realistic 0-100% Market Fit Score.
- **Predictive Analytics**: Computes Offer Probability using a logistic transformation curve and tracks historical Career Momentum Indexes across multiple uploads.
- **Real-Time Data Streaming**: A scalable Node.js/BullMQ asynchronous worker pipeline that processes the AI heavy-lifting in the background and streams live progress updates and final metrics back to the frontend via Socket.io.
- **Progressive Intelligence Dashboard**: A beautiful, responsive Next.js frontend built with TailwindCSS, shadcn/ui, and Zustand that visualizes the candidate's data through Recharts Radar charts and dynamic metric cards.
- **Career Pivot Simulation**: Allows candidates to simulate mathematical vector distances against alternative career paths (like Product Management or Data Science) to identify required missing skill clusters.
- **DNA Export**: A dedicated portal to view and download the raw AI intelligence payload and 768-D embeddings as a `.json` file.

## Architecture

* **Frontend**: Next.js 14, React, Tailwind CSS, Zustand, Socket.io-client, Recharts, Lucide Icons.
* **Backend**: Node.js, Express, TypeScript, MongoDB (Mongoose), Redis, BullMQ, Socket.io.
* **AI & Infrastructure**: Google Gemini AI (GenAI SDK), Pinecone Vector DB.

## Getting Started

### Prerequisites

- Node.js (v18+)
- MongoDB (Local or Atlas)
- Redis (Local or Cloud)
- Google Gemini API Key
- Pinecone API Key

### Installation

1. Clone the repository and install dependencies for both frontend and backend:

```bash
cd backend
npm install
```

```bash
cd frontend
npm install
```

2. Set up environment variables. Create a `.env` file in the `backend` directory:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/applysense
REDIS_HOST=127.0.0.1
REDIS_PORT=6379
JWT_SECRET=your_jwt_secret_key_here
PINECONE_API_KEY=your_pinecone_api_key_here
GEMINI_API_KEY=your_gemini_api_key_here
```

3. Start the development servers:

**Backend (Terminal 1):**
```bash
cd backend
npm run dev
```

**Frontend (Terminal 2):**
```bash
cd frontend
npm run dev
```

4. Navigate to `http://localhost:3000` in your browser.

## Project Structure

* `/frontend`: The Next.js web application.
  * `/src/app`: Application routes (Dashboard, `/dna`, `/pivot`).
  * `/src/components`: UI components (MarketPulse, SkillRadar, etc).
  * `/src/store`: Zustand global state management.
  * `/src/hooks`: Custom React hooks (e.g., `useSocket`).
* `/backend`: The Express Node.js API server.
  * `/src/controllers`: Route controllers.
  * `/src/models`: Mongoose database schemas.
  * `/src/services`: Core business logic (AI integration, math, analytics).
  * `/src/workers`: BullMQ background job processors.
