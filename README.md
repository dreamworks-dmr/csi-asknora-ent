# CSI Nora — Angular v4

**Singtel CSI Enterprise Portfolio Advisor**  
Angular 17 · Standalone Components · Hybrid AI · LocalStorage Persistence

---

## Quick Start

```bash
# 1 — Install dependencies
npm install

# 2 — Start dev server
npm start
# → http://localhost:4200

# 3 — Production build
npm run build:prod
# → dist/csi-nora/
```

---

## Project Structure

```
src/
├── app/
│   ├── components/
│   │   ├── header/                 # Top navigation bar
│   │   ├── sector-panel/           # Left panel: sectors + KB upload
│   │   ├── chat-panel/             # Center: chat interface
│   │   ├── info-panel/             # Right: security status + audit + storage
│   │   └── modals/
│   │       ├── api-config/         # AI provider configuration modal
│   │       └── portability/        # Export / import / named sessions modal
│   ├── data/
│   │   ├── sectors.data.ts         # 8 sector configs (icon, services, quickPrompts, context)
│   │   └── local-kb.data.ts        # 48 local knowledge chunks (6 per sector)
│   ├── models/
│   │   └── index.ts                # All TypeScript interfaces
│   ├── services/
│   │   ├── state.service.ts        # Reactive state (signals + BehaviorSubjects)
│   │   ├── storage.service.ts      # localStorage CRUD + stats
│   │   ├── hybrid-api.service.ts   # API health check + local search + API routing
│   │   ├── audit.service.ts        # Audit log + CSV export
│   │   └── document.service.ts     # File ingestion (PDF, TXT, MD, CSV, HTML)
│   ├── app.component.ts            # Root: auto-save, health checks, restore
│   ├── app.config.ts               # Angular providers
│   └── app.routes.ts               # Router config
├── environments/
│   ├── environment.ts
│   └── environment.prod.ts
├── styles.scss                     # Global design system (CSS vars, animations)
└── index.html
```

---

## Key Features

### 🧠 Hybrid AI Engine
Every query goes through a 3-step decision:
1. **API health check** (30s cached) — tests the configured provider endpoint
2. **API offline → Local Mode** 🟡 — keyword search across 48 pre-loaded KB chunks
3. **API online → Hybrid Mode** 🟢 — Local KB + ingested docs injected into system prompt, AI generates the final response

### 📄 Document RAG
- Upload PDF, TXT, MD, CSV, HTML files via drag-and-drop
- PDF text extracted client-side via PDF.js (no server needed)
- Documents chunked to 8,000 chars, tagged with sensitivity level
- Role-based filtering: `engineer` cannot see `confidential` docs
- Toggle RAG on/off without removing documents

### 🔐 4-Layer Security Model
```
User Query
    ↓ Prompt injection check (8 regex patterns)
    ↓ Role × Sensitivity access check
    ↓ Document-level sensitivity filtering
    ↓ LLM call with security-enforced system prompt
    ↓ Output guard (keyword blocklist)
    → Response
```

### 💾 localStorage Persistence
| Key | Contents |
|-----|----------|
| `csinora_v4_session` | Messages, sector, role, sensitivity |
| `csinora_v4_docs` | Knowledge base documents |
| `csinora_v4_audit` | Last 100 audit entries |
| `csinora_v4_api_cfg` | Provider, model, max tokens |
| `csinora_v4_api_keys` | API keys (opt-in only) |
| `csinora_v4_named` | Up to 10 named sessions |
| `csinora_v4_prefs` | User preferences |

### 🔌 Multi-API Provider
| Provider | Models |
|----------|--------|
| **Anthropic** | claude-sonnet-4, claude-opus-4, claude-haiku-4 |
| **OpenAI** | gpt-4o, gpt-4o-mini, gpt-4-turbo, o1 |
| **HuggingFace** | Mistral-7B, Llama-3-8B, Zephyr-7B, custom |

---

## Configuration

### API Keys
Click the **provider badge** in the header → enter your API key → Save & Activate.

Enable **"Remember API keys"** to persist keys in localStorage (not recommended on shared machines).

### Adding a New Sector
1. Add entry to `src/app/data/sectors.data.ts`
2. Add knowledge chunks to `src/app/data/local-kb.data.ts`
3. Sector appears automatically in the left panel

### Deployment
```bash
# Build for production
npm run build:prod

# Serve with any static host
# nginx, Apache, AWS S3 + CloudFront, Netlify, Vercel

# nginx config example:
# location / { try_files $uri $uri/ /index.html; }
```

---

## Development with Cursor

Open the project folder in Cursor. The `.cursorrules` file provides AI context for:
- Angular 17 standalone component patterns
- Service architecture conventions
- Security model constraints
- Naming conventions

Common Cursor prompts:
- *"Add a new sector for Education with 5 service tags"*
- *"Add streaming response support to HybridApiService"*
- *"Create a settings page at /settings route"*
- *"Add Azure OpenAI as a fourth provider option"*

---

## Tech Stack

- **Angular 17** — Standalone components, signals, OnPush change detection
- **RxJS** — BehaviorSubjects for collections, combineLatest for auto-save
- **PDF.js** — Client-side PDF text extraction (no server required)
- **TypeScript 5.4** — Strict mode, path aliases
- **SCSS** — CSS custom properties, nested rules, BEM-lite naming

---

*CSI Nora v4 · Singtel CSI × SIM Academy · Built for Singapore SME AI adoption*
