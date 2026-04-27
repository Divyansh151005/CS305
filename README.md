# SPB Library Management System

## Description
This is a simple full-stack library management project made as a final-year CSE style project.
It supports user and book management, issue/return flow, and fine calculation.

## Tech Stack
- Backend: Node.js, Express.js
- Database: PostgreSQL
- Frontend: React (Vite)
- Testing: Jest (backend)

## Features
- Add user and view users
- Add book and view books
- Search books by title
- Issue book to user
- Return book and calculate fine
- Fine rule: Rs 2/day after 7 days

## How To Run

### 1) Backend
```bash
cd backend
npm install
cp .env.example .env
```

Update `.env` with your PostgreSQL connection string:
`DATABASE_URL=postgresql://username:password@localhost:5432/spb_library`

Initialize DB tables:
```bash
npm run init-db
```

Start backend server:
```bash
npm start
```

Backend runs on: `http://localhost:3000`

### 2) Frontend
```bash
cd frontend
npm install
npm run dev
```

Frontend runs on: `http://localhost:5173`

Note: Frontend is configured with Vite proxy `/api` -> `http://localhost:3000`.

### 3) Run Tests
```bash
cd backend
npm test
```

## API Endpoints

### Users
- `POST /users` -> create user
- `GET /users` -> list all users

### Books
- `POST /books` -> create book
- `GET /books` -> list all books
- `GET /books/search?q=keyword` -> search by title

### Issues
- `POST /issues/issue` -> issue a book
- `POST /issues/return` -> return a book and get fine

## Screenshots
- [ ] Home / Users page screenshot
- [ ] Books page screenshot
- [ ] Issue/Return page screenshot

## Author Notes
This project is intentionally kept simple and readable.
Main focus is on working APIs, DB integration, and basic frontend flow.
