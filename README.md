<div align="center">

<img src="./assets/banner.svg" alt="PlacePrep AI by Vinay" width="100%" />

# 🎓 PlacePrep AI

### Your AI-powered companion for placement success.

**👑 Built by Vinay 👑**  
B.Tech CSE • CMR University, Bangalore

[![React](https://img.shields.io/badge/React-Vite-61dafb?style=for-the-badge&logo=react&logoColor=111827)](https://react.dev)
[![Node.js](https://img.shields.io/badge/Node.js-Express-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org)
[![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-47a248?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com)
[![Gemini](https://img.shields.io/badge/AI-Gemini%20Ready-8e75b2?style=for-the-badge&logo=googlegemini&logoColor=white)](https://ai.google.dev)

</div>

---

## 🌟 Overview

PlacePrep AI is a full-stack placement preparation platform for engineering students and fresh graduates. It combines AI mock interviews, aptitude practice, technical preparation, coding practice, resume analysis, company guidance, a personalised study planner and real progress analytics in one premium SaaS-style dashboard.

## ❓ Problem Statement

Students often prepare from scattered videos, PDFs and websites. They do not know what to study daily, how their interview answers sound, whether their resume is strong, or whether they are actually improving.

## 🎯 Objectives

- Give students one complete placement-preparation platform.
- Provide AI feedback instead of only static questions.
- Track real activity and show honest progress analytics.
- Help first-year students build strong foundations early.
- Create a portfolio project that demonstrates full-stack and AI skills.

## ✨ Features

| Module | What it does |
|---|---|
| 🔐 Authentication | Register, login, logout, bcrypt password hashing and JWT-protected routes |
| 🎤 AI Mock Interview | HR, Technical, Coding and Communication interviews with score, strengths, weaknesses and feedback |
| ⏱️ Aptitude | Quantitative, logical, verbal and data-interpretation MCQs with timer, explanations and accuracy |
| 🧠 Technical Prep | Python, Java, C, C++, DSA, DBMS, SQL, OS, CN, OOP and Software Engineering |
| 💻 Coding Practice | Problems with sample I/O, hints, solutions, explanations and completion tracking |
| 📄 Resume Analyzer | PDF upload/text extraction, skills, missing skills, strengths, suggestions and ATS-style estimate |
| 🗓️ AI Study Planner | Personalised 7-day schedule, weekly goals and trackable tasks |
| 🏢 Company Prep | TCS, Infosys, Wipro, Accenture, Cognizant, Capgemini, Amazon, Google and Microsoft |
| 📊 Dashboard | Real preparation hours, interview score, aptitude accuracy, coding progress and weekly chart |
| 👤 Profile | Branch, graduation year, skills, placement goal and preparation history |

> **Honesty note:** Resume compatibility is an approximate assessment, not a guaranteed ATS score. Company information is general guidance; recruitment patterns can change.

## 🛠️ Technology Stack

- **Frontend:** React, Vite, Tailwind CSS, React Router, Lucide React, Recharts
- **Backend:** Node.js, Express.js, REST APIs
- **Database:** MongoDB with Mongoose models
- **Authentication:** JWT + bcrypt
- **AI:** Google Gemini API through backend environment variables
- **File upload:** Multer + PDF text extraction
- **Fallback mode:** Clearly labelled question-bank/heuristic results when no AI key or MongoDB URI is configured, so the project still runs locally for learning and demos.

## 🏗️ Architecture

```text
React + Vite Frontend
        │  REST API + JWT
        ▼
Express Backend ─────► Gemini AI API (optional)
        │
        ├── Auth / Interview / Aptitude / Coding
        ├── Resume / Planner / Companies / Analytics
        ▼
MongoDB + Mongoose (in-memory dev fallback if not configured)
```

## 📁 Folder Structure

```text
placeprep-ai/
├── frontend/
│   └── src/
│       ├── components/  context/  layouts/  hooks/
│       ├── pages/       services/ assets/
├── backend/
│   └── src/
│       ├── config/  models/  middleware/
│       ├── routes/  services/ data/  utils/
├── docs/
│   ├── API.md
│   └── DEPLOYMENT.md
├── assets/banner.svg
├── .env.example
└── README.md
```

## 🚀 Installation

### 1. Clone and install

```bash
git clone https://github.com/vinayvinay9080-dot/placeprep-ai.git
cd placeprep-ai
npm run install:all
```

### 2. Configure environment

Copy the examples:

```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

Backend `.env`:

```env
PORT=5000
CLIENT_URL=http://localhost:5173
JWT_SECRET=replace-with-a-long-random-secret
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/placeprep
GEMINI_API_KEY=your-gemini-api-key
```

Frontend `.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

Never commit real `.env` files or API keys.

### 3. Run backend

```bash
npm run dev:backend
```

Backend: `http://localhost:5000`

### 4. Run frontend

Open another terminal:

```bash
npm run dev:frontend
```

Frontend: `http://localhost:5173`

### Demo account

When the backend starts, a local demo account is available:

```text
Email: demo@placeprep.ai
Password: demo1234
```

## 🗄️ Database

MongoDB collections/models are included for:

- Users
- MockInterviews
- InterviewAnswers
- AptitudeAttempts
- ResumeAnalyses
- StudyPlans
- CodingProgress
- UserActivities

If `MONGODB_URI` is empty, the backend uses an in-memory development store. This is useful for first run and testing, but data resets when the server restarts. Add MongoDB Atlas for persistent production data.

## 🤖 AI Configuration

Add `GEMINI_API_KEY` only in `backend/.env`. The frontend never receives the key.

AI is used for:

- Interview question generation
- Interview answer evaluation
- Resume analysis
- Personalised study plans
- Technical follow-up questions

If the key is missing or the AI request fails, the app returns clearly labelled fallback results instead of pretending they came from AI.

## 🧪 Testing

```bash
npm test
npm run build
```

The backend test covers registration, interview evaluation, aptitude scoring, resume analysis, study-plan generation and dashboard statistics.

## 📸 Screenshots

Add screenshots here after deployment:

- Landing page
- Student dashboard
- AI mock interview
- Resume analyzer
- Study planner

## 🔮 Future Enhancements

- Voice-based mock interviews
- Secure sandboxed code execution
- Company-wise previous-year question bank with sources
- Leaderboards and peer practice rooms
- Email reminders and streaks
- Admin panel for adding questions
- Mobile app version

## 👑 Author

**Vinay** — B.Tech CSE student at CMR University, Bangalore.  
GitHub: [@vinayvinay9080-dot](https://github.com/vinayvinay9080-dot)  
Instagram: [@itzzvinay24](https://www.instagram.com/itzzvinay24/)

## 📄 License

MIT License. Built for learning and student placement preparation.
