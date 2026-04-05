# CSI Nora — product one-pager (Q&A backup)

## Elevator pitch (~30 s)

**CSI Nora** is a Singtel CSI–oriented **enterprise portfolio advisor** that combines **cloud LLMs** with **sector context**, **hybrid RAG** over documents, and **governance** (roles, sensitivity, prompt/output checks). It is built as a **credible web prototype** with **sandbox vs production** deployment awareness and an optional **API gateway** so secrets can stay **server-side** in real rollouts.

## What the UI contains (for demo accuracy)

- **Header:** CSI Nora branding, secure session, **SANDBOX / PRODUCTION** tier, optional **UAT** tier override (sandbox builds), **hybrid mode** indicator, **RAG** entry, **LLM provider** + model, **user role**, export, clear.  
- **Left — Sector panel:** Verticals (e.g. Healthcare, Financial Services, Government, Retail, Manufacturing, Logistics, Telco, SME). Selecting a sector drives **system context** and **quick prompts**.  
- **Centre — Chat:** Sector hero, **mode bar** (hybrid vs local), messages with optional **source chips**, **Hybrid RAG** tags, expandable **retrieved chunks** with scores.  
- **Right — Info panel:** Supplementary context (per implementation).  
- **Modals:** API configuration, RAG configuration, portability/export.

## Tech stack (high level)

- **Angular** (standalone components), **TypeScript**, **SCSS**; state via **services**; hybrid API + RAG services.  
- Optional **Node gateway** in repo proxies `/api/llm/*` to providers when `backendBaseUrl` is set.

## Differentiators (sound bites)

1. **Hybrid + grounded:** Not prompt-only — retrieval and sector context.  
2. **Transparent:** Sources and chunk visibility where applicable.  
3. **Enterprise-shaped:** Roles, sensitivity, guardrails, deployment tiers.  
4. **Deployable story:** Sandbox/production + gateway pattern.

## Suggested pilot metrics

- Median **time to first satisfactory answer**  
- **Escalation** rate for repeat question types  
- **CSAT** or simple 1–5 usefulness score  
- Spot checks for **policy** adherence (no confidential leakage in test scenarios)

## Risks to acknowledge honestly

- LLM **hallucination** must be mitigated by retrieval, prompts, and human review for high-stakes decisions.  
- **Document quality** in RAG drives answer quality — adoption includes **content hygiene**.  
- **Production** requires security, identity, and logging — gateway is a **step**, not the whole program.
