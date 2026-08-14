# DocRev — Healthcare Provider Discovery & Clinical Triage Platform

DocRev is a full-stack, production-grade healthcare platform that connects patients with verified medical specialists, provides authentic peer-reviewed clinical ratings, and leverages an AI-powered triage assistant to guide patients to the appropriate care pathway.

---

## 🌟 Key Highlights & Features

### 1. 🤖 AI Clinical Health Assistant & Triage Engine
- **Intelligent Triage**: Powered by Google Gemini 1.5 Flash API (`GEMINI_API_KEY`) with structured JSON schema response formatting.
- **Deterministic Clinical Taxonomy Fallback**: If LLM API limits are reached or unconfigured, the system automatically falls back to an extensive medical taxonomy parsing symptoms, urgency levels (Low, Moderate, Urgent, Emergency), recommended consultation questions, and matching database specialists.
- **Direct Specialist Linking**: Recommended specialist cards link directly to profiles for immediate booking.

### 2. 🔍 Doctor Discovery & Multi-Attribute Search
- **URL-Synchronized Query State**: Search queries, location filtering, medical specialties, rating thresholds (4.0+, 4.5+), availability (`today`, `tomorrow`), and sorting (`recommended`, `rating`, `distance`) are synchronized seamlessly with `useSearchParams`.
- **Interactive Bookmarks**: Save and unsave favorite providers with optimistic UI updates and persistent backend storage.
- **Live Search & Reset**: Clear individual criteria or reset all filters with instant result recalculation.

### 3. 📅 Appointment Scheduling & Care Space
- **Time-Slot Booking**: Choose in-clinic or video consultation time slots directly from provider profiles.
- **Patient Dashboard**: Manage upcoming appointments, view confirmed details, and cancel visits with real-time state synchronization.
- **Saved Providers Hub**: Quick access to book visits or view full clinical profiles for saved doctors.

### 4. 🛡️ Verified Reviews & Trust Operations
- **Verified Patient Reviews**: Write structured reviews with star ratings, titles, and optional anonymity flags.
- **Mongoose Aggregations**: Dynamic calculation of average ratings and total review counts per doctor.
- **Admin Moderation & Verification Queue**: Real-time admin operations dashboard to approve/reject provider credentials, moderate user reviews, and monitor trust metrics.

### 5. 🔐 Global Authentication & Demo Switcher
- **JWT-Based Authentication**: Secure token storage with automatic user profile retrieval on mount via `AuthContext`.
- **1-Click Demo Accounts**: Instant patient and administrator logins for reviewers and hiring managers.
- **Animated Notification System**: Lightweight, high-performance toast notifications for feedback across all workflows.

---

## 🛠️ Technology Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 19, TypeScript, Vite, Tailwind CSS v4, Framer Motion, Lucide Icons, React Router v7 |
| **Backend** | Node.js, Express 5, Mongoose 8, MongoDB, JSONWebToken (JWT), Bcrypt.js, CORS, Dotenv |
| **AI / ML** | Google Gemini 1.5 Flash (via REST API) + Deterministic Clinical Taxonomy Engine |
| **Styling & Design** | Modern Clean Healthcare Design System, CSS Variables, Glassmorphism, Micro-animations |

---

## 📁 Project Architecture

```text
DocRev/
├── backend/
│   ├── src/
│   │   ├── config/          # MongoDB database connection
│   │   ├── controllers/     # Business logic (admin, appointments, assistant, auth, doctors, users)
│   │   ├── middleware/      # JWT authentication and admin role verification
│   │   ├── models/          # Mongoose schemas (Doctor, Review, User, Appointment, Activity)
│   │   ├── routes/          # Express API route declarations
│   │   ├── seed/            # Seed data and database seeder script
│   │   └── server.js        # Express app entrypoint & middleware setup
│   ├── .env.example         # Backend environment variable template
│   └── package.json
│
├── src/
│   ├── components/
│   │   ├── brand/           # DocRev logo & visual brand assets
│   │   ├── layout/          # Navbar with auth state, mobile drawer, Footer
│   │   └── ui/              # Button, Card, Toast notification provider
│   ├── context/
│   │   └── AuthContext.tsx  # Global authentication state & methods
│   ├── features/
│   │   ├── admin/           # Platform operations workspace & moderation
│   │   ├── assistant/       # AI Health Assistant chat & doctor recommendations
│   │   ├── auth/            # Sign in, Sign up, and Quick Demo buttons
│   │   ├── dashboard/       # Patient care space (appointments & saved doctors)
│   │   ├── doctor-details/  # Doctor profile, areas of care, and booking card
│   │   ├── doctors/         # Search, filters sidebar, and result cards
│   │   ├── landing/         # Landing hero, specialty discovery, and CTA
│   │   ├── NotFound/        # Typed 404 page
│   │   └── reviews/         # Review list and submission form
│   ├── lib/
│   │   └── api.ts           # Type-safe API client & request wrappers
│   ├── mocks/               # Navigation & static assistant fallback prompts
│   ├── styles/              # Global Tailwind v4 styles & design tokens
│   ├── App.tsx              # Application routing & context providers
│   └── main.tsx             # React DOM root entrypoint
├── .env.example             # Frontend environment variable template
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+ recommended)
- MongoDB instance (local or MongoDB Atlas cluster)
- Optional: [Google AI Studio Gemini API Key](https://aistudio.google.com/) for live Gemini LLM responses

---

### Step 1: Clone and Configure Environment

#### Backend Configuration
```bash
cd backend
cp .env.example .env
```
Edit `backend/.env` with your settings:
```env
PORT=5001
MONGODB_URI=mongodb://127.0.0.1:27017/docrev
JWT_SECRET=your-super-secret-jwt-key
GEMINI_API_KEY=your_gemini_api_key_optional
```

#### Frontend Configuration
```bash
cd ..
cp .env.example .env
```
Edit `.env` (in root):
```env
VITE_API_URL=http://localhost:5001/api
```

---

### Step 2: Install Dependencies

```bash
# Install root frontend dependencies
npm install

# Install backend dependencies
cd backend && npm install && cd ..
```

---

### Step 3: Seed the Database

Populate verified doctors, patient reviews, and demo user accounts:
```bash
cd backend
npm run seed
cd ..
```

---

### Step 4: Run the Application

In one terminal (Backend):
```bash
cd backend
npm run dev
```

In a second terminal (Frontend):
```bash
npm run dev
```

Open your browser at `http://localhost:5173`.

---

## 🔑 Demo Accounts

For instant testing and evaluation, one-click demo login buttons are provided on the login page:

| Role | Email | Password | Permissions |
| :--- | :--- | :--- | :--- |
| **Patient Demo** | `aarav@docrev.demo` | `password123` | Book/cancel visits, save doctors, write reviews |
| **Admin Demo** | `admin@docrev.demo` | `password123` | Verify doctors, moderate reviews, delete reviews |

---

## 🧪 Production Build & Type Checking

To verify the production build and type checking:
```bash
# Frontend TypeScript check and Vite build
npm run build

# Backend syntax check
cd backend && node -c src/server.js src/controllers/*.js src/models/*.js
```

---

## 🌐 Deployment Guide

- **Frontend**: Deploy on [Vercel](https://vercel.com/) or [Netlify](https://www.netlify.com/) (Framework preset: `Vite`, Build command: `npm run build`, Output directory: `dist`). Set environment variable `VITE_API_URL=https://your-backend-domain.com/api`.
- **Backend**: Deploy on [Render](https://render.com/), [Railway](https://railway.app/), or [Fly.io](https://fly.io/) (`node src/server.js`). Set `MONGODB_URI`, `JWT_SECRET`, and `GEMINI_API_KEY`.
- **Database**: Free tier MongoDB cluster on [MongoDB Atlas](https://www.mongodb.com/atlas).

---

## 📄 License
This project is licensed under the MIT License.
