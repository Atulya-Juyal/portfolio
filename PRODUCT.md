# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

React + Vite + TypeScript (deployable to Vercel or GitHub Pages)

## Users

Hiring managers and technical recruiters evaluating Atulya Juyal for **2027 full-time AI/ML Engineer and GenAI Software Engineer roles**. They spend 30–90 seconds scanning a candidate's real shipped engineering depth before deciding to interview, while engineering reviewers dig deeper into architecture, failure handling, and verification logic.

## Product Purpose

A personal portfolio website showcasing Atulya Juyal as a final-year B.Tech Computer Science student and AI Engineer who builds grounded RAG systems and deterministic agent pipelines — not wrapper demos. Success means a hiring manager quickly grasps his engineering rigor, inspects `myRAG` and `myPR`, opens the live links/repositories, downloads his resume, or contacts him for an interview.

## Positioning

Unlike student AI portfolios built around thin API wrappers or generic coursework lists, Atulya's work centers on **verifiable, production-minded LLM infrastructure**: hierarchical parent-child PDF chunking with PostgreSQL/pgvector fallback (`myRAG`), deterministic diff-hunk verification with hallucinated-line clamping and 422 stale-anchor fallbacks (`myPR`), and PII-masked, prompt-injection-filtered government healthcare RAG (`NeGD`).

## Operating Context

Reviewed on desktop and mobile browsers directly from resume links, LinkedIn, GitHub, and cold applications. Often compared side-by-side against other final-year CS applicants and early-career AI engineers. Must read as **unique yet semi-formal** — credible in an enterprise or frontier-startup hiring pipeline while unmistakably memorable.

## Capabilities and Constraints

- Confirmed factual profile strictly from `Atulya_Juyal_Resume.pdf` and user prompt:
  - **Name & Role:** Atulya Juyal — AI Engineer
  - **Contact:** `atulyajuyal2004@gmail.com` · `linkedin.com/in/atulya-juyal` · `github.com/Atulya-Juyal`
  - **Education:** Vellore Institute of Technology Bhopal University (VIT Bhopal), B.Tech in Computer Science, 2023–27, CGPA 9.13 · DAV Public School, Kotdwara — Class XII (88.6%), Class X (95%)
  - **Technical Skills:** Python, C++ · FastAPI, LangGraph · MySQL, PostgreSQL, pgvector · Git, Docker, AWS, Render, LangSmith
  - **Internship:** National e-Governance Division (NeGD), AI/ML Intern (Generative AI & RAG), May 2026 – June 2026, New Delhi, India. Built an AI assistant for government healthcare workers querying maternal and infant care policy documents; indexed and chunked 50+ official healthcare guidelines for semantic search; integrated PII masking and prompt injection filtering.
  - **Project 1 — myRAG (AI Semantic Workspace Assistant, 2026):** `https://github.com/Atulya-Juyal/myRAG` · `https://tinyurl.com/atulyajuyal-myRAG`. Multi-workspace RAG system with stateful LangGraph agent (`retrieve → process → fallback`) powered by Gemini 3.5 Flash-Lite, streaming SSE, LangSmith tracing, Docker on Render. Hierarchical parent-child chunking with `pdfplumber` font-size-aware Markdown conversion (400-char child chunks mapped to 1800-char parent blocks). Supabase PostgreSQL + pgvector (cosine distance) with local `InMemoryVectorStore` fallback, HuggingFace `all-mpnet-base-v2` embeddings, batched ingestion with exponential backoff.
  - **Project 2 — myPR (AI Pull Request Reviewer, 2026):** `https://github.com/Atulya-Juyal/myPR` · `https://tinyurl.com/atulyajuyal-myPR`. PR review platform with LangGraph fan-out pipeline (`validate → fetch → triage → analyze → verify → summarize`) using Gemini 3.5 Flash-Lite, streaming SSE with 15s heartbeats and per-file failure isolation. Deterministic diff-hunk verification clamping/dropping hallucinated lines, stripping no-op patches, deduplicating overlaps, batched GitHub reviews with inline suggestions and 422 stale-anchor fallbacks. GitHub App OAuth (Fernet encryption, SHA-256 digests, HMAC CSRF), tenant-scoped TTL/LRU caching, Supabase PostgreSQL with RLS, Dockerized FastAPI on Render.
  - **Certifications:** AWS Certified Solutions Architect – Associate · AWS Certified AI Practitioner
- **Constraints:** Never invent commercial claims, benchmarks, latency figures, uptime percentages, user counts, or testimonials. Label any synthetic demonstration snippets clearly as synthetic. Unique purposeful animations and visuals are requested.
- **Open / Undecided Facts (to confirm or keep editable/omitted):**
  - Personal 1–2 sentence bio / relocation preference / exact 2027 start date
  - Headshot photo (currently none supplied) vs monogram / typographic identity
  - Optional extra links (phone, X/Twitter, LeetCode/Codeforces, blog, Kaggle, YouTube demos)
  - Real UI screenshots, GIFs, or verified performance metrics for `myRAG` and `myPR` (repositories were not indexed in public web search)
  - NeGD public-disclosure scope beyond the resume bullet points
  - Additional projects, hackathons, publications, or club/leadership experience
  - Custom domain (hosting target undecided between Vercel and GitHub Pages)

## Brand Commitments

- Name: **Atulya Juyal**
- Semi-formal tone suitable for a final-year B.Tech CS student applying to full-time AI/ML engineering roles; unique visuals and animations requested without sacrificing professionalism.
- Downloadable Resume PDF (`Atulya_Juyal_Resume.pdf`) is required.

## Evidence on Hand

- `c:\Users\Atulya Juyal\Downloads\Atulya_Juyal_Resume.pdf` (1-page resume, verified)
- Project URLs supplied by user: `github.com/Atulya-Juyal/myRAG`, `tinyurl.com/atulyajuyal-myRAG`, `github.com/Atulya-Juyal/myPR`, `tinyurl.com/atulyajuyal-myPR`
- Absent (do not fabricate): headshot photo, project UI screenshots, demo videos, latency/accuracy benchmarks, GitHub stars/user counts, quotes/endorsements.

## Product Principles

1. **Proof over adjectives:** Lead with concrete engineering mechanisms (`retrieve → process → fallback`, 400/1800 parent-child chunking, deterministic diff-hunk clamping, PII masking) rather than buzzwords.
2. **Semi-formal originality:** Stand out strongly from template student portfolios while staying crisp, readable, and trustworthy to senior engineering interviewers.
3. **Scannable in 30 seconds, deep on click:** Surface role, flagship work, experience, certs, resume PDF, and contact immediately; reveal architecture depth cleanly on interaction.
4. **Honest fidelity:** Every claim, metric, stage name, and model label traces strictly to confirmed facts; synthetic demos are explicitly labeled.
5. **Motion with meaning:** Animations dramatize real retrieval, verification, or state-transition mechanics rather than decorating idle chrome.

## Accessibility & Inclusion

Ensure full keyboard navigation, strong text contrast across light/dark surfaces, crisp responsive layouts from mobile to desktop, and `prefers-reduced-motion` support for all custom animations.
