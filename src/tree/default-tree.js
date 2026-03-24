import {
  hasRegression,
  noBaseline,
  evidenceAwaitingJudge,
  verdictPending,
  workItemExists,
  always,
} from '../conditions.js';

/**
 * Default petri behaviour tree.
 *
 * Selector evaluates top-to-bottom; first matching sequence's action runs.
 * Each sequence is: [condition] → [action].
 *
 * Order encodes priority:
 *   1. Fix regressions (inputs broke)
 *   2. Establish baseline (no benchmark yet)
 *   3. Judge evidence (mutation rendered, needs evaluation)
 *   4. Apply verdict (judge decided, needs promotion/revert)
 *   5. Execute mutation (hypothesis written, needs implementation)
 *   6. Hypothesise (nothing queued — think of something to try)
 */
export const defaultTree = {
  type: 'selector',
  name: 'petri-root',
  children: [
    {
      type: 'sequence',
      name: 'fix-regression',
      children: [
        { type: 'condition', name: 'has-regression', check: hasRegression },
        { type: 'action', name: 'fix-regression', action: 'fix-regression' },
      ],
    },
    {
      type: 'sequence',
      name: 'establish-baseline',
      children: [
        { type: 'condition', name: 'no-baseline', check: noBaseline },
        { type: 'action', name: 'establish-baseline', action: 'establish-baseline' },
      ],
    },
    {
      type: 'sequence',
      name: 'spawn-judge',
      children: [
        { type: 'condition', name: 'evidence-awaiting-judge', check: evidenceAwaitingJudge },
        { type: 'action', name: 'spawn-judge', action: 'spawn-judge' },
      ],
    },
    {
      type: 'sequence',
      name: 'apply-verdict',
      children: [
        { type: 'condition', name: 'verdict-pending', check: verdictPending },
        { type: 'action', name: 'apply-verdict', action: 'apply-verdict' },
      ],
    },
    {
      type: 'sequence',
      name: 'execute-mutation',
      children: [
        { type: 'condition', name: 'work-item-exists', check: workItemExists },
        { type: 'action', name: 'execute-mutation', action: 'execute-mutation' },
      ],
    },
    {
      type: 'sequence',
      name: 'hypothesise',
      children: [
        { type: 'condition', name: 'always', check: always },
        { type: 'action', name: 'hypothesise', action: 'hypothesise' },
      ],
    },
  ],
};
