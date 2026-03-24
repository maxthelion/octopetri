import { describe, it, expect } from 'vitest';
import { evaluate } from '../src/tree/evaluate.js';
import { defaultTree } from '../src/tree/default-tree.js';

describe('default tree integration', () => {
  it('selects fix-regression when regression detected', () => {
    const state = { hasRegression: true, hasBaseline: true };
    expect(evaluate(defaultTree, state).action).toBe('fix-regression');
  });

  it('selects establish-baseline when no baseline', () => {
    const state = { hasRegression: false, hasBaseline: false };
    expect(evaluate(defaultTree, state).action).toBe('establish-baseline');
  });

  it('selects spawn-judge when evidence exists without verdict', () => {
    const state = { hasRegression: false, hasBaseline: true, hasEvidence: true, hasVerdict: false };
    expect(evaluate(defaultTree, state).action).toBe('spawn-judge');
  });

  it('selects apply-verdict when verdict exists', () => {
    const state = { hasRegression: false, hasBaseline: true, hasEvidence: true, hasVerdict: true };
    expect(evaluate(defaultTree, state).action).toBe('apply-verdict');
  });

  it('selects execute-mutation when work item exists', () => {
    const state = {
      hasRegression: false, hasBaseline: true,
      hasEvidence: false, hasVerdict: false, hasWorkItem: true,
    };
    expect(evaluate(defaultTree, state).action).toBe('execute-mutation');
  });

  it('falls through to hypothesise when nothing else matches', () => {
    const state = {
      hasRegression: false, hasBaseline: true,
      hasEvidence: false, hasVerdict: false, hasWorkItem: false,
    };
    expect(evaluate(defaultTree, state).action).toBe('hypothesise');
  });

  it('regression takes priority over everything', () => {
    const state = {
      hasRegression: true, hasBaseline: false,
      hasEvidence: true, hasVerdict: true, hasWorkItem: true,
    };
    expect(evaluate(defaultTree, state).action).toBe('fix-regression');
  });

  it('verdict takes priority over work item', () => {
    const state = {
      hasRegression: false, hasBaseline: true,
      hasEvidence: false, hasVerdict: true, hasWorkItem: true,
    };
    expect(evaluate(defaultTree, state).action).toBe('apply-verdict');
  });
});
