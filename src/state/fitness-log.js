import { existsSync, readFileSync, appendFileSync } from 'node:fs';
import { join } from 'node:path';

/**
 * Append-only fitness log.
 * Each entry records a hypothesis attempt, verdict, and optional human correction.
 */

export function readFitnessLog(root) {
  const path = join(root, '.petri', 'fitness-log.md');
  if (!existsSync(path)) return '';
  return readFileSync(path, 'utf-8');
}

export function appendToFitnessLog(root, entry) {
  const path = join(root, '.petri', 'fitness-log.md');
  const count = countAttempts(root) + 1;
  const timestamp = new Date().toISOString();

  const block = `
## Attempt ${String(count).padStart(3, '0')} — ${timestamp}
**Hypothesis**: ${entry.hypothesis}
**Tier 2 scores**: ${formatScores(entry.scores)}
**Judge verdict**: ${entry.verdict}
**Baseline updated**: ${entry.baselineUpdated ? 'yes' : 'no'}
**Human correction**: _(none yet)_

`;

  appendFileSync(path, block, 'utf-8');
}

function countAttempts(root) {
  const log = readFitnessLog(root);
  const matches = log.match(/^## Attempt /gm);
  return matches ? matches.length : 0;
}

function formatScores(scores) {
  if (!scores) return '_(none)_';
  return Object.entries(scores)
    .map(([k, v]) => `${k}=${v}`)
    .join(', ');
}
