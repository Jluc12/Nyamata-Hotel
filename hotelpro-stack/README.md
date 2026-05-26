# HotelPro Rwanda — Full Stack (MongoDB + Express + React + Vite + Tailwind)

Two folders, two processes.

## 1. Backend (`backend-project/`)
```bash
cd backend-project
npm install
# make sure mongod is running locally on 27017
npm run dev      # http://localhost:5000
```
DB name: **HotelPro** — `mongodb://127.0.0.1:27017/HotelPro`
Override in `backend-project/.env` if needed.

## 2. Frontend (`frontend-project/`)
```bash
cd frontend-project
npm install
npm run dev      # http://localhost:5173
```
The frontend talks to the backend via `VITE_API_URL` (default `http://localhost:5000/api`).

## First run
1. Open http://localhost:5173
2. Click **Start free** → register (full name, email, phone, branch, position, password)
3. You're logged in and dropped on the dashboard.

Each user's data is fully isolated by `userId` server-side.

## Modules
Dashboard · Room Booking · Restaurant · Conference · Inventory · Payroll · Profile
