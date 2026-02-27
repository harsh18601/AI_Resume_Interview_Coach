# AI Resume & Interview Coach

An AI-powered SaaS platform designed to help technical professionals audit their resumes, optimize for ATS, match with job descriptions, and practice realistic mock interviews.

## 🚀 Key Features

- **AI Resume Audit**: Detailed analysis of strengths, weaknesses, and missing skills.
- **ATS Optimizer**: Score your resume against 100+ keywords and get actionable improvement tips.
- **Job Matcher**: Compare your resume with any job description to see your hiring probability.
- **AI Mock Interviewer**: Interactive chat system that asks tailored technical and behavioral questions.
- **Real-Time Feedback**: Get a score and improvement tips after every answer.
- **Performance Report**: Comprehensive final evaluation with a 30-day personalized learning roadmap.

## 🛠️ Technology Stack

- **Frontend**: Next.js 14+ (App Router), TypeScript, TailwindCSS, Framer Motion
- **Backend**: Node.js, Next.js API Routes, NextAuth.js
- **AI**: OpenAI GPT-4o with modular prompt engineering
- **Database**: PostgreSQL with Prisma ORM
- **Storage**: Local/Cloud compatible parsing (pdf-parse)

## 🏗️ Architecture

```mermaid
graph TD
    User[Candidate] --> NextJS[Next.js App Router]
    NextJS --> Auth[NextAuth.js]
    NextJS --> AI[OpenAI GPT-4o API]
    NextJS --> DB[(PostgreSQL / Prisma)]
    NextJS --> Parser[PDF Parsing Service]
    AI --> Feedback[Real-time Feedback Engine]
    Feedback --> Report[Final Interview Report]
```

## 🧠 Technical Challenges & Solutions

This project implements several advanced workarounds for modern Next.js environments:

- **Next.js 15/16 Compatibility**: Successfully handled the breaking change where `params` and `searchParams` are now promises. Used `React.use()` in client components and `await` in server components to ensure stable routing.
- **Stable PDF Parsing**: Resolved "expression is too dynamic" and `ENOENT` errors common in Turbopack by bypassing the buggy `pdf-parse` entry point and importing core logic directly (`pdf-parse/lib/pdf-parse.js`).
- **Headless Browser Workarounds**: Minimal polyfills for `DOMMatrix`, `ImageData`, and `Path2D` are implemented to allow browser-specific PDF libraries to run seamlessly in Node.js environments.

## 📦 Setup Instructions

1. **Clone the repository**:
   ```bash
   git clone <repo-url>
   cd ai-resume-interview-coach
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure Environment Variables**:
   Copy `.env.example` to `.env` and fill in:
   - `OPENAI_API_KEY`: Your OpenAI API Key
   - `DATABASE_URL`: PostgreSQL connection string (e.g., Supabase)
   - `JWT_SECRET`: For session security
   - `NEXTAUTH_SECRET`: Secret for NextAuth

4. **Initialize Database**:
   ```bash
   npx prisma generate
   npx prisma db push
   ```

5. **Run Development Server**:
   ```bash
   npm run dev
   ```

## 🧩 Folder Structure

- `/app`: Pages, Layouts, and API Route Handlers.
- `/components`: Reusable UI components including Dashboard, Navbar, and UI primitives.
- `/lib`: Singleton instances for OpenAI, Prisma, and core logic utilities.
- `/prisma`: Database schema definition.
- `/types`: Project-wide TypeScript interfaces.

---
Developed with ❤️ by Antigravity AI
