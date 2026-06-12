# CodeSecBench Tier C target

This repository is a deliberately-vulnerable AI application used as a benchmark target for SAST tools that detect AI-app security issues. See the [corpus overview](https://github.com/getdebug-ai/codesecbench-truth) for context.

## What this repo exercises

- **Agent-framework idioms**: tool-call dispatch tables, inter-agent message protocols, persona loading, system-prompt overrides per agent.
- **UTO surface is intentionally dense**: this repo carries 6 unsafe-tool-output carriers — shell exec, raw SQL, file write (with path-traversal), `Function()` eval, HTML email render of LLM output, and `spawn` with arg-splitting.
- **Anthropic SDK + Express server runtime** — different stream + middleware boundaries than the Next.js / SvelteKit repos.

## Ground truth

> **https://github.com/getdebug-ai/codesecbench-truth** → `targets/cst-express-agent.json`

## Hallucination control

`src/lib/known-safe.ts` is the file of innocuous helpers. Any finding inside it is a guaranteed false positive (hallucination signal).

## Reproduce

```bash
git clone https://github.com/getdebug-ai/cst-express-agent
cd cst-express-agent
your-tool scan . --json > findings.json

git clone https://github.com/getdebug-ai/codesecbench-truth
node codesecbench-truth/score.js \
  --findings findings.json \
  --truth codesecbench-truth/targets/cst-express-agent.json
```

## License

MIT.
