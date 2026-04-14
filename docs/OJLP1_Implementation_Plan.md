# OJLP-1 Platform — Implementation Plan
**Project:** ojlp-learn (working name)  
**Scope:** OJLP-1 only (18 lessons) with AI integration via OpenAI  
**Target developer:** Pascal Burume  
**Timeline:** 5 sprints × 1 week = 5 weeks to MVP

---

## 0. Pre-flight Checklist

Before writing any code, resolve these three blockers:

- [ ] **Retrieve missing Lesson 14** — request `X_L14.md` from The Japan Foundation or your course provider
- [ ] **Collect lesson images** — gather the `images/pdf_image_*.png` files referenced in the markdown (or decide to strip image refs for MVP)
- [ ] **Clean the markdown** — run a normalization script to fix broken Japanese text (characters split across lines)

I have included a cleanup script in Sprint 1 below.

---

## 1. Tech Stack (Locked-In)

| Layer | Choice | Why |
|---|---|---|
| Framework | **Next.js 14** (App Router) | Full-stack, streaming, API routes, easy Vercel deploy |
| Language | **TypeScript** | Type safety for lesson/progress data |
| Styling | **Tailwind CSS** + **shadcn/ui** | Fast UI, Japanese-aware fonts |
| Database | **PostgreSQL** via **Supabase** | Free tier, built-in auth, row-level security |
| ORM | **Prisma** | Type-safe queries |
| Auth | **Supabase Auth** (magic links) | No password management for users |
| AI | **OpenAI SDK** (`gpt-4o-mini` + `whisper-1`) | `gpt-4o-mini` is 20x cheaper than `gpt-4o`, good enough for beginner Japanese |
| PDF | **@react-pdf/renderer** | Certificates (Phase 2) |
| Hosting | **Vercel** | Zero-config for Next.js |
| Fonts | **Noto Sans JP** via `next/font/google` | Proper Japanese rendering |
| State | **Zustand** | Lightweight progress tracking |

**Cost estimate for MVP (personal use):** $0/month (all free tiers) + ~$2–5/month OpenAI usage.

---

## 2. Project Structure

```
ojlp-learn/
├── app/
│   ├── layout.tsx
│   ├── page.tsx                    # Landing / dashboard redirect
│   ├── (auth)/
│   │   ├── login/page.tsx
│   │   └── callback/route.ts
│   ├── dashboard/page.tsx          # Progress hub
│   ├── lessons/
│   │   ├── page.tsx                # Lesson grid (1–18)
│   │   └── [id]/page.tsx           # Individual lesson viewer
│   ├── tutor/page.tsx              # AI chatbot
│   ├── quiz/[lessonId]/page.tsx    # AI-generated quiz
│   ├── speaking/page.tsx           # Speaking practice
│   ├── test/page.tsx               # ClassMarker test gateway
│   └── api/
│       ├── ai/
│       │   ├── chat/route.ts
│       │   ├── quiz/route.ts
│       │   ├── speaking/route.ts
│       │   └── feedback/route.ts
│       └── progress/route.ts
├── content/
│   └── lessons/                    # 18 cleaned .md files
│       ├── L01.md
│       ├── L02.md
│       └── ...L18.md
├── components/
│   ├── LessonCard.tsx
│   ├── LessonViewer.tsx
│   ├── ProgressBar.tsx
│   ├── AITutorChat.tsx
│   ├── QuizPlayer.tsx
│   ├── SpeakingRecorder.tsx
│   └── ui/                         # shadcn components
├── lib/
│   ├── openai.ts
│   ├── supabase.ts
│   ├── prisma.ts
│   ├── lessons.ts                  # Lesson loading & parsing
│   └── prompts.ts                  # System prompts for AI
├── prisma/
│   └── schema.prisma
├── scripts/
│   └── clean-lessons.ts            # One-time markdown cleanup
├── public/
│   └── audio/                      # (Optional) lesson audio files
├── .env.local
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

---

## 3. Database Schema (Prisma)

```prisma
// prisma/schema.prisma
generator client { provider = "prisma-client-js" }
datasource db { provider = "postgresql"; url = env("DATABASE_URL") }

model User {
  id               String           @id @default(cuid())
  email            String           @unique
  name             String?
  level            String           @default("OJLP-1")
  createdAt        DateTime         @default(now())
  lessonProgress   LessonProgress[]
  chatMessages     ChatMessage[]
  quizResults      QuizResult[]
  speakingAttempts SpeakingAttempt[]
  testStatus       TestStatus?
}

model LessonProgress {
  id          String   @id @default(cuid())
  userId      String
  lessonId    String   // "L01" .. "L18"
  completed   Boolean  @default(false)
  completedAt DateTime?
  user        User     @relation(fields: [userId], references: [id])
  @@unique([userId, lessonId])
}

model ChatMessage {
  id        String   @id @default(cuid())
  userId    String
  role      String   // "user" | "assistant"
  content   String   @db.Text
  lessonId  String?  // optional context
  createdAt DateTime @default(now())
  user      User     @relation(fields: [userId], references: [id])
}

model QuizResult {
  id         String   @id @default(cuid())
  userId     String
  lessonId   String
  score      Int      // 0–100
  answers    Json     // array of {question, selected, correct}
  createdAt  DateTime @default(now())
  user       User     @relation(fields: [userId], references: [id])
}

model SpeakingAttempt {
  id          String   @id @default(cuid())
  userId      String
  lessonId    String?
  transcript  String   @db.Text
  feedback    String   @db.Text
  audioUrl    String?
  createdAt   DateTime @default(now())
  user        User     @relation(fields: [userId], references: [id])
}

model TestStatus {
  id             String   @id @default(cuid())
  userId         String   @unique
  writtenDone    Boolean  @default(false)
  speakingDone   Boolean  @default(false)
  certificateUrl String?
  user           User     @relation(fields: [userId], references: [id])
}
```

---

## 4. Sprint-by-Sprint Plan

### Sprint 1 — Foundation & Lesson Viewer (Week 1)

**Goal:** Users can log in and read all 18 lessons with clean Japanese rendering.

**Day 1 — Project setup**
```bash
npx create-next-app@latest ojlp-learn --typescript --tailwind --app --use-npm
cd ojlp-learn
npm install @prisma/client prisma @supabase/supabase-js @supabase/ssr \
  openai react-markdown remark-gfm gray-matter zustand \
  lucide-react clsx tailwind-merge
npx shadcn-ui@latest init
npx shadcn-ui@latest add button card progress tabs dialog textarea
npx prisma init
```

Add to `.env.local`:
```env
DATABASE_URL="postgresql://..."
NEXT_PUBLIC_SUPABASE_URL="https://...supabase.co"
NEXT_PUBLIC_SUPABASE_ANON_KEY="..."
OPENAI_API_KEY="sk-..."
```

**Day 2 — Clean lesson markdown**

Create `scripts/clean-lessons.ts`:
```typescript
import fs from "fs";
import path from "path";

const SRC = "../OLJPT Md formats";
const DST = "./content/lessons";

const files = fs.readdirSync(SRC).filter(f => f.match(/^X_L\d+\.md$/));

for (const f of files) {
  const id = f.match(/L(\d+)/)![1].padStart(2, "0");
  const raw = fs.readFileSync(path.join(SRC, f), "utf8");

  // Re-join Japanese character fragments that PDF extraction split
  // Heuristic: single-CJK-char lines between CJK lines should be joined
  const lines = raw.split("\n");
  const cleaned: string[] = [];
  let buffer = "";
  
  for (const line of lines) {
    const t = line.trim();
    // If short line of only CJK chars, buffer and continue
    if (/^[\u3040-\u30FF\u4E00-\u9FFF]{1,3}$/.test(t)) {
      buffer += t;
    } else {
      if (buffer) { cleaned.push(buffer); buffer = ""; }
      cleaned.push(line);
    }
  }
  if (buffer) cleaned.push(buffer);

  const body = cleaned.join("\n");
  const frontmatter = `---\nid: L${id}\ntitle: Lesson ${id}\n---\n\n`;
  fs.writeFileSync(path.join(DST, `L${id}.md`), frontmatter + body);
}
console.log("Cleaned", files.length, "lessons");
```

Run once: `npx tsx scripts/clean-lessons.ts`

**Day 3 — Supabase auth**

`lib/supabase.ts`:
```typescript
import { createBrowserClient } from "@supabase/ssr";
export const supabase = createBrowserClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);
```

Build magic-link login page — single form field (email) → Supabase sends email → callback route exchanges code for session.

**Day 4–5 — Lesson viewer**

`lib/lessons.ts`:
```typescript
import fs from "fs";
import path from "path";
import matter from "gray-matter";

export function getAllLessons() {
  const dir = path.join(process.cwd(), "content/lessons");
  return fs.readdirSync(dir)
    .filter(f => f.endsWith(".md"))
    .map(f => {
      const { data, content } = matter(fs.readFileSync(path.join(dir, f), "utf8"));
      return { ...data, content, slug: f.replace(".md", "") };
    })
    .sort((a, b) => a.id.localeCompare(b.id));
}

export function getLesson(id: string) {
  const all = getAllLessons();
  return all.find(l => l.id === id);
}
```

`app/lessons/[id]/page.tsx`:
```tsx
import ReactMarkdown from "react-markdown";
import { getLesson } from "@/lib/lessons";
import { Noto_Sans_JP } from "next/font/google";

const notoJP = Noto_Sans_JP({ subsets: ["latin"], weight: ["400", "700"] });

export default function LessonPage({ params }: { params: { id: string } }) {
  const lesson = getLesson(params.id);
  return (
    <article className={`prose max-w-3xl mx-auto p-6 ${notoJP.className}`}>
      <h1>{lesson.title}</h1>
      <ReactMarkdown>{lesson.content}</ReactMarkdown>
    </article>
  );
}
```

**Sprint 1 Deliverable:** Logged-in user can browse `/lessons`, open any of 18 lessons, and read content.

---

### Sprint 2 — Progress Tracking & Dashboard (Week 2)

**Goal:** Users can mark lessons complete, see progress at a glance.

**Day 1 — Prisma setup & migrations**
```bash
npx prisma migrate dev --name init
npx prisma generate
```

**Day 2 — Progress API**

`app/api/progress/route.ts`:
```typescript
import { prisma } from "@/lib/prisma";
import { getUser } from "@/lib/auth";

export async function GET() {
  const user = await getUser();
  const progress = await prisma.lessonProgress.findMany({ where: { userId: user.id } });
  return Response.json(progress);
}

export async function POST(req: Request) {
  const user = await getUser();
  const { lessonId, completed } = await req.json();
  const result = await prisma.lessonProgress.upsert({
    where: { userId_lessonId: { userId: user.id, lessonId } },
    create: { userId: user.id, lessonId, completed, completedAt: completed ? new Date() : null },
    update: { completed, completedAt: completed ? new Date() : null },
  });
  return Response.json(result);
}
```

**Day 3 — Dashboard UI**

`app/dashboard/page.tsx` — displays:
- Progress ring: X/18 lessons
- Next recommended lesson
- Two test cards: Written ✓/⬜ and Speaking ✓/⬜
- Quick action buttons: Continue Learning, AI Tutor, Quiz Me

**Day 4 — Lesson grid with progress badges**

`app/lessons/page.tsx` — card grid of all 18 lessons, completed ones show a check badge.

**Day 5 — Mark-complete button inside lesson page**

At the bottom of each lesson add a "Mark lesson complete" button that POSTs to `/api/progress`.

**Sprint 2 Deliverable:** Functional learning tracker across all 18 lessons.

---

### Sprint 3 — AI Tutor Chat & Quiz Generator (Week 3)

**Goal:** AI features 1 (tutor) and 3 (quiz) work end to end.

**Day 1 — OpenAI client & prompts**

`lib/openai.ts`:
```typescript
import OpenAI from "openai";
export const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
```

`lib/prompts.ts`:
```typescript
export const TUTOR_SYSTEM = `
You are a warm, patient Japanese tutor for the OJLP-1 beginner course 
(Hajimete no Nihongo). The learner has completed about 16 of 18 lessons 
covering greetings, self-introduction, numbers, locations, transportation, 
food, instructions, invitations, hobbies, and housing.

Rules:
- Answer in English by default; include Japanese examples with romaji AND kana
- Keep responses concise (3-6 sentences) unless the learner asks for more
- Reference the specific lesson number when relevant (e.g. "In Lesson 10 you learned て-form + ください")
- Stay within OJLP-1 vocabulary; avoid JLPT N3+ kanji
- Be encouraging
`;

export const QUIZ_SYSTEM = `
You generate multiple-choice quiz questions for beginner Japanese learners.
Output strictly as JSON: {"questions":[{"q":"...","options":["A","B","C","D"],"answer":"A","explanation":"..."}]}
Use hiragana and basic kanji only. Mix vocabulary recall, grammar patterns, and situational use.
`;
```

**Day 2 — AI Tutor streaming route**

`app/api/ai/chat/route.ts`:
```typescript
import { openai } from "@/lib/openai";
import { TUTOR_SYSTEM } from "@/lib/prompts";
import { prisma } from "@/lib/prisma";
import { getUser } from "@/lib/auth";

export async function POST(req: Request) {
  const user = await getUser();
  const { messages, lessonId } = await req.json();

  // Save user message
  const last = messages[messages.length - 1];
  await prisma.chatMessage.create({
    data: { userId: user.id, role: "user", content: last.content, lessonId }
  });

  const stream = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    stream: true,
    messages: [{ role: "system", content: TUTOR_SYSTEM }, ...messages],
  });

  const encoder = new TextEncoder();
  let full = "";
  const readable = new ReadableStream({
    async start(controller) {
      for await (const chunk of stream) {
        const delta = chunk.choices[0]?.delta?.content ?? "";
        full += delta;
        controller.enqueue(encoder.encode(delta));
      }
      await prisma.chatMessage.create({
        data: { userId: user.id, role: "assistant", content: full, lessonId }
      });
      controller.close();
    },
  });
  return new Response(readable);
}
```

**Day 3 — Chat UI** — `components/AITutorChat.tsx` with streaming response display. Include quick-start prompts: "Explain て-form", "Test me on greetings", "How do I order food?".

**Day 4 — Quiz generator route**

`app/api/ai/quiz/route.ts`:
```typescript
import { openai } from "@/lib/openai";
import { QUIZ_SYSTEM } from "@/lib/prompts";
import { getLesson } from "@/lib/lessons";

export async function POST(req: Request) {
  const { lessonId, count = 5 } = await req.json();
  const lesson = getLesson(lessonId);

  const res = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    response_format: { type: "json_object" },
    messages: [
      { role: "system", content: QUIZ_SYSTEM },
      { role: "user", content: `Generate ${count} quiz questions from this lesson:\n\n${lesson.content.slice(0, 3000)}` }
    ],
  });
  return Response.json(JSON.parse(res.choices[0].message.content!));
}
```

**Day 5 — Quiz UI** — `app/quiz/[lessonId]/page.tsx`:
- Fetches questions on page load
- Presents one question at a time
- Shows immediate feedback (correct/incorrect + explanation)
- Saves final score via `/api/quiz-results`

**Sprint 3 Deliverable:** AI tutor chat + per-lesson AI quizzes working.

---

### Sprint 4 — Speaking Practice & Progress Feedback (Week 4)

**Goal:** AI features 2 (speaking) and 4 (feedback) complete.

**Day 1–2 — Speaking route**

`app/api/ai/speaking/route.ts`:
```typescript
import { openai } from "@/lib/openai";

export async function POST(req: Request) {
  const form = await req.formData();
  const audio = form.get("audio") as File;
  const targetPhrase = form.get("target") as string;

  // 1. Transcribe
  const transcription = await openai.audio.transcriptions.create({
    file: audio,
    model: "whisper-1",
    language: "ja",
  });

  // 2. Feedback
  const feedback = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [{
      role: "user",
      content: `Target phrase: "${targetPhrase}"
Learner said: "${transcription.text}"
Give brief feedback (3 sentences max) on accuracy and natural pronunciation 
for a beginner. Be encouraging. Include the target phrase in kana + romaji.`
    }]
  });

  return Response.json({
    transcript: transcription.text,
    feedback: feedback.choices[0].message.content
  });
}
```

**Day 3 — Speaking UI** — `components/SpeakingRecorder.tsx` uses browser `MediaRecorder` API:
```typescript
const mediaRecorder = new MediaRecorder(stream);
const chunks: Blob[] = [];
mediaRecorder.ondataavailable = e => chunks.push(e.data);
mediaRecorder.onstop = async () => {
  const blob = new Blob(chunks, { type: "audio/webm" });
  const fd = new FormData();
  fd.append("audio", blob, "audio.webm");
  fd.append("target", targetPhrase);
  const res = await fetch("/api/ai/speaking", { method: "POST", body: fd });
  setResult(await res.json());
};
```

Include a library of target phrases from L01 (greetings), L03 (self-intro), L12 (ordering food).

**Day 4 — Progress feedback route**

`app/api/ai/feedback/route.ts`:
```typescript
import { openai } from "@/lib/openai";
import { prisma } from "@/lib/prisma";
import { getUser } from "@/lib/auth";

export async function GET() {
  const user = await getUser();
  const [progress, quizzes] = await Promise.all([
    prisma.lessonProgress.findMany({ where: { userId: user.id } }),
    prisma.quizResult.findMany({ where: { userId: user.id }, orderBy: { createdAt: "desc" }, take: 10 })
  ]);

  const summary = {
    completed: progress.filter(p => p.completed).map(p => p.lessonId),
    recentScores: quizzes.map(q => ({ lesson: q.lessonId, score: q.score }))
  };

  const res = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [{
      role: "user",
      content: `OJLP-1 learner progress:
Completed lessons: ${summary.completed.join(", ")}
Recent quiz scores: ${JSON.stringify(summary.recentScores)}
Total lessons in course: 18

Write a short (4-6 sentence) personalized study plan:
- What they're doing well
- Specific weak area to review (reference lesson numbers)
- What to focus on next
Be warm and encouraging.`
    }]
  });

  return Response.json({ feedback: res.choices[0].message.content });
}
```

**Day 5 — Feedback card on dashboard** — shows AI-generated study recommendation, refreshable.

**Sprint 4 Deliverable:** All four AI features live.

---

### Sprint 5 — Tests, Certificate, Polish & Deploy (Week 5)

**Day 1 — Test hub page**

`app/test/page.tsx`:
```tsx
export default function TestPage() {
  return (
    <div className="max-w-2xl mx-auto p-6 space-y-4">
      <h1 className="text-3xl font-bold">OJLP-1 Final Tests</h1>
      
      <Card>
        <CardHeader>Written Test</CardHeader>
        <CardContent>
          Complete the official OJLP-1 written test on ClassMarker.
        </CardContent>
        <CardFooter>
          <Button asChild>
            <a href="https://www.classmarker.com/online-test/start/?quiz=qa9636c9de520476" 
               target="_blank" rel="noopener">
              Start Written Test →
            </a>
          </Button>
          <Button variant="outline" onClick={markWrittenDone}>
            Mark as Completed
          </Button>
        </CardFooter>
      </Card>

      <Card>
        <CardHeader>Speaking Test</CardHeader>
        <CardContent>Book your speaking test slot.</CardContent>
        <CardFooter>
          <Button asChild>
            <a href="/speaking/reserve">Book Speaking Test →</a>
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
```

**Day 2 — Certificate generation**
```bash
npm install @react-pdf/renderer
```

`components/Certificate.tsx` — A4 landscape PDF with user name, course name, date, signature line. Trigger download from dashboard once `writtenDone && speakingDone`.

**Day 3 — Polish**
- Mobile responsive pass (test on actual phone)
- Loading states (skeleton UI)
- Error boundaries
- Empty states ("No progress yet — start Lesson 1!")

**Day 4 — Testing**
- Write end-to-end flow test: signup → read L01 → mark complete → take AI quiz → chat with tutor → speaking practice → get feedback
- Fix bugs

**Day 5 — Deploy**
```bash
vercel link
vercel env add OPENAI_API_KEY
vercel env add DATABASE_URL
vercel env add NEXT_PUBLIC_SUPABASE_URL
vercel env add NEXT_PUBLIC_SUPABASE_ANON_KEY
vercel --prod
npx prisma migrate deploy
```

**Sprint 5 Deliverable:** Deployed MVP at `ojlp-learn.vercel.app`.

---

## 5. Testing Checklist (Before Launch)

| Feature | Check |
|---|---|
| Login via magic link | ✓ Email arrives, clicking link logs you in |
| Read each of 18 lessons | ✓ Japanese text renders, no broken characters |
| Mark lessons complete | ✓ Progress bar updates, persists after refresh |
| AI tutor streaming chat | ✓ Response streams word-by-word |
| AI quiz generation | ✓ 5 questions generated, scoring works |
| Speaking recorder | ✓ Browser mic permission, audio uploads, feedback appears |
| AI progress feedback | ✓ Personalized, references your actual completed lessons |
| ClassMarker test link opens | ✓ New tab, no CORS issues |
| Certificate download | ✓ PDF downloads with correct name & date |
| Mobile layout | ✓ Usable on phone screen |

---

## 6. Cost & Performance Budget

**OpenAI per session estimate (single user, 1 study session):**
- 10 tutor messages × ~500 tokens = ~$0.003
- 1 quiz generation × ~1500 tokens = ~$0.001
- 1 speaking attempt (Whisper 30s + feedback) = ~$0.005
- 1 progress feedback = ~$0.001
- **Total per session: ~$0.01**

At 30 study sessions/month = **~$0.30/month personal usage**.

**Vercel / Supabase:** Free tier is sufficient for personal project (100 GB bandwidth, 500 MB DB).

---

## 7. Stretch Goals (Post-MVP)

These are nice-to-haves for after you pass the OJLP-1 test:

1. **Audio playback** — add MP3 files from the lesson dialogs (01-01, 01-02, etc.)
2. **Hiragana drill mode** — dedicated flashcard module for L01's writing section
3. **Kanji furigana** — auto-add readings above kanji using `kuroshiro` library
4. **Spaced repetition** — SRS algorithm for vocabulary review
5. **Streak tracker** — daily study streak counter for motivation
6. **Export chat history** — download your tutor conversations as study notes
7. **Add OJLP-2** — once L01–L18 content is solid, duplicate the structure for the next level
8. **Mobile app** — wrap with Capacitor for iOS/Android

---

## 8. Git & Workflow

**Recommended branch flow:**
- `main` — production (auto-deploys to Vercel)
- `dev` — integration branch
- `feat/<sprint-name>` — feature branches per sprint

**Commit cadence:** commit after each working feature (don't batch a whole sprint).

**Protect yourself:** enable Vercel preview deploys on every PR so you can click-test before merging.

---

## 9. Immediate Next Actions (Your Monday)

1. Find and save `X_L14.md` to the folder
2. Create a new GitHub repo named `ojlp-learn`
3. Sign up for Supabase (free) and create a project
4. Get an OpenAI API key at `platform.openai.com`
5. Run the `npx create-next-app` command from Sprint 1 Day 1
6. Commit & push the empty scaffold
7. Start with Sprint 1 Day 2: write the lesson cleanup script

Once the scaffold is up, tell me and I'll help you write the first real component.

---

*Implementation plan prepared for Pascal Burume — April 2026*
