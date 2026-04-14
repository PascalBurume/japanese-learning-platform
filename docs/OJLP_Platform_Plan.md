# OJLP Learning Platform — Implementation Plan
**Target:** Japanese Language Learning Web App with AI Integration  
**Stack:** Next.js · TypeScript · Tailwind CSS · PostgreSQL · OpenAI API  
**Builder level:** Developer

---

## Overview

You will build a full-stack web application that:
- Displays your 18+ OJLP lesson markdown files as interactive study content
- Tracks learner progress across 20 lessons
- Links to ClassMarker written tests (OJLP 1–7, JLPT N4–N1)
- Manages speaking test reservations
- Issues PDF certificates upon completion
- Integrates four AI-powered features via the OpenAI API

---

## Phase 1 — Project Foundation

### 1.1 Tech Stack Setup
```
Next.js 14 (App Router)
TypeScript
Tailwind CSS + shadcn/ui
PostgreSQL (via Supabase or Neon — free tiers available)
Prisma ORM
NextAuth.js (authentication)
OpenAI Node SDK
```

### 1.2 Project Initialization
```bash
npx create-next-app@latest ojlp-platform --typescript --tailwind --app
cd ojlp-platform
npm install @prisma/client prisma next-auth openai
npm install @radix-ui/react-* lucide-react
npx prisma init
```

### 1.3 Database Schema (Prisma)
```prisma
model User {
  id            String    @id @default(cuid())
  name          String
  email         String    @unique
  level         String    @default("OJLP-1") // OJLP-1 to OJLP-7, N4-N5, N3-N1
  lessonsCompleted Int    @default(0)
  writtenTestDone  Boolean @default(false)
  speakingTestDone Boolean @default(false)
  certificateUrl   String?
  createdAt     DateTime  @default(now())
  sessions      Session[]
  progress      LessonProgress[]
  chatHistory   ChatMessage[]
}

model LessonProgress {
  id        String  @id @default(cuid())
  userId    String
  lessonId  String  // e.g. "L01", "L02"
  completed Boolean @default(false)
  score     Int?
  completedAt DateTime?
  user      User    @relation(fields: [userId], references: [id])
}

model ChatMessage {
  id        String   @id @default(cuid())
  userId    String
  role      String   // "user" | "assistant"
  content   String
  createdAt DateTime @default(now())
  user      User     @relation(fields: [userId], references: [id])
}

model SpeakingReservation {
  id          String   @id @default(cuid())
  userId      String
  preferredDate DateTime
  timeSlot    String
  status      String   @default("pending") // pending | confirmed | completed
  createdAt   DateTime @default(now())
}
```

---

## Phase 2 — Core Platform (Lessons & Progress)

### 2.1 File Structure
```
/app
  /dashboard          → Main learner dashboard
  /lessons            → Lesson list
  /lessons/[slug]     → Individual lesson viewer
  /tests              → Test hub (OJLP + JLPT links)
  /speaking           → Speaking test reservation form
  /certificate        → Certificate display & download
  /ai                 → AI tools (tutor, quiz, feedback)
/content
  /lessons            → Your existing X_L01.md … X_L18.md files
/lib
  openai.ts           → OpenAI client config
  db.ts               → Prisma client
  certificates.ts     → PDF generation logic
/components
  LessonCard.tsx
  ProgressBar.tsx
  AITutor.tsx
  QuizGenerator.tsx
  SpeakingPractice.tsx
```

### 2.2 Lesson Viewer
- Parse your `.md` files using `gray-matter` + `react-markdown`
- Render Japanese text with `next/font` (Noto Sans JP)
- Add furigana support using `kuroshiro` library
- Track "Mark as Complete" per lesson per user

### 2.3 Progress Dashboard
- Visual progress bar: **X / 20 lessons completed**
- Checklist: Written Test ✓ / Speaking Test ✓
- Unlock certificate button when both tests are done
- Level selector (OJLP 1–7 or JLPT track)

### 2.4 Test Hub Page
Each level card shows:
- Level name and description
- Direct link to ClassMarker test
- Status badge (Not started / In progress / Completed)

```
OJLP Tests:
- OJLP-1 → https://www.classmarker.com/online-test/start/?quiz=qa9636c9de520476
- OJLP-2 → https://www.classmarker.com/online-test/start/?quiz=dm9636ca69761169
- OJLP-3 → https://www.classmarker.com/online-test/start/?quiz=eym636ca7726727f
- OJLP-4 → https://www.classmarker.com/online-test/start/?quiz=xhv636ca8003d317
- OJLP-5 → https://www.classmarker.com/online-test/start/?quiz=mjk636ca85b0818c
- OJLP-6 → https://www.classmarker.com/online-test/start/?quiz=x4b636ca8909cab4
- OJLP-7 → https://www.classmarker.com/online-test/start/?quiz=day636ca8b79f772

JLPT Tests:
- N4–N5  → https://www.classmarker.com/online-test/start/?quiz=74f636cabb03a4f2
- N3–N1  → https://www.classmarker.com/online-test/start/?quiz=qqh636cac5d5bb29
```

### 2.5 Speaking Test Reservation Form
Simple form fields:
- Preferred date (date picker)
- Preferred time slot (dropdown)
- Additional notes (optional)
Saves to `SpeakingReservation` table, sends confirmation email via Resend or Nodemailer.

---

## Phase 3 — OpenAI AI Integration

### 3.1 Environment Setup
```env
OPENAI_API_KEY=sk-...
```

### 3.2 Feature 1 — AI Tutor / Chatbot
**What it does:** Answers Japanese grammar and vocabulary questions in context of the OJLP lessons.

**API:** `gpt-4o`

**System prompt:**
```
You are a Japanese language tutor for the OJLP (Online Japanese Language Program). 
The learner is at beginner level. Answer questions clearly in English with Japanese examples. 
Use romaji alongside hiragana/katakana when helpful. Keep answers concise and encouraging.
```

**Route:** `POST /api/ai/chat`
```typescript
// app/api/ai/chat/route.ts
import OpenAI from "openai";
const openai = new OpenAI();

export async function POST(req: Request) {
  const { messages, userId } = await req.json();
  const stream = openai.beta.chat.completions.stream({
    model: "gpt-4o",
    messages: [
      { role: "system", content: SYSTEM_PROMPT },
      ...messages
    ],
  });
  return stream.toReadableStream(); // Streaming response
}
```

**UI:** Chat panel on the right side of each lesson page with conversation history saved to DB.

---

### 3.3 Feature 2 — Speaking Practice (Speech → AI Feedback)
**What it does:** Learner records themselves speaking Japanese → AI transcribes and gives pronunciation + grammar feedback.

**APIs:** 
- `whisper-1` for transcription
- `gpt-4o` for feedback

**Route:** `POST /api/ai/speaking`
```typescript
export async function POST(req: Request) {
  const formData = await req.formData();
  const audioFile = formData.get("audio") as File;

  // Step 1: Transcribe with Whisper
  const transcription = await openai.audio.transcriptions.create({
    file: audioFile,
    model: "whisper-1",
    language: "ja",
  });

  // Step 2: Get feedback with GPT-4o
  const feedback = await openai.chat.completions.create({
    model: "gpt-4o",
    messages: [{
      role: "user",
      content: `The learner said: "${transcription.text}". 
      Give brief pronunciation and grammar feedback for a Japanese beginner.`
    }]
  });

  return Response.json({ 
    transcript: transcription.text, 
    feedback: feedback.choices[0].message.content 
  });
}
```

**UI:** Record button in speaking practice page → show transcript + feedback card.

---

### 3.4 Feature 3 — AI Quiz Generator
**What it does:** Generates personalized practice questions based on the current lesson content.

**API:** `gpt-4o` with structured output (JSON mode)

**Route:** `POST /api/ai/quiz`
```typescript
export async function POST(req: Request) {
  const { lessonContent, level, questionCount = 5 } = await req.json();

  const completion = await openai.chat.completions.create({
    model: "gpt-4o",
    response_format: { type: "json_object" },
    messages: [{
      role: "user",
      content: `Based on this OJLP lesson content:
      ${lessonContent}
      
      Generate ${questionCount} multiple-choice quiz questions for a ${level} Japanese learner.
      Return JSON: { questions: [{ question, options: [A,B,C,D], answer, explanation }] }`
    }]
  });

  return Response.json(JSON.parse(completion.choices[0].message.content));
}
```

**UI:** "Generate Quiz" button at the bottom of each lesson → interactive quiz with score at the end.

---

### 3.5 Feature 4 — Progress Feedback & Study Recommendations
**What it does:** After each quiz/test, AI analyzes results and tells the learner what to focus on next.

**API:** `gpt-4o`

**Route:** `POST /api/ai/feedback`
```typescript
export async function POST(req: Request) {
  const { quizResults, completedLessons, level } = await req.json();

  const analysis = await openai.chat.completions.create({
    model: "gpt-4o",
    messages: [{
      role: "user",
      content: `OJLP learner at ${level} completed these quiz results: ${JSON.stringify(quizResults)}.
      Lessons completed: ${completedLessons}/20.
      
      Give a short personalized study plan: what they did well, what to review, and 
      which lesson to focus on next. Be encouraging and specific.`
    }]
  });

  return Response.json({ feedback: analysis.choices[0].message.content });
}
```

**UI:** "Get AI Feedback" card on the dashboard after test completion.

---

## Phase 4 — Certificate Generation

### 4.1 Trigger Condition
Certificate is issued when **both** conditions are true:
- `writtenTestDone === true`
- `speakingTestDone === true` (or all 20 lessons completed)

### 4.2 PDF Generation
```bash
npm install @react-pdf/renderer
```

```typescript
// components/Certificate.tsx
import { Document, Page, Text, Image, StyleSheet } from '@react-pdf/renderer';

export const Certificate = ({ name, level, date }) => (
  <Document>
    <Page size="A4" orientation="landscape" style={styles.page}>
      <Text style={styles.title}>Certificate of Completion</Text>
      <Text style={styles.body}>This certifies that</Text>
      <Text style={styles.name}>{name}</Text>
      <Text style={styles.body}>has successfully completed</Text>
      <Text style={styles.course}>OJLP {level} — Japanese Language Course</Text>
      <Text style={styles.date}>{date}</Text>
    </Page>
  </Document>
);
```

**Route:** `GET /api/certificate/[userId]` → streams PDF download

---

## Phase 5 — Deployment

### 5.1 Recommended Stack
| Service | Purpose | Cost |
|---|---|---|
| Vercel | Next.js hosting | Free tier |
| Supabase | PostgreSQL + Auth | Free tier |
| Cloudflare R2 | Audio file storage | Free tier |
| Resend | Email (confirmations) | Free tier |
| OpenAI API | AI features | Pay-per-use |

### 5.2 Environment Variables
```env
DATABASE_URL=postgresql://...
NEXTAUTH_SECRET=...
NEXTAUTH_URL=https://your-domain.com
OPENAI_API_KEY=sk-...
RESEND_API_KEY=re_...
```

### 5.3 Deploy Commands
```bash
vercel --prod
npx prisma db push   # Push schema to production DB
```

---

## Development Timeline

| Week | Milestone |
|------|-----------|
| Week 1 | Project setup, auth, DB schema, lesson viewer |
| Week 2 | Dashboard, progress tracking, test hub page |
| Week 3 | AI Tutor + Quiz Generator integration |
| Week 4 | Speaking practice + Progress feedback AI |
| Week 5 | Speaking reservation, certificate generation |
| Week 6 | Polish, testing, deployment |

---

## Estimated OpenAI API Costs

| Feature | Model | Est. Cost per 100 users/month |
|---|---|---|
| AI Tutor chat | gpt-4o | ~$5–15 |
| Speaking feedback | whisper-1 + gpt-4o | ~$3–10 |
| Quiz generation | gpt-4o | ~$2–8 |
| Progress feedback | gpt-4o | ~$1–3 |
| **Total** | | **~$11–36/month** |

---

## Key npm Packages Summary

```bash
npm install openai                    # OpenAI SDK
npm install next-auth                 # Authentication
npm install @prisma/client prisma     # Database ORM
npm install react-markdown gray-matter # Markdown rendering
npm install @react-pdf/renderer       # Certificate PDF
npm install kuroshiro                 # Japanese furigana
npm install resend                    # Email notifications
npm install zustand                   # Client state management
npm install react-hook-form zod       # Forms + validation
```

---

*Plan generated for Pascal Burume — OJLP Learning Platform — April 2026*
