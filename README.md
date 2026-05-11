# 📈 KEEPTRAK

A simple, private, offline-first tool for solo founders and small teams to track finances, invoices, and client contracts.

## ✨ Features

- 🔐 **Secure Authentication** - JWT-based authentication with bcrypt password hashing
- 📊 **Financial Dashboard** - Real-time overview of income, expenses, and net profit
- 📄 **Invoice Management** - Create, track, and manage client invoices
- 💰 **Transaction Tracking** - Record income and expenses with categories
- 📋 **Contract Management** - Store and manage client contracts
- 💾 **Offline-First** - SQLite database, your data stays on your server
- 🐳 **Docker Ready** - One command deployment with docker-compose
- 🔄 **CI/CD** - GitHub Actions workflow for automated testing

## 🛠️ Tech Stack

### Frontend
- React 18 + TypeScript
- Tailwind CSS
- Vite
- React Router DOM
- React Hook Form
- Axios

### Backend
- Node.js + Express
- TypeScript
- SQLite + Prisma ORM
- JWT + bcrypt authentication
- Zod validation

### DevOps
- Docker + docker-compose
- GitHub Actions CI/CD

## 🚀 Quick Start

### Option 1: Docker (Recommended)

```bash
# Clone the repository
git clone https://github.com/yethikrishna/keeptrak.git
cd keeptrak

# Start the application
docker-compose up -d
```

The application will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

### Option 2: Local Development

#### Prerequisites
- Node.js 20+
- npm

#### Setup Backend

```bash
cd server

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env

# Generate Prisma client
npm run prisma:generate

# Run database migration
npm run prisma:migrate --name init

# Start development server
npm run dev
```

#### Setup Frontend

```bash
cd client

# Install dependencies
npm install

# Start development server
npm run dev
```

## 📁 Project Structure

```
keeptrak/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── contexts/       # React contexts (Auth)
│   │   ├── pages/          # Page components
│   │   ├── services/       # API services
│   │   ├── types/          # TypeScript type definitions
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── Dockerfile
│   ├── nginx.conf
│   └── package.json
├── server/                 # Node.js backend
│   ├── src/
│   │   ├── lib/            # Prisma client
│   │   ├── middleware/     # Auth middleware
│   │   ├── routes/         # API routes
│   │   └── index.ts
│   ├── prisma/
│   │   └── schema.prisma   # Database schema
│   ├── Dockerfile
│   └── package.json
├── .github/
│   └── workflows/
│       └── ci-cd.yml       # GitHub Actions workflow
├── docker-compose.yml
└── README.md
```

## 🔧 Environment Variables

### Server Environment Variables (`server/.env`)

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | 5000 |
| `NODE_ENV` | Environment | development |
| `DATABASE_URL` | SQLite database path | file:./dev.db |
| `JWT_SECRET` | JWT signing secret | - |

**Important:** Change `JWT_SECRET` to a secure random string in production.

## 📊 Database Schema

### User
- id, email, name, password (hashed), createdAt, updatedAt

### Invoice
- id, invoiceNumber, clientName, clientEmail, amount, status, dueDate, description, userId

### Transaction
- id, type (INCOME/EXPENSE), category, amount, description, date, userId

### Contract
- id, clientName, clientEmail, terms, value, startDate, endDate, status, userId

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Invoices
- `GET /api/invoices` - List all invoices
- `GET /api/invoices/:id` - Get invoice by ID
- `POST /api/invoices` - Create invoice
- `PUT /api/invoices/:id` - Update invoice
- `DELETE /api/invoices/:id` - Delete invoice

### Transactions
- `GET /api/transactions` - List all transactions
- `GET /api/transactions/:id` - Get transaction by ID
- `POST /api/transactions` - Create transaction
- `PUT /api/transactions/:id` - Update transaction
- `DELETE /api/transactions/:id` - Delete transaction

### Contracts
- `GET /api/contracts` - List all contracts
- `GET /api/contracts/:id` - Get contract by ID
- `POST /api/contracts` - Create contract
- `PUT /api/contracts/:id` - Update contract
- `DELETE /api/contracts/:id` - Delete contract

### Dashboard
- `GET /api/dashboard/stats` - Get dashboard statistics

## 🧪 Testing

```bash
# Backend tests (TypeScript check)
cd server
npm run build

# Frontend tests (TypeScript check)
cd client
npm run build
```

## 🚢 Deployment

### Production with Docker

```bash
# Build and start in production mode
docker-compose up -d --build

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

### Production Considerations

1. **Change JWT_SECRET** - Use a strong random secret
2. **Use HTTPS** - Configure SSL/TLS certificate
3. **Backup Database** - Regular backups of SQLite file
4. **Rate Limiting** - Add rate limiting to prevent abuse
5. **CORS** - Configure CORS for your domain

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📝 License

MIT License - feel free to use this project for learning and development.

## 🆘 Support

If you encounter any issues or have questions, please open an issue on GitHub.

---

Built with ❤️ for solo founders and small teams.