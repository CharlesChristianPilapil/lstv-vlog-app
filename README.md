# My Project

This project contains both **backend** and **frontend** folders.

## Structure

-   `backend/` – Node.js / Express API
-   `frontend/` – React app built with Vite

## Getting Started

```bash
cd backend
npm install
npm run dev   # or node index.js / nodemon

cd frontend
npm install
npm run dev

cd frontend
npm run build   # builds frontend into dist/
npm run preview # preview production build locally

# Allow requests only from the frontend's local development URLs (CORS)
# Make sure the origin matches the port your frontend is running on
app.use(cors({
    origin: [
        'http://localhost:5173',
        'http://localhost:5174',
        'http://localhost:5175',
        'http://localhost:4173',
    ],
    credentials: true,
}));
```
