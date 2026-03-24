import { readWorldState } from './state/world.js';
import { defaultTree } from './tree/default-tree.js';
import { evaluate } from './tree/evaluate.js';
import { loadConfig } from './config.js';
import { resolve } from 'node:path';

/**
 * Run one tick of the petri loop.
 *
 * Reads world state, evaluates the behaviour tree, dispatches one action.
 * Options:
 *   root - project root (defaults to cwd)
 *   tree - custom tree (defaults to the standard petri tree)
 *   actions - map of action name → async function(root, state)
 */
export async function tick(options = {}) {
  const root = resolve(options.root || process.cwd());
  const tree = options.tree || defaultTree;
  const actions = options.actions || {};

  const config = loadConfig(root);
  const state = readWorldState(root);
  state.config = config;

  const result = evaluate(tree, state);

  if (result.status === 'failure' || !result.action) {
    console.log('[petri] No action selected.');
    return { action: null, state };
  }

  console.log(`[petri] Selected action: ${result.action}`);

  // Try custom actions first, then built-in actions directory
  const actionFn = actions[result.action] || await loadAction(result.action);

  if (!actionFn) {
    console.log(`[petri] No handler for action: ${result.action}`);
    return { action: result.action, state, error: 'no-handler' };
  }

  await actionFn(root, state);
  console.log(`[petri] Action ${result.action} complete.`);
  return { action: result.action, state };
}

async function loadAction(name) {
  try {
    const mod = await import(`./actions/${name}.js`);
    return mod.run;
  } catch {
    return null;
  }
}
