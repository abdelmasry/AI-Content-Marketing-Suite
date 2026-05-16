# 🚀 AI Content Marketing Suite

A high-performance SaaS application for marketers to generate, optimize, and manage AI-driven content and visuals.

## 🛠 Tech Stack

- **Frontend**: React 18, TypeScript, Tailwind CSS, Lucide React, Axios
- **Backend**: Node.js, Express, lowdb (JSON persistence)
- **AI Engine**: OpenAI (GPT-4o mini & DALL-E 3), Ollama (Ministral-3)
- **Deployment**: Optimized for Vercel/Railway/Render

## ⚙️ Setup Instructions

### 1. Clone and Install
```bash
git clone <repo-url>
cd "AI Content Marketing Suite"

# Install Backend dependencies
cd backend
npm install

# Install Frontend dependencies
cd ../frontend
npm install
```

### 2. Environment Configuration
Create a `.env` file in the `/backend` directory:
```env
OPENAI_API_KEY=your_openai_key_here
OLLAMA_BASE_URL=http://localhost:11434
OLLAMA_TEXT_MODEL=ministral-3:3b-cloud
HUGGINGFACE_API_KEY=your_hf_key_here
PORT=3001
NODE_ENV=development
```

### 3. Run the Application
**Start Backend:**
```bash
cd backend
npm start # or node server.js
```

**Start Frontend:**
```bash
cd frontend
npm run dev
```

### Docker / Railway Deployment
This repository includes a root-level `Dockerfile` so you can deploy the full stack as one container.

- Build locally:
```bash
docker build -t ai-content-marketing-suite .
```
- Run locally:
```bash
docker run -p 3001:3001 \ 
  -e HUGGINGFACE_API_KEY=your_hf_token \ 
  -e OPENAI_API_KEY=your_openai_key_here \ 
  --name ai-suite ai-content-marketing-suite
```

On Railway, enable Docker deployment and Railway will build the image from the repository root.

## 📡 API Documentation

All endpoints follow the response envelope: `{ success: boolean, data: any, error: string }`

### Content Generation
- **Endpoint**: `POST /api/generate`
- **Body**: `{ "topic": string, "tone": string, "targetAudience": string, "contentType": "blog_post" | "linkedin_post" | "ad_copy" | "email" }`
- **Response**: `{ success: true, data: { id: number, content: string } }`

### Image Generation
- **Endpoint**: `POST /api/image`
- **Body**: `{ "topic": string, "tone": string, "contentType": string, "generationId": number }`
- **Response**: `{ success: true, data: { url: string, prompt: string } }`

### Content Improver
- **Endpoint**: `POST /api/improve`
- **Body**: `{ "existingText": string, "goal": "shorter" | "more_persuasive" | "more_formal" | "seo_optimized" | "new_audience" }`
- **Response**: `{ success: true, data: { improvedText: string, explanation: string } }`

### History Management
- **List All**: `GET /api/history` $\rightarrow$ Returns list of all generations.
- **Delete Item**: `DELETE /api/history/:id` $\rightarrow$ Removes specific generation.

## 🏗 Architecture Decisions

- **Server-Side AI**: All LLM and Image API calls are handled by the backend to secure API keys and maintain prompt consistency.
- **Prompt Engineering**: Implemented a template system using `.txt` files in `/backend/prompts/` for easy iterative tuning without changing code.
- **Prompt Chaining**: The improver uses a two-step chain (Analysis $\rightarrow$ Rewrite) to ensure the AI understands the "why" before changing the text.
- **Lightweight Persistence**: Used `lowdb` for JSON-based storage, ensuring zero-config setup while maintaining persistent user history.
- **Provider Flexibility**: Built a provider-agnostic LLM utility supporting both cloud (OpenAI) and local (Ollama) models.

---
🤖 Generated with [Claude Code](https://claude.com/claude-code)
