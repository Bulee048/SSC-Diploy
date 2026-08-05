# HOW TO RUN - Smart Campus Companion (SCC)

This guide provides step-by-step instructions to set up, configure, seed, and run the **Smart Campus Companion (SCC)** platform locally.

---

## 📋 Prerequisites

Before running the application, make sure you have the following installed on your machine:
- **Node.js**: `v18.0.0` or higher (verified working on Node v22)
- **npm**: `v9.0.0` or higher
- **MongoDB Atlas**: An active MongoDB connection string (or local MongoDB server)

---

## ⚙️ Environment Configuration

### 1. Backend Environment (`backend/.env`)
Ensure `backend/.env` exists and contains the required configurations:

```env
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:5173

# Database Connection
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.1ijgakn.mongodb.net/?appName=Cluster0
MONGO_DNS_SERVERS=8.8.8.8,1.1.1.1

# Auth Secret
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production

# Optional Integrations
EMAIL_USER=your_email@example.com
EMAIL_PASS=your_email_password
OPENAI_API_KEY=your_openai_api_key
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
```

### 2. Frontend Environment (`frontend/.env`)
Ensure `frontend/.env` exists and points to the backend API server:

```env
VITE_API_URL=http://localhost:5000
VITE_SOCKET_URL=http://localhost:5000
```

---

## 📦 Installation

From the project root directory, install dependencies for all modules:

```bash
# Install root dependencies
npm install

# Install backend dependencies
npm install --prefix backend

# Install frontend dependencies
npm install --prefix frontend
```

---

## 🗄️ Database Seeding

To populate the database with initial demo users, study groups, meetups, and notifications, run:

```bash
npm run seed:groups
```

### Demo Accounts Created:
| Role | Email | Password |
| :--- | :--- | :--- |
| **Group Leader** | `leader@scc.edu` | `Password123!` |
| **Student 1** | `student1@scc.edu` | `Password123!` |
| **Member 2** | `member2@scc.edu` | `Password123!` |
| **Member 3** | `member3@scc.edu` | `Password123!` |

---

## 🚀 Running the Application

### Option A: Run Both Backend & Frontend Concurrently (Recommended)

From the root directory:

```bash
npm run dev
```

This will concurrently launch:
- 🟢 **Backend API Server**: Runs on `http://localhost:5000`
- 🔵 **Frontend Web App**: Runs on `http://localhost:5173`

---

### Option B: Run Backend & Frontend Separately

If you prefer running servers in separate terminal windows:

#### 1. Start Backend API:
```bash
npm run backend
# OR
cd backend && npm run dev
```

#### 2. Start Frontend App:
```bash
npm run frontend
# OR
cd frontend && npm run dev
```

---

## 🔍 Verification & Useful URLs

Once running, access the following endpoints in your browser:

- 🌐 **Web Application**: [http://localhost:5173](http://localhost:5173)
- 🔑 **Login Page**: [http://localhost:5173/login](http://localhost:5173/login)
- ❤️ **API Health Check**: [http://localhost:5000/api/health](http://localhost:5000/api/health)
- 📚 **API Swagger Documentation**: [http://localhost:5000/api/docs](http://localhost:5000/api/docs)

---

## 🛠️ Troubleshooting

- **MongoDB Connection Issue**: Ensure your current IP address is whitelisted in MongoDB Atlas under *Network Access* (`0.0.0.0/0` for development).
- **Port Conflict**: If port `5000` or `5173` is already in use, stop existing node processes or modify `PORT` in `backend/.env` and update `VITE_API_URL` in `frontend/.env`.
