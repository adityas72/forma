<!-- ===================================================== -->
<!-- 🔥 FORMA LANDING PAGE SNAPSHOT -->
<!-- ===================================================== -->

<h1 align="center">🚀 FORMA</h1>
<p align="center">
  <img src="./assets/forma-landing-page.png" alt="Forma Landing Preview" width="100%" />
</p>


<p align="center">
  <b>AI-Powered Design Critique & Portfolio Platform</b><br/>
  Where designers don’t just showcase work — they improve it.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Frontend-React%20%2B%20Vite-blue" />
  <img src="https://img.shields.io/badge/Backend-Node%20%2B%20Express-green" />
  <img src="https://img.shields.io/badge/Database-MongoDB-brightgreen" />
  <img src="https://img.shields.io/badge/AI-Claude%20API-purple" />
  <img src="https://img.shields.io/badge/Status-Production%20Ready-black" />
</p>

---

## ⚡ One-Line Pitch

**Forma is an AI-powered UX critique and portfolio ecosystem that helps designers get structured feedback, build living case studies, and create a public design identity that actually gets them hired.** :contentReference[oaicite:0]{index=0}

---

## 🎯 The 10-Second "Wow Moment"

Within seconds of onboarding:

1. Choose role (Designer / Developer / Both)  
2. Upload a design  
3. Get **instant AI critique (streamed in real-time)**  

➡️ This creates **instant value → retention loop → product stickiness**

---

## 🧠 Why This Project is Different

Forma is engineered to signal **senior-level capability**:

### 🧩 Domain Mastery
- WCAG accessibility (AA/AAA)
- Gestalt principles
- UX heuristics
- Design systems thinking

### 🎨 Frontend Engineering
- Drag-and-drop builder (dnd-kit)
- Canvas annotation system (Fabric.js)
- Heatmap overlay rendering
- Rich-text editor (TipTap)

### 🎯 Design Thinking
- Typography & spacing systems
- Information hierarchy
- UX-first interaction flows

### ⚙️ Backend Depth
- Puppeteer (URL → screenshot)
- Claude API (AI critique streaming)
- Cloudinary (media pipeline)
- Redis (caching)
- Stripe (subscriptions)
- node-cron (automation)

---

## 🏗️ Monorepo Architecture
forma/
│
├── apps/
│ ├── web/ # React + Vite + Tailwind
│ └── api/ # Express API (modular services)
│
├── packages/
│ └── shared/ # Types, constants
│
└── infra/ # Deployment configs (optional)

---

## 🧱 System Architecture

<p align="center">
  <img src="./assets/forma_ux_platform_overview.svg" width="90%" />
</p>

**Flow:**
Frontend → API Layer → Services → External APIs → DB + Cache

---

## 🔥 Core Features

### 🧠 AI Critique Engine (Hero)
- Upload image or live URL
- AI evaluates across:
  - Visual hierarchy
  - Color contrast (WCAG)
  - Typography
  - Spacing
  - Gestalt principles
  - Emotional resonance
  - Mobile scalability
- Streaming critique UI with:
  - Severity tags (Critical / Suggested / Minor)
  - Fix suggestions
- Save + iterate designs

---

### 🎨 Portfolio Builder
- Public portfolio: `/@username`
- Drag-and-drop layout editor
- Theme system (Minimal / Editorial / Bold)
- SEO-ready meta tags
- Custom domain support (Pro)

---

### 📝 Case Study Studio
- Structured UX storytelling templates:
  - Problem → Research → Persona → Journey → Design → Outcome
- Rich-text editor (TipTap)
- Cloudinary image optimization
- Public + embeddable case studies

---

### 🏆 Design Challenges
- Weekly prompts (auto via cron)
- Structured voting:
  - Clarity
  - Creativity
  - Usability
- Leaderboards + badges
- Drives retention

---

### 🔥 AI Heatmap Predictor (V2)
- AI-generated attention heatmaps
- Canvas overlay rendering
- Unique demo feature

---

### 🧩 Design System Vault (V2)
- Store:
  - Color tokens
  - Typography scales
  - Spacing systems
  - Components
- Public + private vaults

---

## 🛠️ Tech Stack

### Frontend
- React + Vite + TypeScript
- TailwindCSS
- Framer Motion
- dnd-kit
- TipTap
- Fabric.js

### Backend
- Node.js + Express
- MongoDB + Mongoose
- Redis
- JWT Auth + Refresh Tokens
- Passport.js (Google OAuth)

### Integrations
- Claude API (AI critique + heatmap)
- Cloudinary (media)
- Puppeteer (screenshots)
- Stripe (billing)
- Socket.io (real-time)
- node-cron (scheduler)

### Deployment
- Vercel (Frontend)
- Render (Backend)
- MongoDB Atlas

---

## 🧪 Data Models

- Users  
- Designs  
- CaseStudies  
- Challenges  
- Submissions  
- DesignSystems  

---

## 🚀 MVP Roadmap

### ✅ V1 (Interview Ready)
- Auth + onboarding
- Upload + AI critique (core loop)
- Public profile
- Case study editor
- Design challenges

### 🔥 V2 (Differentiator)
- Drag-drop portfolio builder
- AI heatmap predictor
- Design system vault
- Pro subscriptions

---

Here’s your **clean, properly formatted GitHub README markdown** (fixed code blocks, headings, spacing, and structure):

````md
## ⚡ Getting Started

```bash
npm install
npm run dev
````

### 🌐 Local Setup

* Frontend → [http://localhost:5173](http://localhost:5173)
* Backend → [http://localhost:8080](http://localhost:8080)

---

## 🔐 Environment Variables

Create `.env` files:

```
apps/api/.env
apps/web/.env
```

### Required Services

* Claude API Key
* Cloudinary Credentials
* MongoDB URI
* Redis URL
* Stripe Keys

---

## 📈 Performance & Scaling

* Redis caching for:

  * Portfolio pages
  * Leaderboards
* Lazy-loaded UI components
* Optimized media delivery (Cloudinary)
* Lean Mongoose queries

---

## 🔒 Security

* JWT + Refresh Token Authentication
* API Rate Limiting
* Secure File Uploads
* OAuth (Google Login)

---

## 🧠 Product Philosophy

> Designers don’t need more tools — they need better feedback loops.

Forma transforms:

* Static portfolios ❌
* Into evolving design systems ✅

---

## 🎯 Hiring Signal

This project demonstrates:

* Product Thinking
* UX Understanding
* Complex Frontend Engineering
* Scalable Backend Systems
* Real-world Integrations

---

## 👨‍💻 Author

**Aditya Singh**
B.Tech CSE | Full-Stack Developer | Product Builder

> Built a UX platform with great UX.

---

<p align="center">
  ⭐ If you like this project, consider starring it.
</p>
```