# CLAUDE.md — AI Content Marketing Suite

This file guides Claude Code throughout the build. Read it before every session.

---

## Project Overview

A production-ready SaaS web application that helps marketers create, manage, and optimize content using AI. Users generate written content across multiple formats and a matching AI image per post — all in one seamless workflow.

**Assessment:** Magna Labs 48-Hour AI Engineering Challenge  
**Scoring:** 100 pts total + 10 bonus pts  
**Constraint:** Solo build, timer starts at first portal login

---

## Architecture

```
/
├── frontend/          # React + TS, Tailwind CSS
├── backend/           # Node.js Express server
│   ├── routes/        # API Endpoints
│   ├── prompts/       # AI Prompt Templates (.txt)
│   ├── utils/         # promptManager, db (lowdb), llm (OpenAI & Ollama)
│   └── middleware/    # Auth, error handling
├── db.json            # Persistent JSON storage (lowdb)
├── README.md
└── CLAUDE.md
```

**Rule:** No LLM or image API calls from the frontend. All AI logic is server-side.

---

## Features to Build

### 1. AI Content Generator (`POST /api/generate`)
- Inputs: `topic`, `tone`, `targetAudience`, `contentType`
- Supported content types (each needs a distinct prompt strategy):
  - `blog_post`
  - `linkedin_post`
  - `ad_copy`
  - `email`
- Returns: generated text content

**Prompt strategy notes:**
- Blog post: long-form, structured with intro/body/CTA, SEO-aware
- LinkedIn post: punchy hook, 3–5 short paragraphs, hashtags
- Ad copy: headline + body + CTA, benefit-led, concise
- Email: subject line + body, personalization tokens, clear CTA

### 2. AI Image Generator (`POST /api/image`)
- Triggered after content is generated (one click)
- Auto-build a visual prompt from `topic` + `tone` — do not ask user for image prompt
- Call DALL-E 3 (or Stability AI) server-side
- Support regeneration with a different style (style picker = bonus)
- Returns: image URL or base64

**Auto prompt formula:**
```
"{tone} visual representation of {topic}, suitable for {contentType}, 
professional marketing style, high quality"
```

### 3. Content History & Dashboard (`GET /api/history`, `DELETE /api/history/:id`)
- Save every generation (text + image) per session
- Dashboard: paginated list, each entry shows text + image
- Actions per entry: copy text, download image, delete
- Must be fast — consider client-side pagination if DB is slow

### 4. AI Content Improver (`POST /api/improve`)
- Input: `existingText`, `goal`
- Goals: `shorter`, `more_persuasive`, `more_formal`, `seo_optimized`, `new_audience`
- Returns: `improvedText` + `explanation` (what changed and why)
- Use prompt chaining: first analyse, then rewrite

### 5. REST API Backend
- All endpoints under `/api/`
- Consistent response envelope: `{ success, data, error }`
- Error handling: validation errors (400), API failures (502), not found (404)
- Document all endpoints in README

### 6. Bonus Features (+10 pts)
- Brand voice settings (saved tone/style preferences per user/session)
- Image style picker (photorealistic, illustrated, minimalist, etc.)
- Export to PDF or .docx

---

## Scoring Priorities

Work in this order — highest pts first:

| Priority | Feature | Points |
|----------|---------|--------|
| 1 | LLM & Prompt Quality | 25 pts |
| 2 | AI Image Generation | 20 pts |
| 3 | Backend & API Design | 20 pts |
| 4 | Frontend & UI/UX | 15 pts |
| 5 | Claude Code Usage (shown in video) | 15 pts |
| 6 | Bonus features | +10 pts |

---

## Development Guidelines

### When Writing Prompts
- Each content type must have its own dedicated system prompt in `/backend/prompts/`
- Prompts should reference `tone`, `targetAudience`, and `topic` dynamically
- For the improver, always ask the LLM to return both the rewrite AND a brief changelog

### When Writing API Endpoints
- Validate all inputs before calling any AI API
- Wrap all external API calls in try/catch with meaningful error messages
- Never expose raw API keys — use environment variables only
- Return consistent JSON structure across all endpoints

### When Building the Frontend
- Text and image must display side-by-side (or stacked on mobile) per generation
- The "Generate Image" button appears only after text is generated
- Dashboard must show both text preview and image thumbnail per entry
- Responsiveness matters — test at mobile width

### When Using Claude Code
- **Document this in the video.** Show at least one of: architecture planning, a debugging session, a refactor, or prompt engineering work done with Claude Code assistance.
- Use Claude Code for: scaffolding routes, writing prompt templates, debugging async errors, refactoring repeated logic

---

## Environment Variables

```env
OPENAI_API_KEY=       # For text (GPT-4o mini) and image (DALL-E 3) generation
OLLAMA_BASE_URL=      # Base URL for Ollama server (default: http://localhost:11434)
OLLAMA_TEXT_MODEL=    # Model name for Ollama (default: ministral-3:3b-cloud)
HUGGINGFACE_API_KEY=   # Optional: For alternative image models
PORT=3001
NODE_ENV=development
```

---

## README Checklist (required for submission)

- [ ] Tech stack listed
- [ ] Setup instructions (clone → install → `.env` → run)
- [ ] All API endpoints documented with method, path, request body, response
- [ ] Architecture decisions note (brief)
- [ ] Deployed URL

---

...
## Submission Checklist

- [x] Live app deployed and publicly accessible (stays live 7 days)
- [ ] Video walkthrough recorded (5–10 min): text generation flow + image generation flow + Claude Code workflow
- [x] GitHub repo public with clean README
- [ ] (Optional) Architecture note — 1 page max
- [ ] Submitted via the Magna Labs portal before timer expires
...

---

## Key Constraints

- No team submissions — solo only
- No full boilerplate templates — build it yourself
- All AI logic server-side — no frontend LLM/image API calls
- Timer does not reset after first portal login