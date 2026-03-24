import { readWorldState } from '../state/world.js';
import { loadConfig } from '../config.js';
import { readFitnessLog } from '../state/fitness-log.js';
import { defaultTree } from '../tree/default-tree.js';
import { evaluate } from '../tree/evaluate.js';

export async function status(root) {
  const state = readWorldState(root);
  state.config = loadConfig(root);
  const result = evaluate(defaultTree, state);

  console.log('[petri] Status');
  console.log('  Baseline:', state.hasBaseline ? 'yes' : 'no');
  console.log('  Evidence:', state.hasEvidence ? 'yes' : 'no');
  console.log('  Verdict:', state.hasVerdict ? 'yes' : 'no');
  console.log('  Work item:', state.hasWorkItem ? 'yes' : 'no');
  console.log('  Regression:', state.hasRegression ? 'YES' : 'no');
  console.log('  Inbox:', state.inboxMessages.length, 'message(s)');
  console.log('  Next action:', result.action || '(none)');

  const log = readFitnessLog(root);
  const attempts = (log.match(/^## Attempt /gm) || []).length;
  console.log('  Attempts so far:', attempts);
}
