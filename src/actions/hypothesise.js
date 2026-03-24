import { readFitnessLog } from '../state/fitness-log.js';
import { writeFileSync, existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

/**
 * Default hypothesise action.
 *
 * Reads fitness log and inbox, writes a work-item.md for the next mutation.
 * This is a stub — real projects should provide their own hypothesise action
 * that understands their domain. This one writes a placeholder prompting the
 * user to implement a custom hypothesiser.
 */
export async function run(root, state) {
  const fitnessLog = readFitnessLog(root);
  const inbox = state.inboxMessages;
  const config = state.config || {};

  // Determine if this is an exploration tick (20% by default)
  const budget = config.explorationBudget ?? 0.2;
  const isExploration = Math.random() < budget;

  const inboxContext = inbox.length > 0
    ? `\n\nInbox messages (read with priority):\n${inbox.map((m) => `- ${m.name}: ${m.content}`).join('\n')}`
    : '';

  const workItem = `# Work Item

**Type**: ${isExploration ? 'exploration (unconventional)' : 'incremental mutation'}
**Created**: ${new Date().toISOString()}

## Context

${fitnessLog ? 'See .petri/fitness-log.md for history of previous attempts.' : 'No previous attempts — this is the first hypothesis.'}
${inboxContext}

## TODO

This is a stub work item from octopetri's default hypothesise action.
Replace this with a custom hypothesise action that understands your domain:

1. Set \`actionsDir\` in .petri/config.yaml to point to your actions directory
2. Create a \`hypothesise.js\` that exports \`async function run(root, state)\`
3. Your action should read the fitness log, inbox, and baseline metrics
4. Write a specific hypothesis to .petri/state/work-item.md
`;

  writeFileSync(join(root, '.petri', 'state', 'work-item.md'), workItem, 'utf-8');
  console.log('[petri] Wrote stub work item. Implement a custom hypothesise action for your domain.');
}
