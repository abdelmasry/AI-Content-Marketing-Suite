# Build Plan — AI Content Marketing Suite

Track progress against `CLAUDE.md` and the Magna Labs challenge. Update checkboxes as work completes.

**Last reviewed:** 2026-05-15

---

## Progress summary

| Area | Status | Notes |
|------|--------|--------|
| Project scaffold | Mostly done | Express routes, Vite frontend, folder layout |
| Documentation | Partial | `README.md` aligned; `PLAN.md` added |
| LLM & prompts (25 pts) | Not started | All routes return placeholders |
| AI images (20 pts) | Not started | Placeholder URL only |
| Backend & API (20 pts) | Partial | Routes exist; no AI, weak history, no 502 |
| Frontend & UX (15 pts) | Not started | Default Vite template |
| Claude Code video (15 pts) | Not started | Submission artifact |
| Bonus (+10 pts) | Not started | — |
| Deployment & submission | Not started | No live URL, no video |

---

## Done

### Repository & docs

- [x] `CLAUDE.md` — build spec and scoring priorities
- [x] `challenge-brief.md` — official requirements copy
- [x] `README.md` — tech stack, setup, API docs (matches actual architecture)
- [x] `PLAN.md` — this file

### Backend scaffold

- [x] `backend/server.js` — Express app, CORS, JSON body parser
- [x] Route mounting: `/api/generate`, `/api/image`, `/api/improve`, `/api/history`
- [x] `GET /health` — liveness check
- [x] Global error middleware (basic)
- [x] `backend/routes/generate.js` — POST handler, field validation, `{ success, data }` shape
- [x] `backend/routes/image.js` — POST handler, auto-prompt string, placeholder image URL
- [x] `backend/routes/improve.js` — POST handler, `existingText` + `goal`, stub response
- [x] `backend/routes/history.js` — GET list, DELETE by `id`, in-memory array
- [x] Dependencies installed: `express`, `cors`, `dotenv`
- [x] Empty directories reserved: `backend/prompts/`, `backend/middleware/`

### Frontend scaffold

- [x] Vite + React 19 + TypeScript project in `frontend/`
- [x] `npm run dev` / `build` / `lint` scripts
- [x] `frontend/.gitignore`

---

## Yet to do

Work in **scoring priority order** from `CLAUDE.md` (highest points first). Dev prerequisites are listed first because they unblock feature work.

---

### A. Dev prerequisites (not in `CLAUDE.md` — required for local dev)

- [ ] Fix `dotenv` so API keys load (root or `backend/.env` path)
- [ ] Add `backend` scripts: `"dev": "node server.js"` (optional: `nodemon`)
- [ ] Add root `.gitignore` (include `.env`); never commit secrets
- [ ] Add `.env.example` with placeholder keys only
- [ ] Vite proxy: `/api` → `http://localhost:3001`
- [ ] Optional: root `package.json` to run frontend + backend together

---

### B. Priority 1 — LLM & prompt quality (25 pts)

**`backend/prompts/`**

- [ ] `blog_post.js` — long-form, intro/body/CTA, SEO-aware
- [ ] `linkedin_post.js` — hook, short paragraphs, hashtags
- [ ] `ad_copy.js` — headline, body, CTA, benefit-led
- [ ] `email.js` — subject line, body, personalization tokens, CTA
- [ ] Improver prompts (analyze + rewrite, return changelog)

**`POST /api/generate`**

- [ ] Install and configure OpenAI or Anthropic SDK
- [ ] Load correct prompt per `contentType`
- [ ] Inject `topic`, `tone`, `targetAudience` dynamically
- [ ] Validate `contentType` enum: `blog_post` | `linkedin_post` | `ad_copy` | `email`
- [ ] Return real generated text (replace placeholder string)
- [ ] Return **502** on external AI failure

**`POST /api/improve`**

- [ ] Prompt chaining: analyze → rewrite
- [ ] Validate `goal`: `shorter` | `more_persuasive` | `more_formal` | `seo_optimized` | `new_audience`
- [ ] Return `improvedText` + `explanation` from model (replace stub)
- [ ] Return **502** on external AI failure

---

### C. Priority 2 — AI image generation (20 pts)

**`POST /api/image`**

- [ ] Integrate DALL-E 3 (or Stability AI) server-side
- [ ] Use auto-prompt formula from spec (already built as string)
- [ ] Return real `url` (or base64), not `via.placeholder.com`
- [ ] Return **502** on image API failure
- [ ] Optional bonus: `style` param + regeneration (photorealistic, illustrated, minimalist, etc.)

---

### D. Priority 3 — Backend & API design (20 pts)

**History & persistence**

- [ ] Save each generation to history (on generate; update when image added)
- [ ] Entry shape: `id`, timestamps, text, image URL, topic/tone/type metadata
- [ ] `GET /api/history` — pagination (query params or client-side per spec)
- [ ] Session scoping (cookie/session id or equivalent for “per session”)

**API quality**

- [ ] Shared validation helpers / middleware in `backend/middleware/`
- [ ] Consistent `{ success, data, error }` on all routes (including DELETE)
- [ ] **400** validation, **404** not found, **502** AI failures, **500** unexpected only
- [ ] Async error handling (wrap route handlers so errors reach middleware)

**Optional (if time)**

- [ ] Database (PostgreSQL/SQLite) instead of in-memory store
- [ ] Rate limiting middleware

---

### E. Priority 4 — Frontend & UI/UX (15 pts)

Replace Vite starter with product UI. **No AI calls from browser** — only `fetch` to backend.

**Content generator page**

- [ ] Form: `topic`, `tone`, `targetAudience`, `contentType`
- [ ] Submit → `POST /api/generate`
- [ ] Display generated text
- [ ] “Generate Image” button **only after** text exists
- [ ] Submit image → `POST /api/image`
- [ ] Text + image **side-by-side** (stack on mobile)

**Content improver**

- [ ] Textarea for `existingText`
- [ ] Goal selector matching API enum
- [ ] Submit → `POST /api/improve`
- [ ] Show `improvedText` and `explanation`

**Dashboard / history**

- [ ] Load `GET /api/history`
- [ ] List entries: text preview + image thumbnail
- [ ] Actions: copy text, download image, delete → `DELETE /api/history/:id`
- [ ] Pagination (server or client-side)
- [ ] Responsive layout (test mobile width)

**Polish**

- [ ] Loading and error states
- [ ] Basic styling (CSS or Tailwind — not required by spec)

---

### F. Priority 5 — Claude Code usage (15 pts) — submission

- [ ] Record 5–10 min video walkthrough
- [ ] Show: text generation flow
- [ ] Show: image generation flow
- [ ] Show: at least one Claude Code moment (architecture, debugging, refactor, or prompts)

---

### G. Priority 6 — Bonus features (+10 pts)

- [ ] Brand voice settings (saved tone/style per session)
- [ ] Image style picker
- [ ] Export to PDF or `.docx`

---

### H. Deployment & submission checklists

**From `CLAUDE.md` README checklist**

- [x] Tech stack listed
- [x] Setup instructions
- [x] API endpoints documented
- [x] Architecture decisions noted
- [ ] Deployed URL in README

**From `CLAUDE.md` submission checklist**

- [ ] Live app deployed (public, up 7 days)
- [ ] Video walkthrough linked in README
- [ ] GitHub repo public
- [ ] Submitted via Magna Labs portal before timer ends

---

## Suggested implementation phases

| Phase | Focus | Outcome |
|-------|--------|---------|
| **1** | Dev prerequisites (A) | API keys work; frontend can call backend |
| **2** | Prompts + `/api/generate` (B) | Real text generation end-to-end |
| **3** | Minimal generator UI (E partial) | Demo-able flow for video |
| **4** | `/api/image` (C) + image UI | Text + image pairing |
| **5** | History save + dashboard (D + E) | Full content lifecycle |
| **6** | `/api/improve` (B) + improver UI (E) | Fourth feature complete |
| **7** | Deploy + video + README URL (H, F) | Submission-ready |
| **8** | Bonus (G) | Only if time remains |

---

## Reference

- Build spec: [`CLAUDE.md`](./CLAUDE.md)
- API & setup: [`README.md`](./README.md)
- Official brief: [`challenge-brief.md`](./challenge-brief.md)
