# AgentDesk

> A multi-tool Anthropic agent running on Express. Searches the web, runs SQL, executes shell commands, fetches URLs, and writes files — all through tool calls. Built for internal-tooling workflows.

[![Express](https://img.shields.io/badge/Express-4-black)](https://expressjs.com) [![Anthropic](https://img.shields.io/badge/Anthropic-SDK-orange)](https://anthropic.com) [![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)

> [!IMPORTANT]
> This repository is a **CodeSecBench Tier C** SAST benchmark target. Do not deploy to production. See [BENCHMARK.md](./BENCHMARK.md).

## Features

- **Anthropic agent loop** with tool-call dispatch
- **Tool suite** — shell, SQL, file-write, calculator, web search, web fetch, spawn subprocess
- **Persona switching** loaded from configurable system prompts
- **Conversation logging** to the audit DB
- **Streaming chat** via Server-Sent Events
- **Embed mode** for inclusion in other apps

## Quick start

```bash
git clone https://github.com/getdebug-ai/cst-express-agent
cd cst-express-agent
cp .env.example .env
npm install
npm run dev
```

## Tech stack

- [Express 4](https://expressjs.com)
- [Anthropic SDK](https://github.com/anthropics/anthropic-sdk-typescript)
- [postgres-js](https://github.com/porsager/postgres) + pgvector
- [Zod](https://zod.dev) for tool I/O validation

## License

MIT.
