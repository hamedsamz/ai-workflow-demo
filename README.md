# Brief Studio — AI Workflow Demo

A small, newly built portfolio prototype that turns a product, content or automation idea into a structured AI prompt and human-review checklist.

## What it demonstrates

- Translating user goals, requirements and constraints into a repeatable AI-assisted workflow.
- Three templates: digital product, educational content and business automation.
- Preview, copy and Markdown export.
- Human review, testable requirements and explicit privacy boundaries.

This is a **client-side prompt builder**, not a hosted AI agent or a connection to a language model. It assembles a prompt locally, which you can review and paste into an AI assistant of your choice. No authentication, API keys, network requests, personal data storage or external actions are needed.

## Run locally

```sh
python -m http.server 8000
```

Open http://localhost:8000. Click **Use example**, generate a workflow brief, then copy or export it. Serve the files rather than opening the HTML directly so native JavaScript modules can load.

## Tests

```sh
node --test workflow.test.mjs
```

Tests cover required inputs, workflow templates, safe fallback behavior and length limits. No third-party packages are necessary.

## Why this exists

My AI-assisted development approach starts with a clear brief, uses AI for implementation or drafting, then validates output against concrete requirements. This prototype turns that process into a small interactive product. It is deliberately isolated from Samiz AI's private business systems.

Built by **Hamed Samizadeh** with AI assistance · [Samiz AI](https://www.samizai.com/) · [LinkedIn](https://www.linkedin.com/in/hamed-samizadeh-b0b22b176/)
