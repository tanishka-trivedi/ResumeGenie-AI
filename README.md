# 🧞 Resume Genie — AI-Powered Career Suite

A production-ready, full-stack SaaS application built with **Next.js 14**, **Tailwind CSS**, **Prisma**, **PostgreSQL**, and **OpenAI GPT-4**. Resume Genie helps job seekers analyze resumes, generate cover letters, get AI career coaching, and discover matching jobs.

---

## ✨ Features

| Feature | Description |
|---|---|
| **ATS Resume Analyzer** | Upload PDF/DOCX → instant ATS score, keyword analysis, suggestions |
| **AI Resume Scoring** | 4-dimensional scoring: ATS, Keywords, Formatting, Experience |
| **Cover Letter Generator** | Personalized letters with 4 tone options, editable output |
| **AI Career Coach** | Streaming GPT-4 chat — interview prep, salary negotiation, career advice |
| **Job Matching** | AI matches your resume to 5 relevant job opportunities with match scores |
| **Auth** | Email/password + Google OAuth via NextAuth |
| **Dark UI** | Premium luxury dark theme with gold accents |

---

## 🛠 Tech Stack

- **Frontend**: Next.js 14 (App Router), Tailwind CSS, Framer Motion, Radix UI
- **Backend**: Next.js API Routes (Node.js)
- **AI**: OpenAI GPT-4o-mini (swappable to any model)
- **Database**: PostgreSQL + Prisma ORM
- **Auth**: NextAuth.js (Credentials + Google)
- **File Parsing**: pdf-parse, mammoth
- **Deployment**: Vercel (frontend + API) + Neon/Supabase (DB)

---

## 📁 Project Structure

```
resume-genie/
├── prisma/
│   ├── schema.prisma          # Database schema
│   └── seed.ts                # Seed data
├── src/
│   ├── app/
│   │   ├── layout.tsx         # Root layout
│   │   ├── page.tsx           # Landing page
│   │   ├── api/
│   │   │   ├── auth/          # NextAuth + register
│   │   │   ├── analyze/       # Resume upload + AI analysis
│   │   │   ├── cover-letter/  # Cover letter CRUD
│   │   │   ├── chat/          # Streaming AI career coach
│   │   │   └── jobs/          # Job matching
│   │   ├── auth/
│   │   │   ├── login/
│   │   │   └── register/
│   │   └── dashboard/
│   │       ├── layout.tsx     # Dashboard shell (auth guard)
│   │       ├── page.tsx       # Dashboard home
│   │       ├── analyzer/      # Resume analyzer
│   │       ├── cover-letter/  # Cover letter generator
│   │       ├── coach/         # AI career coach chat
│   │       └── jobs/          # Job matching
│   ├── components/
│   │   ├── providers.tsx      # NextAuth session provider
│   │   └── dashboard/
│   │       ├── sidebar.tsx    # Collapsible sidebar
│   │       └── header.tsx     # Top header
│   ├── lib/
│   │   ├── auth.ts            # NextAuth config
│   │   ├── openai.ts          # OpenAI client + prompt templates
│   │   ├── file-parser.ts     # PDF/DOCX text extraction
│   │   ├── prisma.ts          # Prisma singleton
│   │   └── utils.ts           # Utility functions
│   ├── styles/
│   │   └── globals.css        # Global CSS + design tokens
│   └── types/
│       └── index.ts           # Shared TypeScript types
├── .env.example               # Environment variables template
├── next.config.js
├── tailwind.config.ts
└── tsconfig.json
```

---

## 🚀 Local Development Setup

### Prerequisites
- Node.js 18+
- PostgreSQL 14+ (or use Neon/Supabase free tier)
- OpenAI API key

### 1. Clone & Install

```bash
git clone https://github.com/yourusername/resume-genie.git
cd resume-genie
npm install
```

### 2. Configure Environment

```bash
cp .env.example .env.local
```

Edit `.env.local`:

```env
# Database — use Neon free tier: https://neon.tech
DATABASE_URL="postgresql://user:password@host/resume_genie"

# NextAuth — generate secret: openssl rand -base64 32
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-secret-here

# Google OAuth (optional) — https://console.cloud.google.com
GOOGLE_CLIENT_ID=your-client-id
GOOGLE_CLIENT_SECRET=your-client-secret

# OpenAI — https://platform.openai.com/api-keys
OPENAI_API_KEY=sk-...
OPENAI_MODEL=gpt-4o-mini
```

### 3. Database Setup

```bash
npx prisma generate
npx prisma db push
# Optional: seed demo user
npm run db:seed
```

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## ☁️ Production Deployment (Vercel + Neon)

### Step 1: Create Database

1. Sign up at [neon.tech](https://neon.tech) (free PostgreSQL)
2. Create a new project → copy the connection string
3. Or use [Supabase](https://supabase.com) → Settings → Database → Connection string

### Step 2: Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Follow prompts: link to your Vercel account
```

Or push to GitHub and connect at [vercel.com](https://vercel.com).

### Step 3: Set Environment Variables in Vercel

In your Vercel project → Settings → Environment Variables, add:

```
DATABASE_URL          = <your Neon connection string>
NEXTAUTH_URL          = https://your-app.vercel.app
NEXTAUTH_SECRET       = <generate: openssl rand -base64 32>
OPENAI_API_KEY        = sk-...
OPENAI_MODEL          = gpt-4o-mini
GOOGLE_CLIENT_ID      = (optional)
GOOGLE_CLIENT_SECRET  = (optional)
```

### Step 4: Run Database Migrations

```bash
# With DATABASE_URL set in your terminal:
npx prisma db push
```

Or add a build command in `package.json`:
```json
"build": "prisma generate && prisma db push && next build"
```

### Step 5: Configure Google OAuth (optional)

1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. APIs & Services → Credentials → Create OAuth 2.0 Client
3. Authorized redirect URIs: `https://your-app.vercel.app/api/auth/callback/google`
4. Add Client ID and Secret to Vercel env vars

---

## 🔧 Alternative Backend Deployment (Railway/Render)

If you prefer a separate Node.js server:

### Railway

```bash
railway login
railway init
railway up
railway add postgresql
```

### Render

1. Create a new Web Service
2. Connect your GitHub repo
3. Build command: `npm install && npx prisma generate && npm run build`
4. Start command: `npm start`
5. Add PostgreSQL from Render dashboard

---

## 🎨 Customization

### Changing the AI Model

In `.env.local`:
```env
OPENAI_MODEL=gpt-4o           # More capable, higher cost
OPENAI_MODEL=gpt-4o-mini      # Default, fast & cheap
OPENAI_MODEL=gpt-3.5-turbo    # Budget option
```

### Modifying Prompts

All AI prompts are centralized in `src/lib/openai.ts` in the `PROMPTS` object. Edit them to change analysis criteria, scoring rubrics, or coach personality.

### Changing the Color Theme

Design tokens are in `src/styles/globals.css`. The app uses a luxury dark theme. To switch to a light theme, modify the HSL values in `:root`.

---

## 📊 AI Prompt Architecture

```
PROMPTS.analyzeResume(text)        → Structured JSON: scores, strengths, weaknesses, keywords
PROMPTS.generateCoverLetter(...)   → Plain text cover letter
PROMPTS.careerCoach(...)           → System prompt for streaming chat
PROMPTS.matchJobs(text)            → JSON array of job matches
```

All prompts use structured output (`response_format: { type: "json_object" }`) where JSON is needed, ensuring reliable parsing.

---

## 🔒 Security

- Passwords hashed with bcrypt (salt rounds: 12)
- JWT sessions via NextAuth
- All API routes protected by session check
- File validation: type + size limits
- Environment variables never exposed to client
- SQL injection prevented by Prisma ORM

---

## 📝 Demo Credentials

After seeding (`npm run db:seed`):
- **Email**: `demo@resumegenie.ai`
- **Password**: `password123`

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit: `git commit -m 'Add amazing feature'`
4. Push: `git push origin feature/amazing-feature`
5. Open a Pull Request

---

## 📄 License

MIT License — free for personal and commercial use.

---

Built with ❤️ using Next.js, OpenAI, and Prisma
