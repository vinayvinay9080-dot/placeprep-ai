# Deployment Guide

## Recommended setup

- **Frontend:** Vercel or Netlify
- **Backend:** Render, Railway or another Node.js host
- **Database:** MongoDB Atlas
- **AI:** Google Gemini API key stored only on the backend

## Backend on Render

1. Create a new Web Service from the GitHub repository.
2. Root directory: `backend`
3. Build command: `npm install`
4. Start command: `npm start`
5. Add environment variables:
   - `CLIENT_URL=https://your-frontend-domain`
   - `JWT_SECRET=<long-random-secret>`
   - `MONGODB_URI=<mongodb-atlas-uri>`
   - `GEMINI_API_KEY=<your-key>`

## Frontend on Vercel

1. Import the GitHub repository.
2. Root directory: `frontend`
3. Build command: `npm run build`
4. Output directory: `dist`
5. Add environment variable:
   - `VITE_API_URL=https://your-backend-domain/api`

After deployment, update backend `CLIENT_URL` to the exact frontend domain and redeploy the backend.
