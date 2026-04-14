# OJLP Platform — Technical Blueprint

**Project:** `ojlp-learn`
**Author:** Pascal Burume
**Date:** April 2026
**Scope:** OJLP-1 MVP — 18 lessons, 4 AI features, 1 certification path
**Status:** Pre-implementation reference — read before writing any code

> This document is the single source of truth for all architectural decisions. Every significant choice is recorded here with its rationale. Implementation work begins only after all Pre-Flight Blockers (Section 8) are resolved.
> **Supersedes:** `OJLP_Platform_Plan.md`, `OJLP1_Course_Review.md`, `OJLP1_Implementation_Plan.md`

---

## Table of Contents

1. [Technology Stack](#1-technology-stack)
2. [System Architecture](#2-system-architecture)
3. [Core Entities & Data Model](#3-core-entities--data-model)
4. [Project Structure](#4-project-structure)
5. [User Flows](#5-user-flows)
6. [API Route Map](#6-api-route-map)
7. [Technical Risks & Tradeoffs](#7-technical-risks--tradeoffs)
8. [Pre-Flight Blockers](#8-pre-flight-blockers)
9. [Implementation Roadmap](#9-implementation-roadmap)

---

## 1. Technology Stack

| Layer | Technology | Version | Justification |
|---|---|---|---|
| Framework | **Next.js** (App Router) | 14.x | Full-stack SSR/SSG, per-route streaming for AI chat, zero-config Vercel integration |
| Language | **TypeScript** | 5.x | Compile-time safety over lesson data structures, API contracts, and Prisma-generated types |
| Styling | **Tailwind CSS + shadcn/ui** | 3.x / latest | Utility-first CSS; shadcn/ui provides accessible, composable primitives with no style override conflicts |
| Database | **PostgreSQL via Supabase** | 15.x | Relational model matches lesson–progress–user schema; free tier provides DB + Auth + RLS in one service |
| ORM | **Prisma** | 5.x | Auto-generates TypeScript types from schema; migration history is version-controlled |
| Authentication | **Supabase Auth** (magic links) | — | Passwordless flow removes credential management entirely; users need only an email address |
| AI — Text | **OpenAI gpt-4o-mini** | — | 20× cheaper than gpt-4o; sufficient quality for beginner Japanese grammar explanations and quiz generation |
| AI — Speech | **OpenAI whisper-1** | — | State-of-the-art Japanese speech recognition; `language: "ja"` parameter corrects beginner pronunciation biases |
| PDF Generation | **@react-pdf/renderer** | 3.x | Server-side React component renders to PDF stream; no headless browser required |
| Client State | **Zustand** | 4.x | Minimal footprint; no boilerplate; sufficient for progress state that doesn't need per-keystroke sync |
| Fonts | **Noto Sans JP** via `next/font` | — | Covers all hiragana, katakana, and common kanji; zero layout shift via CSS variable injection |
| Hosting | **Vercel** | — | Zero-config for Next.js; edge CDN; automatic preview deployments per pull request |
| Email | **Resend** | — | Transactional emails for magic link delivery and speaking test confirmation; free tier covers personal volume |
| Audio Storage | **Cloudflare R2** | — | S3-compatible; free egress; used for optional speaking practice audio file persistence |

### Key Tradeoff Decisions

| Decision | Chosen | Rejected | Reason |
|---|---|---|---|
| AI model quality vs. cost | gpt-4o-mini | gpt-4o | 20× cost reduction; beginner Japanese does not need GPT-4o reasoning depth |
| Auth method | Magic links | Passwords / OAuth | Eliminates password reset flow, credential storage, and OAuth app registration complexity |
| Lesson storage | File-system (.md) | Database CLOB | 18 static files load faster than DB queries; acceptable for MVP; migration path is clear |
| DB provider | Supabase | Neon / PlanetScale | Auth + DB in one provider reduces service count; built-in RLS makes authorization simpler |
| State management | Zustand | Redux / Jotai | Single store slice for lesson progress is too simple to justify Redux; Zustand has minimal boilerplate |

---

## 2. System Architecture

### Overview

The platform follows a **three-tier web architecture** deployed on Vercel. The client is a Next.js application that communicates exclusively through Next.js API routes — no direct database access from the browser. All OpenAI calls are proxied through the server layer so the API key is never exposed to the client.

```mermaid
graph TD
    subgraph Client["🌐 Browser — Client Tier"]
        C1["Dashboard"]
        C2["Lesson Viewer"]
        C3["AI Tutor Chat"]
        C4["Quiz Player"]
        C5["Speaking Recorder"]
        C6["Test Hub"]
    end

    subgraph Server["⚙️ Vercel — Server Tier (Next.js App Router)"]
        subgraph APIRoutes["API Routes"]
            R1["POST /api/ai/chat"]
            R2["POST /api/ai/quiz"]
            R3["POST /api/ai/speaking"]
            R4["GET /api/ai/feedback"]
            R5["GET+POST /api/progress"]
            R6["GET /api/certificate/userId"]
        end
        subgraph SharedLib["Shared Libraries"]
            L1["lib/openai.ts"]
            L2["lib/supabase.ts"]
            L3["lib/prisma.ts"]
            L4["lib/lessons.ts"]
            L5["lib/prompts.ts"]
        end
    end

    subgraph External["☁️ External Services"]
        DB[("Supabase\nPostgreSQL")]
        AUTH["Supabase Auth\n(Magic Links)"]
        AI["OpenAI API\ngpt-4o-mini + whisper-1"]
        CM["ClassMarker\n(External Tests)"]
        EMAIL["Resend\n(Email Delivery)"]
        CDN["Vercel CDN\n(Static Assets)"]
    end

    Client -->|"HTTP / fetch"| APIRoutes
    APIRoutes --> SharedLib
    SharedLib -->|"Prisma Client"| DB
    SharedLib -->|"OpenAI SDK"| AI
    AUTH -->|"Magic link email"| EMAIL
    AUTH -->|"Session cookie"| Client
    Client -->|"External link — new tab"| CM
    CDN -->|"JS / CSS bundles"| Client
    R6 -->|"PDF stream"| Client
```

### Tier Responsibilities

| Tier | Responsibility |
|---|---|
| **Client** | Renders UI, manages local UI state via Zustand, streams AI responses token-by-token, captures audio via MediaRecorder API |
| **Server** | Validates authenticated sessions, proxies all OpenAI calls (key never leaves server), reads lesson .md files from disk, writes progress to DB |
| **External** | Supabase handles persistent storage and passwordless auth; OpenAI provides AI capabilities; ClassMarker hosts formal assessments independently |

### Data Flow Summary

```mermaid
sequenceDiagram
    participant U as User Browser
    participant N as Next.js Server
    participant S as Supabase DB
    participant O as OpenAI API

    U->>N: GET /lessons/L01
    N->>N: lib/lessons.ts reads L01.md
    N-->>U: Server-rendered lesson page

    U->>N: POST /api/progress {lessonId: L01, completed: true}
    N->>S: prisma.lessonProgress.upsert(...)
    S-->>N: Updated record
    N-->>U: 200 OK

    U->>N: POST /api/ai/chat {messages}
    N->>O: gpt-4o-mini stream
    O-->>N: Token stream
    N-->>U: ReadableStream (tokens)
```

---

## 3. Core Entities & Data Model

### Entity Relationship Diagram

```mermaid
erDiagram
    User {
        string id PK
        string email UK
        string name
        string level
        datetime createdAt
    }
    LessonProgress {
        string id PK
        string userId FK
        string lessonId
        boolean completed
        datetime completedAt
    }
    ChatMessage {
        string id PK
        string userId FK
        string role
        text content
        string lessonId
        datetime createdAt
    }
    QuizResult {
        string id PK
        string userId FK
        string lessonId
        int score
        json answers
        datetime createdAt
    }
    SpeakingAttempt {
        string id PK
        string userId FK
        string lessonId
        text transcript
        text feedback
        string audioUrl
        datetime createdAt
    }
    TestStatus {
        string id PK
        string userId FK
        boolean writtenDone
        boolean speakingDone
        string certificateUrl
    }

    User ||--o{ LessonProgress : "tracks"
    User ||--o{ ChatMessage : "sends"
    User ||--o{ QuizResult : "attempts"
    User ||--o{ SpeakingAttempt : "records"
    User ||--o| TestStatus : "holds"
```

### Entity Field Reference

#### User
| Field | Type | Constraints | Description |
|---|---|---|---|
| `id` | String | PK, `cuid()` | Auto-generated unique identifier |
| `email` | String | UNIQUE, NOT NULL | Used for magic link auth; sourced from Supabase Auth |
| `name` | String | nullable | Display name shown on dashboard and certificate |
| `level` | String | default `"OJLP-1"` | Current course level; used to scope AI tutor context |
| `createdAt` | DateTime | default `now()` | Account creation timestamp |

#### LessonProgress
| Field | Type | Constraints | Description |
|---|---|---|---|
| `id` | String | PK, `cuid()` | Auto-generated |
| `userId` | String | FK → User | Owning user |
| `lessonId` | String | NOT NULL | Lesson identifier, e.g. `"L01"` through `"L18"` |
| `completed` | Boolean | default `false` | Whether lesson is marked done by user |
| `completedAt` | DateTime | nullable | Timestamp of first completion |

> **Composite unique constraint:** `@@unique([userId, lessonId])` — one progress record per user per lesson. Always use `upsert` on write, never `create`.

#### ChatMessage
| Field | Type | Constraints | Description |
|---|---|---|---|
| `id` | String | PK | Auto-generated |
| `userId` | String | FK → User | Message owner |
| `role` | String | `"user"` or `"assistant"` | OpenAI message role |
| `content` | Text | NOT NULL | Message body (may contain Japanese text) |
| `lessonId` | String | nullable | Lesson context if message was sent from a lesson page |
| `createdAt` | DateTime | default `now()` | Message timestamp for ordering conversation history |

#### QuizResult
| Field | Type | Constraints | Description |
|---|---|---|---|
| `id` | String | PK | Auto-generated |
| `userId` | String | FK → User | Owning user |
| `lessonId` | String | NOT NULL | Which lesson the quiz was generated for |
| `score` | Int | 0–100 | Percentage score (correct / total × 100) |
| `answers` | Json | NOT NULL | Array of `{question, selected, correct, explanation}` |
| `createdAt` | DateTime | default `now()` | Attempt timestamp used for progress feedback aggregation |

#### SpeakingAttempt
| Field | Type | Constraints | Description |
|---|---|---|---|
| `id` | String | PK | Auto-generated |
| `userId` | String | FK → User | Owning user |
| `lessonId` | String | nullable | Lesson context (which lesson's phrases were practiced) |
| `transcript` | Text | NOT NULL | Whisper transcription output in Japanese |
| `feedback` | Text | NOT NULL | GPT feedback text (pronunciation + grammar notes) |
| `audioUrl` | String | nullable | Cloudflare R2 URL if audio was persisted post-processing |
| `createdAt` | DateTime | default `now()` | Attempt timestamp |

#### TestStatus
| Field | Type | Constraints | Description |
|---|---|---|---|
| `id` | String | PK | Auto-generated |
| `userId` | String | FK → User, UNIQUE | One record per user — use `upsert` on write |
| `writtenDone` | Boolean | default `false` | ClassMarker OJLP-1 written test completed (manual flag) |
| `speakingDone` | Boolean | default `false` | Speaking test session completed (set by instructor) |
| `certificateUrl` | String | nullable | Supabase Storage or Cloudflare R2 URL once both tests pass |

---

## 4. Project Structure

```
ojlp-learn/
│
├── app/                              # Next.js App Router — all pages and API routes
│   ├── layout.tsx                    # Root layout: Noto Sans JP, global CSS, auth session provider
│   ├── page.tsx                      # Landing page — redirects to /dashboard if authenticated
│   ├── globals.css                   # Tailwind base + Japanese typography overrides
│   ├── (auth)/                       # Route group — no shared layout
│   │   ├── login/
│   │   │   └── page.tsx              # Magic link request form (single email field)
│   │   └── callback/
│   │       └── route.ts              # Supabase auth code → session exchange
│   ├── dashboard/
│   │   └── page.tsx                  # Progress hub: lesson ring, test cards, AI feedback card
│   ├── lessons/
│   │   ├── page.tsx                  # Lesson grid — 18 lesson cards with completion badges
│   │   └── [id]/
│   │       └── page.tsx              # Individual lesson viewer with AI tutor sidebar
│   ├── tutor/
│   │   └── page.tsx                  # Standalone full-page AI tutor chat
│   ├── quiz/
│   │   └── [lessonId]/
│   │       └── page.tsx              # Per-lesson AI quiz player
│   ├── speaking/
│   │   └── page.tsx                  # Speaking practice: phrase picker + recorder
│   ├── test/
│   │   └── page.tsx                  # Test hub: ClassMarker links + manual completion marking
│   └── api/                          # Server-only route handlers
│       ├── ai/
│       │   ├── chat/
│       │   │   └── route.ts          # Streaming AI tutor chat (gpt-4o-mini)
│       │   ├── quiz/
│       │   │   └── route.ts          # JSON-mode quiz generation from lesson content
│       │   ├── speaking/
│       │   │   └── route.ts          # whisper-1 transcription + GPT pronunciation feedback
│       │   └── feedback/
│       │       └── route.ts          # Personalised study plan generation
│       ├── progress/
│       │   └── route.ts              # GET all progress / POST update single lesson
│       └── certificate/
│           └── [userId]/
│               └── route.ts          # PDF certificate stream via @react-pdf/renderer
│
├── components/                       # Shared React components
│   ├── LessonCard.tsx                # Card: number, title, completion badge, topic chip
│   ├── LessonViewer.tsx              # Renders markdown with Japanese typography settings
│   ├── ProgressBar.tsx               # Animated ring/bar showing X/18 lessons complete
│   ├── AITutorChat.tsx               # Streaming chat UI with message history and quick prompts
│   ├── QuizPlayer.tsx                # Question-by-question quiz with score tally and explanations
│   ├── SpeakingRecorder.tsx          # MediaRecorder UI: record → stop → upload → show feedback
│   ├── Certificate.tsx               # @react-pdf/renderer document (A4 landscape)
│   └── ui/                           # shadcn/ui generated primitives (Button, Card, etc.)
│
├── lib/                              # Shared server-side utilities (no UI code)
│   ├── openai.ts                     # OpenAI SDK client singleton
│   ├── supabase.ts                   # Browser and server Supabase client factories
│   ├── prisma.ts                     # Prisma client singleton with dev hot-reload guard
│   ├── lessons.ts                    # File-system lesson loader: getAllLessons(), getLesson(id)
│   └── prompts.ts                    # System prompt constants for all four AI features
│
├── content/
│   └── lessons/                      # Cleaned lesson markdown files (output of cleanup script)
│       ├── L01.md                    # Frontmatter: id, title, topic; body: cleaned content
│       ├── L02.md
│       ├── ...
│       ├── L14.md                    # ⚠️ PLACEHOLDER — retrieve from Japan Foundation
│       └── L18.md
│
├── prisma/
│   └── schema.prisma                 # 6-entity schema — single source of truth for DB
│
├── scripts/
│   └── clean-lessons.ts              # One-time: reads X_L*.md → writes cleaned L*.md
│
├── public/
│   ├── audio/                        # Optional lesson dialog MP3 files (post-MVP)
│   └── images/                       # ⚠️ Lesson images needed before MVP launch
│
├── .env.local                        # Runtime secrets — never commit to git
├── .env.example                      # Documented variable template — safe to commit
├── next.config.ts                    # Next.js configuration
├── tailwind.config.ts                # Tailwind config with Noto Sans JP CSS variable
├── tsconfig.json                     # TypeScript config with @/* path alias
└── package.json
```

### Module Responsibilities

| Directory | Responsibility |
|---|---|
| `app/` | All routing, page rendering, and API logic. Server components fetch data directly; client components are `"use client"` only when browser APIs are required |
| `components/` | Stateless and stateful UI components. All Japanese text rendering is handled in `LessonViewer` |
| `lib/` | Singleton clients and pure utility functions. No UI code. Imported by both pages and API routes |
| `content/lessons/` | Static lesson content. Files are read at request time by `lib/lessons.ts`. Not served publicly — never accessible via `public/` |
| `prisma/` | Schema file is the single source of truth. All migration SQL is tracked via `prisma/migrations/` |
| `scripts/` | One-time developer utilities. Not bundled into the application |

---

## 5. User Flows

### 5.1 Authentication Flow

```mermaid
flowchart TD
    A([User visits site]) --> B{Session cookie valid?}
    B -- Yes --> DASH["/dashboard"]
    B -- No --> LOGIN["/auth/login — Enter email address"]
    LOGIN --> SUBMIT["Submit email"]
    SUBMIT --> SB["Supabase sends magic link\nvia Resend"]
    SB --> INBOX["User opens email,\nclicks magic link"]
    INBOX --> CB["/auth/callback?code=..."]
    CB --> TOKEN["Server exchanges code\nfor session token"]
    TOKEN --> COOKIE["Secure session cookie set"]
    COOKIE --> DASH
    DASH --> E([Dashboard rendered])
```

---

### 5.2 Lesson Learning Flow

```mermaid
flowchart TD
    A(["/dashboard"]) --> B["/lessons — Lesson grid (18 cards)"]
    B --> C["User selects a lesson card"]
    C --> D["/lessons/id — Lesson Viewer page"]
    D --> E["lib/lessons.ts reads L0X.md\nfrom content/lessons/"]
    E --> F["gray-matter parses frontmatter + body"]
    F --> G["ReactMarkdown renders with\nNoto Sans JP applied"]
    G --> H["Lesson content displayed\nwith vocabulary tables"]
    H --> I{User clicks\nMark Complete?}
    I -- No --> H
    I -- Yes --> J["POST /api/progress\nbody: lessonId + completed: true"]
    J --> K["Prisma upsert LessonProgress\nusing @@unique(userId, lessonId)"]
    K --> L["Zustand progress store updated"]
    L --> M["ProgressBar re-renders with X/18"]
    M --> N{All 18 done?}
    N -- No --> B
    N -- Yes --> O["Dashboard: Test section unlocked"]
```

---

### 5.3 AI Tutor Chat Flow

```mermaid
flowchart TD
    A(["/tutor or Lesson page sidebar"]) --> B["AITutorChat component mounts"]
    B --> C["Load last 10 ChatMessages\nfor this user from DB"]
    C --> D["User types question and submits"]
    D --> E["POST /api/ai/chat\nbody: messages array + lessonId"]
    E --> F{Session valid?}
    F -- No --> ERR1["401 — Redirect to login"]
    F -- Yes --> G["Save user message\nto ChatMessage table"]
    G --> H["Prepend TUTOR_SYSTEM prompt\nfrom lib/prompts.ts"]
    H --> I["openai.chat.completions.create\nmodel: gpt-4o-mini, stream: true"]
    I --> J["ReadableStream returned to client"]
    J --> K["Client renders tokens progressively\nas stream arrives"]
    K --> L["Stream complete"]
    L --> M["Save full assistant message\nto ChatMessage table"]
    M --> N(["Conversation updated in UI"])
```

---

### 5.4 AI Quiz Flow

```mermaid
flowchart TD
    A(["/lessons/id — bottom of page"]) --> B["User clicks Generate Quiz button"]
    B --> C["POST /api/ai/quiz\nbody: lessonId + count: 5"]
    C --> D["lib/lessons.ts getLesson(id)\nreads markdown content"]
    D --> E["First 3000 chars of lesson\nsent to gpt-4o-mini"]
    E --> F["response_format: json_object\nQuiz JSON returned"]
    F --> G{Parse successful?}
    G -- No --> ERR2["Error card: Quiz temporarily unavailable"]
    G -- Yes --> H["QuizPlayer renders Question 1 of 5"]
    H --> I["User selects an answer"]
    I --> J{Correct?}
    J -- Yes --> K["Green feedback + explanation shown"]
    J -- No --> L["Red feedback + correct answer + explanation"]
    K --> M{More questions?}
    L --> M
    M -- Yes --> N["Advance to next question"]
    N --> H
    M -- No --> O["Final score card (X / 5)"]
    O --> P["POST score to /api/quiz-results\nSave QuizResult to DB"]
    P --> Q(["Return to lesson page"])
```

---

### 5.5 Speaking Practice Flow

```mermaid
flowchart TD
    A(["/speaking page"]) --> B["User picks target phrase\nfrom curated lesson library"]
    B --> C["Target shown in kana + romaji"]
    C --> D["User clicks Record button"]
    D --> E["Browser requests microphone permission"]
    E --> F{Permission granted?}
    F -- No --> ERR3["Notice: Microphone access required"]
    F -- Yes --> G["MediaRecorder captures audio\nformat: audio/webm"]
    G --> H["User clicks Stop"]
    H --> I["Audio Blob assembled from chunks"]
    I --> J["FormData built:\naudit file + target phrase string"]
    J --> K["POST /api/ai/speaking\nmultipart/form-data"]
    K --> L["whisper-1 transcribes audio\nlanguage: ja"]
    L --> M["gpt-4o-mini generates feedback\nanchored to target phrase"]
    M --> N["Return transcript + feedback JSON"]
    N --> O["Display transcript in kana"]
    O --> P["Display feedback card\nwith encouragement + corrections"]
    P --> Q["Save SpeakingAttempt to DB"]
    Q --> R{Try again?}
    R -- Yes --> D
    R -- No --> S(["Done"])
```

---

### 5.6 Test and Certification Flow

```mermaid
flowchart TD
    A(["/test — Test Hub page"]) --> B["Written Test card displayed"]
    B --> C["User clicks Start Written Test"]
    C --> D["New tab: classmarker.com OJLP-1 quiz"]
    D --> E["User completes test on ClassMarker"]
    E --> F["User returns to platform"]
    F --> G["User clicks Mark Written Test Complete"]
    G --> H["PATCH /api/progress\nbody: writtenDone: true"]
    H --> I["TestStatus.writtenDone = true in DB"]
    I --> J["Speaking Test card becomes active"]
    J --> K["User fills reservation form\npreferred date + time slot"]
    K --> L["POST /api/reservations"]
    L --> M["SpeakingReservation saved to DB"]
    M --> N["Confirmation email\nvia Resend"]
    N --> O["User attends speaking session"]
    O --> P["Instructor marks speakingDone: true"]
    P --> Q{Both tests complete?}
    Q -- No --> A
    Q -- Yes --> R["Certificate generation triggered"]
    R --> S["@react-pdf/renderer builds PDF"]
    S --> T["GET /api/certificate/userId\nstreams PDF to browser"]
    T --> U(["User downloads PDF certificate"])
```

---

### 5.7 AI Progress Feedback Flow

```mermaid
flowchart TD
    A(["/dashboard"]) --> B["AI Study Plan card visible"]
    B --> C["User clicks Get My Study Plan"]
    C --> D["GET /api/ai/feedback"]
    D --> E{Session valid?}
    E -- No --> ERR4["401 — Redirect to login"]
    E -- Yes --> F["Query all LessonProgress\nfor this user"]
    F --> G["Query last 10 QuizResults\nfor this user"]
    G --> H["Build progress summary:\ncompleted lessons + recent scores"]
    H --> I["Send summary to gpt-4o-mini\nwith FEEDBACK_SYSTEM prompt"]
    I --> J["GPT generates personalised\n4-6 sentence study plan"]
    J --> K["Return feedback JSON"]
    K --> L["Feedback card renders on dashboard"]
    L --> M(["User reads study plan"])
```

---

## 6. API Route Map

| Route | Method | Purpose | Auth Required | Body / Params |
|---|---|---|---|---|
| `/api/ai/chat` | POST | Streaming AI tutor response (gpt-4o-mini) | ✅ Required | `{ messages: ChatMessage[], lessonId?: string }` |
| `/api/ai/quiz` | POST | Generate 5-question JSON quiz from lesson content | ✅ Required | `{ lessonId: string, count?: number }` |
| `/api/ai/speaking` | POST | Transcribe audio with Whisper + return GPT feedback | ✅ Required | FormData: `audio (File), target (string)` |
| `/api/ai/feedback` | GET | Personalised progress study plan | ✅ Required | — |
| `/api/progress` | GET | Fetch all lesson progress for current user | ✅ Required | — |
| `/api/progress` | POST | Mark a lesson complete or incomplete | ✅ Required | `{ lessonId: string, completed: boolean }` |
| `/api/certificate/[userId]` | GET | Stream PDF certificate | ✅ Required | URL param: `userId` |
| `/auth/callback` | GET | Supabase magic link code exchange | ❌ None | Query param: `code` |

### Security Notes

- All `/api/*` routes except `/auth/callback` must validate the authenticated Supabase session before processing any logic. Return `401` immediately if no valid session.
- The OpenAI API key (`OPENAI_API_KEY`) is only accessed in server-side route handlers. It must never appear in any `"use client"` file.
- Audio uploads to `/api/ai/speaking` must validate file size (max 25 MB — Whisper limit) and MIME type before forwarding to OpenAI.
- `/api/certificate/[userId]` must verify the requesting session's user ID matches the `userId` URL parameter to prevent cross-user certificate enumeration.

---

## 7. Technical Risks & Tradeoffs

### Risk Registry

| # | Risk | Severity | Area | Mitigation |
|---|---|---|---|---|
| R-01 | Fragmented Japanese text in raw `.md` files (PDF extraction artifacts) | **🔴 HIGH** | Content | Run `scripts/clean-lessons.ts` to re-join split CJK characters. Manually QA all 18 output files before building the lesson viewer. |
| R-02 | `X_L14.md` is missing from the lesson folder | **🔴 HIGH** | Content | Create a well-structured `L14.md` placeholder (`"Lesson 14 — Coming Soon"`). Preserves 18-lesson structure and prevents broken navigation. Request original from The Japan Foundation. |
| R-03 | Lesson image files (`images/pdf_image_*.png`) are missing | **🟡 MEDIUM** | Content | Strip all image references in the cleanup script for MVP. Track outstanding images in `content/images-todo.md`. Add images in a post-MVP pass. |
| R-04 | OpenAI API outage breaks all four AI features simultaneously | **🟡 MEDIUM** | Reliability | Wrap all OpenAI calls in `try/catch`. Return user-facing fallback messages (`"AI features temporarily unavailable"`). Core lesson content and progress remain fully functional during outages. |
| R-05 | OpenAI cost overrun | **🟡 MEDIUM** | Cost | Use `gpt-4o-mini` for all text features. Add a per-user daily request counter via Supabase. Monitor usage in the OpenAI dashboard weekly. Estimated personal use: ~$0.30/month. |
| R-06 | ClassMarker has no completion webhook — learner can self-report false completion | **🟡 MEDIUM** | Integration | Manual "Mark as Completed" honor-system button for MVP. This is a known single-user personal project — trust is not a concern. Investigate ClassMarker Webhook API for future multi-user expansion. |
| R-07 | Magic link email lands in spam folder | **🟢 LOW** | Auth | Configure custom SMTP domain in Supabase Auth settings. Add SPF/DKIM DNS records. Display "Check spam" notice on the login page. |
| R-08 | Whisper accuracy is reduced for heavily mispronounced beginner Japanese | **🟢 LOW** | AI Quality | Always set `language: "ja"`. Pass the target phrase as explicit context in the GPT feedback step to anchor evaluation even if transcription is imperfect. |
| R-09 | `MediaRecorder` API behavior varies across browsers, especially Safari | **🟢 LOW** | Compat | Test explicitly on Chrome, Firefox, and Safari. Show a browser compatibility warning for unsupported environments. Consider `audio/mp4` MIME type for Safari fallback. |
| R-10 | File-system lesson loading (`fs.readFileSync`) won't scale beyond 18 files | **🟢 LOW** | Scalability | Accepted for OJLP-1 MVP. Documented migration path: move to a `Lesson` table in PostgreSQL when expanding to OJLP-2 through OJLP-7. |

### Accepted Tradeoffs

| Tradeoff | Decision | Rationale |
|---|---|---|
| No offline / PWA support | ✅ Accepted for MVP | Personal project; always-online assumption is valid during active study |
| No real-time ClassMarker integration | ✅ Accepted for MVP | Honor-system works for a single known learner; webhook integration deferred |
| Audio not persisted after processing | ✅ Accepted for MVP | Only transcript + feedback are stored; audio Blob discarded after Whisper call |
| Manual speaking test scheduling | ✅ Accepted for MVP | Low volume; full calendar/booking integration added post-MVP if needed |
| No automated test suite (unit/e2e) | ✅ Accepted for MVP | Manual testing checklist used instead; add Playwright e2e post-MVP |

---

## 8. Pre-Flight Blockers

These items **must be resolved before Sprint 1 begins** (before writing any application code). Implementation cannot proceed safely without them.

| # | Blocker | Action Required | Impact if Skipped |
|---|---|---|---|
| B-01 | `X_L14.md` is missing from the source folder | Contact The Japan Foundation OR create a well-structured placeholder lesson file | `/lessons` grid will show 17 lessons; progress tracking will reach 17/17 instead of 18/18 |
| B-02 | Lesson images (`images/pdf_image_*.png`) are missing | Source original image assets from the course PDF, OR confirm they will be stripped from MVP content in the cleanup script | Broken image references in lesson content (`![]()` with no file) |
| B-03 | Raw `.md` files contain fragmented Japanese text (split CJK characters from PDF extraction) | Run `scripts/clean-lessons.ts` and manually review all 18 output files to confirm text integrity | Garbled Japanese renders in the lesson viewer, making content unusable |

---

## 9. Implementation Roadmap

```mermaid
gantt
    title OJLP-1 Platform — 5-Sprint MVP Roadmap
    dateFormat  YYYY-MM-DD
    axisFormat  %b %d

    section Sprint 1 — Foundation
    Project scaffold and configuration     :s1a, 2026-04-14, 1d
    Supabase auth integration              :s1b, after s1a, 1d
    Lesson cleanup script and QA           :s1c, after s1b, 1d
    Lesson viewer page                     :s1d, after s1c, 2d

    section Sprint 2 — Progress
    Prisma migrations                      :s2a, 2026-04-21, 1d
    Progress API routes                    :s2b, after s2a, 1d
    Dashboard UI                           :s2c, after s2b, 2d
    Lesson grid with completion badges     :s2d, after s2c, 1d

    section Sprint 3 — AI Tutor and Quiz
    OpenAI client and system prompts       :s3a, 2026-04-28, 1d
    Streaming tutor chat route and UI      :s3b, after s3a, 2d
    Quiz generator route                   :s3c, after s3b, 1d
    Quiz player UI                         :s3d, after s3c, 1d

    section Sprint 4 — Speaking and Feedback
    Speaking API route Whisper plus GPT    :s4a, 2026-05-05, 2d
    SpeakingRecorder component             :s4b, after s4a, 1d
    Progress feedback API and dashboard card :s4c, after s4b, 2d

    section Sprint 5 — Ship
    Test hub page                          :s5a, 2026-05-12, 1d
    Certificate PDF generation             :s5b, after s5a, 1d
    Polish error states and mobile QA      :s5c, after s5b, 1d
    End-to-end testing                     :s5d, after s5c, 1d
    Vercel production deploy               :s5e, after s5d, 1d
```

### Sprint Deliverables

| Sprint | Dates | Deliverable |
|---|---|---|
| 1 — Foundation | Apr 14–18 | Authenticated user can log in and read all 18 lessons with clean Japanese typography |
| 2 — Progress | Apr 21–25 | User can mark lessons complete; progress bar updates; dashboard reflects real state |
| 3 — AI Tutor & Quiz | Apr 28 – May 2 | AI tutor streams answers; per-lesson quiz generates, scores, and saves results |
| 4 — Speaking & Feedback | May 5–9 | Microphone recording works; Whisper transcribes; GPT delivers personalised study feedback |
| 5 — Ship | May 12–16 | Certificate generates when both tests pass; all features QA-passed; live at `ojlp-learn.vercel.app` |

### Post-MVP Stretch Goals (after passing OJLP-1)

1. **Audio playback** — add MP3 dialog files from the original lesson recordings
2. **Hiragana drill mode** — dedicated flashcard module for L01's writing section
3. **Furigana overlay** — auto-add readings above kanji using `kuroshiro`
4. **Spaced repetition** — SRS algorithm for vocabulary review (Anki-style)
5. **Streak tracker** — daily study streak counter
6. **OJLP-2 expansion** — duplicate content structure for the next course level
7. **ClassMarker webhook** — auto-confirm written test completion
8. **Mobile app** — wrap with Capacitor for iOS/Android

---

*Blueprint prepared for Pascal Burume — OJLP Learning Platform — April 2026*
*All architectural decisions recorded here supersede the individual planning documents.*
