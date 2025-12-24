# Campus FixIt 🔧

A comprehensive Campus Issue Reporting System built with React Native (Expo) and Node.js/Express.

## Project Structure

```
campus-fixit/
├── backend/           # Node.js + Express API
│   ├── config/        # Database configuration
│   ├── controllers/   # Route handlers
│   ├── middleware/    # Auth & upload middleware
│   ├── models/        # Sequelize models
│   ├── routes/        # API routes
│   ├── uploads/       # Issue photos storage
│   └── server.js      # Entry point
│
└── mobile/            # React Native (Expo) App
    ├── src/
    │   ├── api/       # API client
    │   ├── components/# Reusable UI components
    │   ├── context/   # Auth & Issue context
    │   ├── navigation/# React Navigation setup
    │   └── screens/   # App screens
    └── App.js         # Entry point
```

## Quick Start

### Prerequisites
- Node.js 18+
- PostgreSQL database
- Expo CLI (`npm install -g expo-cli`)
- Expo Go app on your mobile device

### Backend Setup

1. **Configure Database**
   ```bash
   cd backend
   # Edit .env with your PostgreSQL credentials
   ```

2. **Install Dependencies & Start**
   ```bash
   npm install
   npm run dev
   ```
   Server runs at: http://localhost:5000

### Mobile App Setup

1. **Install Dependencies**
   ```bash
   cd mobile
   npm install
   ```

2. **Configure API URL** (for physical device)
   
   Edit `src/api/client.js` and update `API_BASE_URL`:
   - Android Emulator: `http://10.0.2.2:5000/api`
   - iOS Simulator: `http://localhost:5000/api`
   - Physical Device: `http://YOUR_COMPUTER_IP:5000/api`

3. **Start Expo**
   ```bash
   npx expo start
   ```
   Scan QR code with Expo Go app

## Features

### 👨‍🎓 Student Features
- User registration & login
- Create issues with title, description, category, and optional photo
- View all personal issues
- Filter by category and status
- Track issue status (Open → In Progress → Resolved)

### 👨‍💼 Admin Features
- View all reported issues
- Update issue status
- Add remarks
- Mark issues as resolved

## API Endpoints

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/auth/register` | Register user | Public |
| POST | `/api/auth/login` | Login | Public |
| GET | `/api/auth/me` | Get current user | Protected |
| POST | `/api/issues` | Create issue | Student |
| GET | `/api/issues/my` | Get my issues | Student |
| GET | `/api/issues` | Get all issues | Admin |
| PUT | `/api/issues/:id/status` | Update status | Admin |
| PUT | `/api/issues/:id/remarks` | Add remarks | Admin |

## Tech Stack

- **Frontend**: React Native, Expo, React Navigation
- **State Management**: Context API + useReducer
- **Backend**: Node.js, Express.js
- **Database**: PostgreSQL with Sequelize ORM
- **Auth**: JWT (JSON Web Tokens)
- **Storage**: AsyncStorage, Multer for uploads
