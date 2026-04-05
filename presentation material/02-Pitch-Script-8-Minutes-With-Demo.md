# CSI Nora — 8-minute pitch script (verbatim + line-by-line demo)

**Timing:** ~1,050 words spoken + **~3–3.5 min demo** ≈ **8 minutes** total at ~130 words/minute.  
**Prereq:** App running (`npm start`), **sector selected**, API keys configured **or** you narrate offline/local fallback.

---

## Part A — Spoken script (before demo)

Good morning / good afternoon. Thank you to the judges and everyone here for the **AI Ready at Enterprise Challenge**. I’m **[your name]**, **[optionally: with team X]**.

I’m presenting **CSI Nora** — **CSI** for Singtel’s Cyber Security Institute context, **Nora** as your **enterprise portfolio advisor**. In one line: Nora helps teams answer tough customer and portfolio questions using **hybrid AI** — combining a cloud language model with **your** sector knowledge and **your** uploaded documents — so answers are **faster**, **more consistent**, and **governed**.

Enterprises don’t fail for lack of AI. They fail when AI is **generic** — when it ignores internal services, boundaries, and compliance context. For portfolio and solutions teams, that shows up as **slow answers**, **inconsistent messaging**, and **escalations** while the customer waits.

Nora targets **business impact**: better answers at the **edge of the conversation**, with fewer wrong turns — something we can express in **time to answer**, **escalation rate**, and **trust**.

Technically, Nora is a **hybrid RAG** experience: retrieval and sector context feed the model so responses are **grounded**, not improvised. We respect **role** and **sensitivity**, we block unsafe prompt patterns, and we apply **output guardrails** for restricted content.

For real enterprise adoption, we also show a **deployment story**: **sandbox versus production** tiers and an optional **API gateway** so production **keys don’t live in the browser** — that matters for security review and feasibility.

Now I’ll show you the product — because seeing it matters more than my slides.

---

## Part B — Line-by-line demo (follow in order · ~3–3.5 minutes)

**Setup before you speak:** Browser open to the app (e.g. `http://localhost:4200`). Zoom **100–125%** so the back row can read the header.

### B1 — Full window (15–20 sec)

**Say:**  
“This is **CSI Nora** — you can see the branding: **Singtel Enterprise Portfolio Advisor · Hybrid RAG**, version **v4** in the header.”

**Point (cursor):**  
- Top-left: **N** logo badge and title.  
- Top bar: **Secure Session** indicator.

**Say:**  
“The layout is deliberate: **sectors** on the left, **conversation** in the centre, **insights** on the right — so the user always knows **where they are** and **what context** Nora is using.”

---

### B2 — Header controls (30–40 sec)

**Say:**  
“The header carries the signals enterprise judges care about.”

**Point:**  
1. **Deployment tier** — badge shows **SANDBOX** or **PRODUCTION** depending on the build. Tooltip text summarises tier.  
2. If your build allows it: **UAT** dropdown to simulate tier for testing — say: *“In sandbox builds we can override tier for UAT; production builds lock this down.”*  
3. **Hybrid mode** badge — shows whether the app considers the **API path healthy** (e.g. hybrid vs local/checking).  
4. **RAG** — click only if you have time; say: *“RAG configuration and chunk counts open from here.”*  
5. **Provider** button — shows **Anthropic / OpenAI / Hugging Face** and short model name; opens **API settings**. Say: *“Keys are configured here for direct development; in production we’d point the app at our **gateway** so keys stay server-side.”*  
6. **Role** dropdown — e.g. Engineer, Support, Sales — say: *“Role feeds clearance and how we frame answers.”*

---

### B3 — Choose a sector (20–25 sec)

**Say:**  
“Nora is **sector-aware**. I’ll pick a vertical — for example **Financial Services** or **Healthcare** — from the **left panel**.”

**Do:** Click **Financial Services** (or **Healthcare**) in the sector list.

**Say:**  
“You’ll see the **sector hero**: icon, description, and **service tags** — MAS TRM, Zero Trust, and so on for financial — so the user sees **which portfolio** we’re advising in.”

---

### B4 — Ask a question (60–90 sec)

**Say:**  
“I’ll ask a question a real solutions conversation might use — grounded in the sector, not a generic web query.”

**Do one of:**

- Click a **quick chip** on the welcome screen if still visible, **or**  
- Type in the chat input, e.g.  
  - *“What MAS TRM themes should we highlight for a mid-size bank considering zero trust?”* (Financial)  
  - *“What MDR/SOC and PDPA considerations matter for a hospital expanding telehealth?”* (Healthcare)

**Press Send.**

**Say while it loads:**  
“Notice the **mode bar** under the hero — it shows whether we’re in **hybrid** territory or moving to **local** knowledge if the API path isn’t available.”

**When the reply appears:**

**Say:**  
“Here’s Nora’s answer — labelled with the **provider** in the message header. If **Use RAG** and documents are in play, you’ll see **source chips** and can expand **retrieved chunks** with **hybrid scores** — that’s transparency, not a black box.”

**Point:**  
- **Message** bubble content.  
- **📚 Source** chips if present.  
- **Hybrid RAG · Dense + Sparse + RRF** tag if shown.  
- **▼ N retrieved chunks** — expand **one** chunk row briefly if time allows.

---

### B5 — Resilience (optional · 20–30 sec — skip if short on time)

**Option A (narrate only):**  
“If the API is unavailable, Nora **falls back** to **local knowledge** — the UI shows **Local KB** style behaviour so we don’t fake a live hybrid answer.”

**Option B (only if rehearsed):**  
Disconnect network or clear API key → **Recheck** in mode bar → show **local** path. **Risky live** — prefer Option A in competition.

---

### B6 — Close the demo (15 sec)

**Say:**  
“That’s the core loop: **sector context**, **grounded answer**, **visible retrieval**, **enterprise controls** in the header — and a path to **sandbox and production** deployments with a **gateway** for keys.”

---

## Part C — Spoken script (after demo)

On **feasibility**: this is a **credible** web stack — modular services, clear separation, and a **gateway-ready** story for production. We’re not asking enterprises to bet on a one-off script; we’re asking them to pilot something that fits **their** SDLC and **their** security model.

On **adoption**: we’d run an **eight-week pilot** with one focused team — portfolio or support — plus **two or three champions** who help others with prompts and document quality. We’d measure **time to first good answer**, **escalations avoided**, and **user satisfaction**, with simple checks that **sensitive** answers stay **blocked**.

On **originality**: the novelty isn’t “we used an LLM.” It’s **governed hybrid assistance** for **Singtel CSI–style** enterprise work — **sector context**, **RAG transparency**, **deployment tiers**, and **guardrails** by design.

**Overall impact:** Nora aims to turn fragmented knowledge into **trusted answers** when teams face the customer — improving experience while reducing risk and operational drag.

Thank you. We’d welcome your questions — on **data handling**, **rollout**, **metrics**, or anything you saw in the demo.

---

## Demo checklist (print or second monitor)

- [ ] Sector selected before the judge room  
- [ ] API key **or** fallback narrative ready  
- [ ] Browser zoom legible  
- [ ] One rehearsed question + one backup question  
- [ ] Backup: 15 s screen recording if live demo fails  
