# Resume Analyze with AI 📄✨

An AI-powered interview preparation and resume analysis web application built with React, Node.js, Express, MongoDB, and Google Gemini API.

---

## 📁 Project Structure

```
.
├── backend/                # Express & Node.js API
│   ├── api/                # Vercel serverless function entry (index.js)
│   ├── config/             # MongoDB database connection
│   ├── controllers/        # Auth & Interview controllers
│   ├── middlewares/        # Auth & Multer upload middlewares
│   ├── models/             # Mongoose schemas (User, Blacklist, Interview)
│   ├── routes/             # Express routes (/auth, /interview)
│   ├── services/           # Gemini AI & PDF parsing services
│   ├── src/                # Express app configuration
│   └── vercel.json         # Vercel backend deployment config
├── frontend/               # React + Vite client
│   ├── features/           # Auth and Interview pages/components
│   ├── src/                # App entry & styles
│   └── vercel.json         # Vercel frontend SPA rewrite config
└── README.md
```

---

## 🚀 Quick Start (Local Setup)

### 1. Clone the repository
```bash
git clone https://github.com/Sbswag/resume_analize-_with_AI.git
cd resume_analize-_with_AI
```

### 2. Backend Setup
```bash
cd backend
npm install
```
Create a `.env` file in the `backend/` directory:
```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
API_KEY=your_gemini_api_key
PORT=3000
```
Run backend server:
```bash
npm run dev
```

### 3. Frontend Setup
```bash
cd ../frontend
npm install
npm run dev
```

---

## 🌐 Deployment on Vercel

### Deploy Backend:
- **Root Directory**: `backend`
- **Framework Preset**: `Other`
- **Environment Variables**:
  - `MONGO_URI`
  - `JWT_SECRET`
  - `API_KEY`
  - `NODE_ENV=production`

### Deploy Frontend:
- **Root Directory**: `frontend`
- **Framework Preset**: `Vite`
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Environment Variables**:
  - `VITE_API_URL`: `<URL of your deployed backend>`
