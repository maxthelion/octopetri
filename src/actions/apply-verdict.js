import { readFileSync, existsSync, rmSync, cpSync } from 'node:fs';
import { join } from 'node:path';
import { appendToFitnessLog } from '../state/fitness-log.js';

/**
 * Apply the judge's verdict.
 * If KEEP: promote evidence to baseline, log success.
 * If REJECT: discard evidence, log failure.
 * Either way: clean up state/verdict.md, state/work-item.md, evidence/.
 */
export async function run(root, state) {
  const verdictPath = join(root, '.petri', 'state', 'verdict.md');
  const verdict = readFileSync(verdictPath, 'utf-8');

  const isKeep = /\bKEEP\b/i.test(verdict);
  const workItemPath = join(root, '.petri', 'state', 'work-item.md');
  const hypothesis = existsSync(workItemPath)
    ? extractHypothesis(readFileSync(workItemPath, 'utf-8'))
    : '(unknown)';

  // Read evidence metrics if available
  const evidenceMetrics = readMetrics(join(root, '.petri', 'evidence', 'metrics.json'));

  if (isKeep) {
    console.log('[petri] Verdict: KEEP — promoting evidence to baseline');
    const evidenceDir = join(root, '.petri', 'evidence');
    const baselineDir = join(root, '.petri', 'baseline');

    // Clear old baseline, copy evidence in
    if (existsSync(baselineDir)) {
      rmSync(baselineDir, { recursive: true });
    }
    cpSync(evidenceDir, baselineDir, { recursive: true });
  } else {
    console.log('[petri] Verdict: REJECT — discarding evidence');
  }

  // Log to fitness log
  appendToFitnessLog(root, {
    hypothesis,
    scores: evidenceMetrics,
    verdict: isKeep ? `KEEP — ${extractReasoning(verdict)}` : `REJECT — ${extractReasoning(verdict)}`,
    baselineUpdated: isKeep,
  });

  // Clean up
  cleanup(root);
}

function extractHypothesis(workItem) {
  const match = workItem.match(/^##?\s*Hypothesis\s*\n+(.*)/m);
  return match ? match[1].trim() : workItem.split('\n').find((l) => l.trim()) || '(unknown)';
}

function extractReasoning(verdict) {
  const lines = verdict.split('\n').filter((l) => l.trim());
  return lines.slice(0, 2).join(' ').substring(0, 200);
}

function readMetrics(path) {
  if (!existsSync(path)) return null;
  try {
    return JSON.parse(readFileSync(path, 'utf-8'));
  } catch {
    return null;
  }
}

function cleanup(root) {
  const paths = [
    join(root, '.petri', 'state', 'verdict.md'),
    join(root, '.petri', 'state', 'work-item.md'),
    join(root, '.petri', 'evidence'),
  ];
  for (const p of paths) {
    if (existsSync(p)) rmSync(p, { recursive: true });
  }
}
