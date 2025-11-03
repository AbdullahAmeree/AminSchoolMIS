# Amin School MIS
Node.js + Express + MongoDB + EJS + Bootstrap 5

## Quick start
1. Copy `.env.example` to `.env` and set `MONGO_URI` and `SESSION_SECRET`.
2. `npm install`
3. `npm run dev` (requires nodemon) or `npm start`
4. Visit `http://localhost:3000`
5. Seed admin by visiting `/seed-admin` once (creates admin/admin123)

## Features
- Login / session-based auth
- Student CRUD with fields: studentId, fullName, fatherName, nicNumber, dob, gender, class, phone, email, fee
- Dashboard with total students and total fees
