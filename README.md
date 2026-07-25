<h1 align="center">
  <br>
  📈 KeepTrak
  <br>
</h1>

<h4 align="center">Offline-First Finance Tracker for Solo Founders — Invoices, Expenses & Contracts That Stay on Your Machine</h4>

<p align="center">
  <a href="https://github.com/yethikrishna/keeptrak/actions">
    <img src="https://img.shields.io/badge/CI%2FCD-Passing-brightgreen" alt="CI/CD">
  </a>
  <a href="https://www.typescriptlang.org/">
    <img src="https://img.shields.io/badge/TypeScript-5.0-blue.svg?logo=typescript" alt="TypeScript">
  </a>
  <a href="https://react.dev/">
    <img src="https://img.shields.io/badge/React-18-61DAFB.svg?logo=react" alt="React">
  </a>
  <a href="https://expressjs.com/">
    <img src="https://img.shields.io/badge/Express-4.x-000000.svg?logo=express" alt="Express">
  </a>
  <a href="https://www.prisma.io/">
    <img src="https://img.shields.io/badge/Prisma-ORM-2D3748.svg?logo=prisma" alt="Prisma">
  </a>
  <a href="https://www.sqlite.org/">
    <img src="https://img.shields.io/badge/SQLite-Local-003B57.svg?logo=sqlite" alt="SQLite">
  </a>
  <a href="https://docker.com/">
    <img src="https://img.shields.io/badge/Docker-Ready-2496ED.svg?logo=docker" alt="Docker">
  </a>
</p>

<p align="center">
  <a href="#overview">Overview</a> •
  <a href="#features">Features</a> •
  <a href="#tech-stack">Tech Stack</a> •
  <a href="#quick-start">Quick Start</a> •
  <a href="#project-structure">Structure</a> •
  <a href="#environment-variables">Environment</a> •
  <a href="#deployment">Deployment</a> •
  <a href="#contributing">Contributing</a>
</p>

<br>

## Overview

**KeepTrak** is a simple, private, offline-first finance tracking tool built exclusively for solo founders and independent contractors. Track income, expenses, invoices, and client contracts without sending your financial data to any cloud. Your numbers stay on your machine in a local SQLite database — no accounts required, no telemetry, no data mining.

Built with React, Express, Prisma, and TypeScript, KeepTrak runs locally with Docker support for instant deployment. It's the financial companion for founders who value privacy and simplicity over feature bloat.

## Features

- **Secure Authentication** - JWT-based authentication with bcrypt password hashing
- **Financial Dashboard** - Real-time overview of income, expenses, and net profit with visual summaries
- **Invoice Management** - Create, track, and manage client invoices with status tracking (draft, sent, paid, overdue)
- **Transaction Tracking** - Record income and expenses with customizable categories and tags
- **Contract Management** - Store and track client contracts linked to invoices and payments
- **Client Directory** - Manage client information with contact details and payment history
- **Expense Categorization** - Organize expenses by category for tax-time readiness
- **Offline-First by Default** - All data stored locally in SQLite; no cloud dependency
- **Responsive UI** - Mobile-friendly React interface with Tailwind CSS
- **Form Validation** - React Hook Form with Zod schema validation
- **Date Utilities** - date-fns for flexible date range filtering and reporting
- **Docker Deployment** - Nginx + Node.js multi-container setup for production

## Tech Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **Frontend** | React 18, TypeScript, Vite | Modern SPA |
| **Styling** | Tailwind CSS, PostCSS, Autoprefixer | Utility-first design |
| **Forms** | React Hook Form | Form state and validation |
| **HTTP Client** | Axios | API communication |
| **Routing** | React Router DOM | Client-side navigation |
| **Date Handling** | date-fns | Date calculations and formatting |
| **Backend** | Node.js, Express.js, TypeScript | REST API server |
| **ORM** | Prisma | Type-safe database access |
| **Database** | SQLite | Local file-based storage (zero-config) |
| **Security** | bcryptjs, JWT, CORS, Helmet | Auth and API security |
| **Validation** | Zod | Runtime type validation |
| **Reverse Proxy** | Nginx (Docker) | Production static serving + API proxy |
| **Containerization** | Docker, docker-compose | One-command deployment |

## Quick Start

### Prerequisites

- Node.js 20+ and npm
- Docker and Docker Compose (recommended)

### Local Development

```bash
# Clone the repository
git clone https://github.com/yethikrishna/keeptrak.git
cd keeptrak

# Install server dependencies
cd server && npm install
cd ..

# Install client dependencies
cd client && npm install
cd ..

# Configure environment
cp server/.env.example server/.env

# Run database migrations
cd server && npx prisma migrate dev
cd ..

# Start development (from project root or individual folders)
# Terminal 1:
cd server && npm run dev

# Terminal 2:
cd client && npm run dev

# Client runs at http://localhost:5173
# Server runs at http://localhost:5000
```

### Docker Deployment

```bash
# Start all services
docker-compose up -d

# KeepTrak will be available at http://localhost:5000
```

## Project Structure

```
keeptrak/
├── client/                    # React frontend
│   ├── src/
│   │   ├── components/       # UI components (Dashboard, Invoices, etc.)
│   │   ├── pages/            # Page-level components
│   │   ├── hooks/            # Custom React hooks
│   │   ├── services/         # API service layer
│   │   ├── types/            # TypeScript type definitions
│   │   └── App.tsx           # Root component
│   ├── nginx.conf            # Production Nginx configuration
│   ├── Dockerfile            # Client container build
│   └── package.json
├── server/                    # Express API server
│   ├── src/
│   │   ├── routes/           # API endpoints (invoices, expenses, contracts, auth)
│   │   ├── middleware/       # Auth middleware
│   │   ├── controllers/      # Request handlers
│   │   └── index.ts          # Server entry point
│   ├── prisma/
│   │   └── schema.prisma     # Database models
│   ├── Dockerfile            # Server container build
│   ├── .env.example          # Environment template
│   └── package.json
├── docker-compose.yml         # Multi-service orchestration
└── .gitignore
```

## Environment Variables

```bash
# Server
NODE_ENV=development
PORT=5000

# Database (SQLite file path)
DATABASE_URL="file:./dev.db"

# JWT Authentication
JWT_SECRET="your-super-secret-jwt-key-change-in-production"
JWT_EXPIRES_IN="7d"

# CORS
CORS_ORIGIN="http://localhost:5173"
```

## Deployment

### Docker Production

KeepTrak ships with a production-ready Docker setup:
- **Client** served via Nginx for optimal static file performance
- **Server** runs as a Node.js process behind Nginx reverse proxy
- **SQLite** database persisted via Docker volume

```bash
docker-compose up -d --build
```

### Backup Your Data

Since KeepTrak uses SQLite, backup is simple: just copy the database file:

```bash
# From within the server container or local filesystem
cp server/dev.db ./backups/keeptrak-$(date +%Y%m%d).db
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes with TypeScript
4. Test locally
5. Open a Pull Request

## License

MIT License — see LICENSE for details.

---

<p align="center">
  <sub>Your finances. Your machine. No cloud required.</sub>
</p>

<!--
SEO Keywords: keeptrak, offline finance tracker, solo founder finance, invoice management app, expense tracker, self-employed accounting, local-first finance, personal finance SaaS, React Express finance app, SQLite financial tracker, private budgeting tool, freelance invoice software
-->
