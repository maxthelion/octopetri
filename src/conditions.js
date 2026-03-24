/**
 * Condition functions for the petri behaviour tree.
 * Each takes a WorldState object and returns a boolean.
 * Pure functions — no side effects.
 */

/** Standard inputs fail to produce usable output. */
export function hasRegression(state) {
  return state.hasRegression === true;
}

/** No baseline directory or it's empty — need to establish a benchmark. */
export function noBaseline(state) {
  return !state.hasBaseline;
}

/** Evidence directory exists but no verdict yet — judge needs to evaluate. */
export function evidenceAwaitingJudge(state) {
  return state.hasEvidence && !state.hasVerdict;
}

/** Verdict file exists — need to apply (promote or revert). */
export function verdictPending(state) {
  return state.hasVerdict === true;
}

/** Work item exists — a hypothesis is ready to be executed. */
export function workItemExists(state) {
  return state.hasWorkItem === true;
}

/** Always true — fallback to hypothesise. */
export function always() {
  return true;
}
