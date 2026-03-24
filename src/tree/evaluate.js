/**
 * Pure behaviour tree evaluator.
 * Input: tree node + world state. Output: { status, action }.
 * No side effects, fully deterministic.
 */

export function evaluate(node, state) {
  switch (node.type) {
    case 'selector':
      return evaluateSelector(node, state);
    case 'sequence':
      return evaluateSequence(node, state);
    case 'condition':
      return evaluateCondition(node, state);
    case 'action':
      return { status: 'success', action: node.action };
    default:
      return { status: 'failure', action: null };
  }
}

function evaluateSelector(node, state) {
  for (const child of node.children) {
    const result = evaluate(child, state);
    if (result.status === 'success') return result;
  }
  return { status: 'failure', action: null };
}

function evaluateSequence(node, state) {
  let lastResult = { status: 'failure', action: null };
  for (const child of node.children) {
    lastResult = evaluate(child, state);
    if (lastResult.status === 'failure') return lastResult;
  }
  return lastResult;
}

function evaluateCondition(node, state) {
  const passed = node.check(state);
  return { status: passed ? 'success' : 'failure', action: null };
}
