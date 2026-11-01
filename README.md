# CraftCV — AI-Powered Resume Builder & Job Application SaaS

CraftCV is a production-grade, commercial AI-powered resume building and job application acceleration platform inspired by [aijobmaker.com](https://www.aijobmaker.com).

CraftCV replaces expensive recurring monthly subscriptions ($29+/month) with a disruptive, honest **₹9 per resume download model** (unlocking both PDF and editable Microsoft Word DOCX permanently with unlimited repeat downloads).

---

## 🌟 Core Feature Matrix

1. **AI Resume Builder & Visual Editor**: Real-time A4 live canvas preview with zoom (50% to 150%), drag-and-drop section reordering, and auto-saving.
2. **Resume Import & AI Parsing**: Multi-page PDF text extraction and DOCX XML parsing piped directly into structured JSON schemas.
3. **Deterministic ATS Score Analyzer**: 100-point repeatable scoring engine based on:
   - **40%** Required Keyword Matching
   - **25%** Skills Overlap
   - **15%** Experience Relevance
   - **10%** Education Matching
   - **10%** Role Alignment
4. **1-Click AI Resume Tailoring**: Contextual alignment with job descriptions from LinkedIn, Indeed, or career portals without fabricating factual experience.
5. **AI Resume Assistant & Refinement**: In-line text polisher offering side-by-side diff review (Action verbs, Professional tone, ATS optimization, Concise/Expanded wording).
6. **AI Cover Letter Generator**: Generates targeted, company-specific cover letters with selectable tone (Professional, Enthusiastic, Confident, Concise).
7. **8 Designer Resume Templates**:
   - Modern Professional
   - Minimal ATS (100% monochrome ATS compliance)
   - Corporate Clean
   - Executive Suite (Leadership serif styling)
   - Technical Developer (Monospace tags & GitHub integration)
   - Fresh Graduate (Academics & projects first)
   - Creative Professional (2-column sidebar layout)
   - Simple Classic
8. **₹9 Razorpay Payment & Download Pass**:
   - Razorpay orders API & HMAC-SHA256 signature verification.
   - Idempotent transaction handling (`userId + resumeId` indexing).
   - One payment unlocks both PDF and DOCX downloads permanently.
   - Free editing with unlimited future downloads for purchased resumes.
9. **User Dashboard**:
   - Analytics overview
   - Resume versions management (original base resume preserved)
   - Download history & receipts
   - Account settings
10. **Administrator Dashboard**:
    - Platform analytics (users, resumes, purchases, revenue in INR)
    - User management
    - Transaction monitoring
    - Real-time pricing configuration

---

## 💻 Technology Stack

- **Frontend**: Next.js 14 (App Router), React 18, TypeScript, Tailwind CSS, Lucide React, Framer Motion, Zustand, Axios.
- **Backend**: Node.js, Express.js, TypeScript, REST Architecture.
- **Database**: MongoDB Atlas / Mongoose.
- **Authentication**: JWT, HTTP-only secure cookies, bcrypt password hashing.
- **Document Processing**: `pdfkit` (Dynamic PDF generator), `docx` (Word generator), `pdf-parse` (PDF text extraction), `mammoth` (DOCX extraction).
- **Payment Gateway**: Razorpay (₹9 = 900 paise, Webhooks, HMAC verification).
- **AI Integrations**: OpenAI GPT-4o-mini / smart heuristic fallback engine.

---

## 🚀 Quick Start Guide

### Prerequisites
- Node.js v18+ or v20+
- npm (or npm.cmd on Windows)
- Local MongoDB or MongoDB Atlas URI

### 1. Backend Setup
```bash
cd backend
npm install
# Copy environment file
cp .env.example .env
# Start development server
npm run dev
```

The backend server runs on `http://localhost:5000`.
Health check: `http://localhost:5000/api/health`.

### 2. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

---

## 🔑 Demo Accounts (Pre-Seeded)

Run `npm run seed` inside `/backend` to seed sample data:
- **Demo Candidate**: `candidate@craftcv.io` / `Candidate@123`
- **System Administrator**: `admin@craftcv.io` / `Admin@123456`

---

## 🔒 Environment Variables Reference

### Backend (`/backend/.env`)
```env
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:3000
MONGODB_URI=mongodb://127.0.0.1:27017/craftcv
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRES_IN=7d

# OpenAI API (Optional in local dev, built-in intelligent fallback engine included)
OPENAI_API_KEY=

# Razorpay Credentials (Optional in local dev, simulated sandbox mode active by default)
RAZORPAY_KEY_ID=
RAZORPAY_KEY_SECRET=
RAZORPAY_WEBHOOK_SECRET=
```

### Frontend (`/frontend/.env.local`)
```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

---

## 🌐 Production Deployment

### Frontend (Vercel)
1. Push repository to GitHub.
2. Import project into Vercel and select root directory `/frontend`.
3. Set Environment Variable: `NEXT_PUBLIC_API_URL=https://your-backend.onrender.com/api`.
4. Deploy!

### Backend (Render)
1. In Render, create a new **Web Service** pointing to `/backend`.
2. Build Command: `npm install && npm run build`
3. Start Command: `npm start`
4. Configure environment variables (`MONGODB_URI`, `JWT_SECRET`, `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`).
5. Deploy!

