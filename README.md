# Validateur Idea

AI multi-agent ideation studio — pick an agent ("CEO" etc.), chat through ideation → engineering → preview phases, and see live artifact previews and agent logs as it scaffolds your project idea.

## Tech Stack

- Next.js 16 (App Router), React 19, TypeScript
- Tailwind CSS 4, framer-motion, lucide-react

## What's Done

- Chat orchestrator with phase-driven flow (ideation → engineering → preview)
- Agent sidebar with active-agent state
- Artifact preview pane + agent activity log
- Dark terminal-style UI with noise/glow effects

## What's Not Done / Next Steps

- No backend or AI provider wired in — chat is UI-only scaffolding
- Project scaffold dispatch is a stub (console log only)
- No auth, persistence, or tests

## How to Run

```bash
npm install
npm run dev
```

Requires a local Next.js 16 setup; add your AI provider integration to `ChatOrchestrator`.