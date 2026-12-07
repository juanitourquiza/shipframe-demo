# shipframe-demo

A tiny task-list CLI for trying [ShipFrame](https://github.com/juanitourquiza/shipframe) on real issues: plan → failing test → fix → independent review → PR with evidence.

```bash
node src/cli.js add "Ship the demo !high @2026-12-10"
node src/cli.js list
node src/cli.js done 1
npm test
```

## Try ShipFrame on it

1. Fork or clone this repo and install ShipFrame for your agent:

   ```bash
   npx shipframe install --claude     # Claude Code
   npx shipframe install --codex      # Codex CLI
   npx shipframe install --agents     # Cursor, Gemini CLI, Copilot, Windsurf, Cline, ...
   ```

2. Open your agent in the repo and pick an open issue:

   ```text
   Fix issue #1 — tests first.
   Plan issue #3 and break it into subtasks.
   Review my changes before I open the PR.
   ```

The [open issues](https://github.com/juanitourquiza/shipframe-demo/issues) are real: two bugs, one small bug that hides in the parser, and a feature. The code is intentionally small so a whole run fits in a few minutes.

## License

MIT
