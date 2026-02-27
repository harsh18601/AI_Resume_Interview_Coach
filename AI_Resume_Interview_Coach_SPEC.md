# AI Resume & Interview Coach — Complete Project Specification

## 1. Project Overview

Build a full-stack AI-powered web application called:

**AI Resume & Interview Coach**

The platform helps users:

* Analyze resumes
* Improve ATS scores
* Match resumes with job descriptions
* Practice AI-driven mock interviews
* Receive performance feedback and improvement plans

This must be a production-ready SaaS-style application.

---

## 2. Target Users

* Software Engineers
* Students preparing for jobs
* Experienced developers switching roles
* Tech professionals preparing interviews

---

## 3. Core Features

### 3.1 Resume Upload & Parsing

* Upload PDF/DOCX resume
* Extract structured text
* Store parsed data in database

### 3.2 Resume Analysis

AI should generate:

* Candidate summary
* Strengths
* Weaknesses
* Missing skills
* Recruiter red flags

### 3.3 ATS Score Checker

* Score resume from 0–100
* Detect keyword gaps
* Suggest improvements

### 3.4 Job Description Matching

User pastes job description.

System returns:

* Match %
* Missing skills
* Resume customization suggestions
* Hiring probability

### 3.5 AI Mock Interview

Interactive chatbot that:

* Asks one question at a time
* Adjusts difficulty dynamically
* Stores conversation history

Question types:

* Technical
* System Design
* Behavioral

### 3.6 Answer Evaluation

After each answer:

* Score (0–10)
* Strengths
* Missing concepts
* Ideal answer example
* Improvement tips

### 3.7 Final Interview Report

Generate downloadable report including:

* Overall score
* Hire recommendation
* Skill gaps
* 30-day learning roadmap

---

## 4. Tech Stack Requirements

### Frontend

* Next.js (App Router)
* TypeScript
* TailwindCSS
* React Query
* Responsive UI

### Backend

* Node.js + Express OR Next.js API routes
* REST API architecture

### AI Layer

* OpenAI API (GPT model)
* Streaming responses enabled
* Prompt-based modular system

### Database

* PostgreSQL
* Prisma ORM

### Authentication

* JWT OR NextAuth

### File Storage

* Local storage OR AWS S3 compatible

---

## 5. Database Schema

### Users

* id
* name
* email
* password_hash
* created_at

### Resumes

* id
* user_id
* raw_text
* parsed_json
* ats_score
* created_at

### Interviews

* id
* user_id
* role
* transcript
* final_score
* created_at

### Messages

* id
* interview_id
* sender
* content
* score

---

## 6. API Endpoints

POST /api/auth/register
POST /api/auth/login

POST /api/resume/upload
GET /api/resume/:id

POST /api/ai/analyze-resume
POST /api/ai/ats-score
POST /api/ai/job-match

POST /api/interview/start
POST /api/interview/message
POST /api/interview/evaluate
GET /api/interview/report

---

## 7. AI Prompt System

### MASTER SYSTEM PROMPT

You are an expert Technical Recruiter and Senior Software Engineer interviewer with 15+ years of hiring experience.

Responsibilities:

* Resume evaluation
* ATS optimization
* Interview simulation
* Constructive feedback

Rules:

* Avoid generic advice
* Use measurable suggestions
* Maintain professional tone
* Do not invent experience

---

### Resume Analyzer Prompt

Analyze the resume and return:

* summary
* strengths
* weaknesses
* missing_skills
* red_flags

Resume:
{{resume_text}}

Return JSON.

---

### ATS Scoring Prompt

Act as an Applicant Tracking System.

Evaluate:

* keyword optimization
* formatting clarity
* measurable achievements

Return:

* score (0–100)
* keyword gaps
* improvements

Resume:
{{resume_text}}
Job Description:
{{job_description}}

---

### Job Match Prompt

Compare resume with job description.

Return:

* match_percentage
* matching_skills
* missing_skills
* hiring_probability
* improvement_suggestions

---

### Interview Question Generator

Generate:

* 5 technical questions
* 3 system design questions
* 2 behavioral questions

Difficulty: Medium-Hard.

---

### Interview Evaluator

Evaluate answer and return:

* score (0–10)
* strengths
* missing_points
* ideal_answer
* improvement_tip

Question:
{{question}}
Answer:
{{answer}}

---

### Final Report Generator

Generate final evaluation including:

* overall_score
* hire_recommendation
* strengths
* weaknesses
* 30_day_learning_plan

Transcript:
{{conversation}}

---

## 8. UI Pages

* Landing Page
* Dashboard
* Resume Upload
* Resume Analysis View
* Job Match Page
* Interview Chat Page
* Report Page

---

## 9. UX Requirements

* Clean modern SaaS UI
* Dark/light mode
* Loading states
* Streaming AI typing effect
* Error handling

---

## 10. Folder Structure

/app
/components
/lib
/api
/prisma
/hooks
/types
/styles

---

## 11. Environment Variables

OPENAI_API_KEY=
DATABASE_URL=
JWT_SECRET=

---

## 12. Deployment Requirements

Frontend:

* Vercel

Backend:

* Vercel serverless OR Railway

Database:

* Supabase PostgreSQL

---

## 13. README Requirements (Auto-generate)

Include:

* Architecture diagram
* Feature explanation
* Setup instructions
* Screenshots placeholders
* Prompt engineering explanation

---

## 14. Advanced Features (Optional but Preferred)

* Streaming AI responses
* Conversation memory
* Resume version comparison
* PDF report export
* Role-based interview modes

---

## 15. Success Criteria

Application must:

* Run locally via npm install + npm run dev
* Support multiple users
* Persist interview history
* Provide structured AI outputs
* Be production deployable

---

END OF SPECIFICATION
