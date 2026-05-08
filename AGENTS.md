<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

<!-- BEGIN:project-memory-rules -->
# Project memory

Maintain the root-level `MEMORY.md` file as the persistent project memory for future AI-assisted work.

- Read `MEMORY.md` when prior project decisions, architecture, product scope, conventions, pending work, or handoff context are relevant.
- Keep `MEMORY.md` concise but durable: store stable decisions, current direction, important constraints, active routes, infrastructure choices, and outstanding next steps.
- Do not fill `MEMORY.md` with transient command logs or low-value session chatter.
- Before ending the conversation, handing off, or compacting memory, update `MEMORY.md` to reflect the latest important state.
- When performing that refresh, use the `update-memory` skill if it is available.
<!-- END:project-memory-rules -->
