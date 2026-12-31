---
version: 1
slug: "src-app-tsx"
primary_target: "src/App.tsx"
related_targets: []
---

# Surface Brief — Portfolio Home (`src/App.tsx`)

- **Scope:** Primary single-page portfolio website for Atulya Juyal (AI Engineer, B.Tech CS '27)
- **Mode:** Experience
- **Audience:** Hiring managers, recruiters, and engineering reviewers evaluating Atulya Juyal for 2027 full-time AI/ML Engineer and GenAI Software Engineer roles.
- **Job:** Make Atulya's production-minded RAG and agent verification work unforgettable within seconds while keeping every resume fact, live link, GitHub repo, and downloadable PDF effortless to access.
- **Proof:** Verified mechanisms from `Atulya_Juyal_Resume.pdf` — `myRAG` (`pdfplumber` 400/1800 parent-child chunking, `all-mpnet-base-v2`, Supabase `pgvector` + `InMemoryVectorStore` fallback, stateful LangGraph `retrieve → process → fallback`), `myPR` (LangGraph fan-out pipeline, deterministic diff-hunk clamping, 422 stale-anchor fallbacks, 15s SSE heartbeats, GitHub App OAuth + Fernet/SHA-256/HMAC CSRF, Supabase RLS), and NeGD internship (50+ official maternal/infant care guidelines, PII masking, prompt injection filtering). Synthetic interactive demos labeled explicitly.
- **Constraints:** React + Vite + TypeScript; deployable to Vercel or GitHub Pages; zero invented metrics/claims; downloadable `Atulya_Juyal_Resume.pdf` included; full keyboard navigation and `prefers-reduced-motion` support; responsive mobile/tablet/desktop.
- **Open Decisions:** Headshot photo, optional extra links (phone/LeetCode/X), personal bio tweak, custom domain, and live repo screenshots can be swapped in cleanly later without redesigning.

## Direction contract

- **THESIS:** An antique oak-and-brass library card catalog where pulling any drawer slides out ruled linen index cards proving Atulya Juyal's AI engineering work — refusing generic dark-neon developer templates and flat SaaS bento grids.
- **OWN-WORLD:** Warm evening reading-room mahogany (`#160e09` → `#26180f`), solid walnut cabinet framing (`#3a2516`, `#53351f`, `#6e492b`), brushed-brass label plates and pulls (`#e0be6f` → `#9f7830`), ruled cotton-linen index cards (`#f6eedb`) with faint cobalt ruling lines, crimson top rules, punched rod-holes, cobalt library ink (`#274c8c`), and crimson stamp ink (`#b5382b`); `Libre Baskerville` display serif, `Golos Text` reading sans, and `JetBrains Mono` strictly for call numbers, code diffs, and technical specs.
- **STORY:** Recruiters land inside a tactile oak archive, pull brass drawers (`OVERVIEW`, `myRAG`, `myPR`, `NeGD`, `CREDENTIALS`, `RESUME PDF`) or run the quick catalog query to jump straight to matching cards, interactively trigger synthetic proofs (parent-child chunk expansion, diff-hunk clamping, PII masking), inspect the full reading-table ledger below for effortless linear scanning, open live tinyurls/GitHub repos, copy email, or download `Atulya_Juyal_Resume.pdf`.
- **FIRST VIEWPORT:** Matches `.impeccable/mocks/decision/grounded-catalog.html` — centered walnut cabinet rail on the left (6 brass-plated drawers with pulls, active drawer shifted physically forward with warm amber lip), paired on the right with a tilted three-deep stack of ruled linen index cards (`Atulya Juyal` serif heading, B.Tech CS '27 · VIT Bhopal 9.13, concise summary, 2×2 project/credential summary grid, bottom brass-rimmed rod-hole bar with `PULL myRAG →` primary cobalt action, `DOWNLOAD RESUME` crimson outline, and direct email).
- **FORM:** `grounded-catalog` (Card Catalog, chosen from Round 3 bolder tactile-world hand) · seed:badaab6a802781ba
- **FINISH:** "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"
