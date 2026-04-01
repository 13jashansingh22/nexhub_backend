# PlayVerse Backend

Express + MongoDB API for authentication, user profile, scoreboards, and progress tracking.

## Setup

1. Install dependencies:
   - `npm install`
2. Copy env template:
   - `cp .env.example .env`
3. Fill required environment variables:
   - `MONGO_URI`
   - `JWT_SECRET`
   - `CORS_ORIGIN`

## Local Development

- Start in dev mode: `npm run dev`
- Start in production mode: `npm start`

Default local port is `5000`.

## API Endpoints

- `GET /` basic API info
- `GET /health` health check
- `POST /auth/register`
- `POST /auth/login`
- `GET /user/profile` (Bearer token required)
- `POST /score/save` (Bearer token required)
- `GET /score/leaderboard`
- `POST /progress/save` (Bearer token required)

## Deploy (Vercel)

1. Import `playverse/backend` as a project in Vercel.
2. Add environment variables from `.env.example`.
3. Deploy.

`vercel.json` already routes all requests to `index.js`.