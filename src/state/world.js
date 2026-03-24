import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

/**
 * Read the .petri/ filesystem into a WorldState snapshot.
 * Pure read — no mutations.
 */
export function readWorldState(root) {
  const petriDir = join(root, '.petri');

  return {
    root,
    petriDir,
    hasBaseline: dirHasFiles(join(petriDir, 'baseline')),
    hasEvidence: dirHasFiles(join(petriDir, 'evidence')),
    hasVerdict: existsSync(join(petriDir, 'state', 'verdict.md')),
    hasWorkItem: existsSync(join(petriDir, 'state', 'work-item.md')),
    hasRegression: readRegressionState(petriDir),
    inboxMessages: readInbox(petriDir),
  };
}

function dirHasFiles(dir) {
  if (!existsSync(dir)) return false;
  const entries = readdirSync(dir).filter((f) => f !== '.gitkeep');
  return entries.length > 0;
}

function readRegressionState(petriDir) {
  const marker = join(petriDir, 'state', 'seeds-ok');
  // If the marker exists, seeds are fine. If state dir exists but no marker, regression.
  // If state dir doesn't exist, no regression (hasn't been checked yet — baseline will handle it).
  const stateDir = join(petriDir, 'state');
  if (!existsSync(stateDir)) return false;
  if (existsSync(marker)) return false;
  // State dir exists but seeds-ok doesn't — check if regression-check has been attempted
  const regressionDir = join(stateDir, 'regression-check');
  return existsSync(regressionDir);
}

function readInbox(petriDir) {
  const inboxDir = join(petriDir, 'inbox');
  if (!existsSync(inboxDir)) return [];
  return readdirSync(inboxDir)
    .filter((f) => f.endsWith('.md'))
    .map((f) => ({
      name: f,
      content: readFileSync(join(inboxDir, f), 'utf-8'),
    }));
}
