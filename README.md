# LoopBack — Smart Product Returns & Exchange Management System

LoopBack is a MERN-stack post-purchase product returns and exchange management system.

## Tech Stack
- **Frontend**: React (Vite), `react-router-dom`, `axios`, plain CSS
- **Backend**: Node.js, Express, MongoDB (Mongoose), JWT (`jsonwebtoken`), `bcryptjs`

## Prerequisites
- Node.js 18+
- MongoDB running locally (or a MongoDB Atlas URI)

## Setup & Run

### 1. Server
```bash
cd server
cp .env.example .env
# Edit .env if needed (MONGO_URI, JWT_SECRET)
npm install
npm run seed
npm run dev
```

### 2. Client
```bash
cd client
npm install
npm run dev
```

Open `http://localhost:5173`.

## Demo Accounts
- **Admin** (seeded): `admin@loopback.com` / `Admin@123`
- **Customer**: Register a new account on `/register` — 3 sample orders (recent, near-deadline, expired) are created automatically.

## API Endpoints
- `GET /api/health` — Server & DB health
- `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`
- `GET /api/products`, `GET /api/products/:id`
- `GET /api/orders`, `GET /api/orders/:id`
- `POST /api/returns`, `GET /api/returns`, `GET /api/returns/:id`
- `GET /api/admin/returns?status=`, `PATCH /api/admin/returns/:id/status`, `GET /api/admin/stats`

## Documentation

See [LoopBack Project Documentation](docs/LoopBack_Project_Documentation.pdf) for the architecture, workflows, API reference, local setup, tests, and Render deployment checklist.
