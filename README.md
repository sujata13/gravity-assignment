# Book Club MERN Stack App

A full-featured Book Club web application built with the MERN stack (MongoDB, Express, React, Node.js) featuring JWT authentication, book catalog, reading lists, reviews/ratings, real-time updates, and Dockerized deployment.

---

## Features
- **User Authentication:** Signup/Login with JWT, secure password hashing
- **Book Catalog:** Browse/search books, pagination
- **Reading List:** Personalized reading list management
- **Reviews & Ratings:** Add/view reviews for books
- **Real-Time Feed:** See all new reviews/ratings instantly (Socket.IO)
- **Responsive UI:** Tailwind CSS, mobile-first
- **State Management:** React Context API
- **Testing:** Jest & React Testing Library (frontend), Jest & Supertest (backend)
- **Dockerized:** Full stack runs with Docker Compose
- **Code Quality:** ESLint & Prettier

---

## Getting Started

### Prerequisites
- [Node.js 18+](https://nodejs.org/)
- [Docker](https://www.docker.com/) (optional, for containerized setup)

### Local Development

#### 1. Clone the repo
```sh
git clone <repo-url>
cd Gravity Assignment
```

#### 2. Setup Environment Variables
- Copy `.env.example` to `.env` in both `backend/` and (if needed) `frontend/`.
- Set `MONGO_URI`, `JWT_SECRET`, and `PORT` in `backend/.env`.

#### 3. Install dependencies
```sh
cd backend && npm install
cd ../frontend && npm install
```

#### 4. Run Backend
```sh
cd backend
npm run dev
```

#### 5. Run Frontend
```sh
cd frontend
npm run dev
```

- The frontend will be at [http://localhost:5173](http://localhost:5173)
- The backend API will be at [http://localhost:5000/api](http://localhost:5000/api)

### Using Docker Compose (Recommended)
```sh
docker-compose up --build
```
- Frontend: [http://localhost:3000](http://localhost:3000)
- Backend: [http://localhost:5000](http://localhost:5000)
- MongoDB: [mongodb://localhost:27017](mongodb://localhost:27017)

---

## Project Structure

```
Gravity Assignment/
├── backend/           # Express, Mongoose, API, Socket.IO
├── frontend/          # React, Tailwind, Context API
├── docker-compose.yml # Orchestration
└── README.md          # This file
```

---

## Architecture Notes
- **Backend:**
  - Express REST API, JWT auth, Mongoose models for User, Book, Review
  - Socket.IO for real-time review feed
  - Modular: controllers, routes, middleware, models
- **Frontend:**
  - React + Vite, Context API for state
  - Tailwind CSS for styling
  - Responsive, mobile-first design
  - API requests use fetch; JWT stored in context/localStorage
- **Testing:**
  - Backend: Jest + Supertest (see `backend/tests/`)
  - Frontend: Jest + React Testing Library (see `frontend/src/components/__tests__/`)
- **DevOps:**
  - Dockerfiles for backend/frontend, orchestrated with docker-compose

---

## Running Tests

### Backend
```sh
cd backend
npm test
```

### Frontend
```sh
cd frontend
npm test
```

---

## Screenshots
_Add screenshots or GIFs of signup, catalog, reading list, review posting, and feed here._

---

## License
MIT
