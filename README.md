# octopetri

Darwinian experiment evolution via behaviour trees and filesystem state.

octopetri runs an autonomous loop that evolves your code through mutation and selection. Each tick evaluates a behaviour tree against filesystem state, picks one action, executes it, and exits. No database, no server — just files on disk.

## Install

```bash
npm install github:maxthelion/octopetri
```

## Quick start

```bash
# Scaffold .petri/ in your project
npx octopetri init

# Run one tick
npx octopetri tick

# Check current state
npx octopetri status
```

## How it works

The behaviour tree evaluates top-to-bottom each tick. The first matching condition's action runs:

| Priority | Condition | Action |
|----------|-----------|--------|
| 1 | Inputs regressed? | `fix-regression` |
| 2 | No baseline? | `establish-baseline` |
| 3 | Evidence awaiting judge? | `spawn-judge` |
| 4 | Verdict pending? | `apply-verdict` |
| 5 | Work item exists? | `execute-mutation` |
| 6 | Always | `hypothesise` |

One tick, one action. State lives in `.petri/` on disk. Delete `.petri/state/` to reset.

## The loop

```
hypothesise → execute-mutation → spawn-judge → apply-verdict → repeat
```

1. **Hypothesise** — read fitness log and inbox, decide what to try next
2. **Execute** — implement the mutation, render/test, save evidence
3. **Judge** — separate agent evaluates evidence against baseline using the rubric
4. **Apply verdict** — promote to new baseline (KEEP) or discard (REJECT)

20% of hypothesise ticks try something deliberately unconventional (exploration budget).

## Custom actions

octopetri ships stub actions. Provide your own by setting `actionsDir` in `.petri/config.yaml`:

```yaml
actionsDir: src/petri/actions
```

Each file exports `async function run(root, state)`. File names map to action names: `hypothesise.js` handles the `hypothesise` action.

## Programmatic API

```javascript
import { tick } from 'octopetri';

await tick({
  root: '/path/to/project',
  actions: {
    hypothesise: async (root, state) => { /* ... */ },
    'execute-mutation': async (root, state) => { /* ... */ },
  },
});
```

Or use individual pieces:

```javascript
import { evaluate, defaultTree, readWorldState } from 'octopetri';

const state = readWorldState('/path/to/project');
const result = evaluate(defaultTree, state);
console.log(result.action); // 'hypothesise'
```

## Filesystem layout

```
.petri/
├── config.yaml          # Settings (exploration budget, thresholds, actions dir)
├── rubric.md            # Evaluation criteria for the judge
├── review-guide.md      # Protocol for interactive morning review
├── fitness-log.md       # Append-only ledger of all attempts + verdicts
├── inbox/               # Human messages read by hypothesise with priority
├── baseline/            # Current best: outputs + metrics (gitignored)
├── evidence/            # Latest mutation output awaiting judgment (gitignored)
└── state/               # Ephemeral state: work-item.md, verdict.md (gitignored)
```

## Morning review

After a run, open a conversation and follow `.petri/review-guide.md`:

1. Walk through each attempt — what was tried, evidence, verdict
2. Agree or disagree with each verdict
3. Corrections are written to the fitness log, steering future hypotheses and judge calibration
4. Drop hints into `.petri/inbox/` to steer the next run

## Related projects

- [octoclean](https://github.com/maxthelion/octoclean) — code health scoring
- [octowiki](https://github.com/maxthelion/octowiki) — AI-powered codebase wiki
- [shoe-makers](https://github.com/maxthelion/shoe-makers) — autonomous codebase improvement agents (shares the behaviour tree architecture)
