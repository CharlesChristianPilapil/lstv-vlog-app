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

#backend/ .env
PORT=<your_port>
NODE_ENV=development
ACCESS_TOKEN_SECRET=<access_token_secret_key>
REFRESH_TOKEN_SECRET=<refresh_token_secret_key>

cd frontend
npm install
npm run dev

# frontend/ .env
VITE_UPLOAD_PRESET=<your_cloudinary_preset>
VITE_CLOUD_NAME=<your_cloudinary_username>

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

# Uncomment if error exist on installation
# tsconfig.app.json
{
    // "ignoreDeprecations": "6.0",
    // "baseUrl": ".",
}
```
