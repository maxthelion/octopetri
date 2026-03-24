import { describe, it, expect } from 'vitest';
import { evaluate } from '../src/tree/evaluate.js';

describe('evaluate', () => {
  it('selector returns first successful child', () => {
    const tree = {
      type: 'selector',
      name: 'root',
      children: [
        {
          type: 'sequence',
          name: 'first',
          children: [
            { type: 'condition', name: 'false-cond', check: () => false },
            { type: 'action', name: 'action-a', action: 'action-a' },
          ],
        },
        {
          type: 'sequence',
          name: 'second',
          children: [
            { type: 'condition', name: 'true-cond', check: () => true },
            { type: 'action', name: 'action-b', action: 'action-b' },
          ],
        },
      ],
    };
    const result = evaluate(tree, {});
    expect(result).toEqual({ status: 'success', action: 'action-b' });
  });

  it('selector returns failure when no child succeeds', () => {
    const tree = {
      type: 'selector',
      name: 'root',
      children: [
        {
          type: 'sequence',
          name: 'only',
          children: [
            { type: 'condition', name: 'false-cond', check: () => false },
            { type: 'action', name: 'action-a', action: 'action-a' },
          ],
        },
      ],
    };
    const result = evaluate(tree, {});
    expect(result).toEqual({ status: 'failure', action: null });
  });

  it('selector returns first matching — priority order matters', () => {
    const tree = {
      type: 'selector',
      name: 'root',
      children: [
        {
          type: 'sequence',
          name: 'high-priority',
          children: [
            { type: 'condition', name: 'true', check: () => true },
            { type: 'action', name: 'urgent', action: 'urgent' },
          ],
        },
        {
          type: 'sequence',
          name: 'low-priority',
          children: [
            { type: 'condition', name: 'also-true', check: () => true },
            { type: 'action', name: 'normal', action: 'normal' },
          ],
        },
      ],
    };
    const result = evaluate(tree, {});
    expect(result.action).toBe('urgent');
  });

  it('sequence fails if any child fails', () => {
    const tree = {
      type: 'sequence',
      name: 'seq',
      children: [
        { type: 'condition', name: 'true', check: () => true },
        { type: 'condition', name: 'false', check: () => false },
        { type: 'action', name: 'action', action: 'never-reached' },
      ],
    };
    const result = evaluate(tree, {});
    expect(result.status).toBe('failure');
  });

  it('passes state to condition checks', () => {
    const tree = {
      type: 'selector',
      name: 'root',
      children: [
        {
          type: 'sequence',
          name: 'check-state',
          children: [
            { type: 'condition', name: 'check', check: (s) => s.ready === true },
            { type: 'action', name: 'go', action: 'go' },
          ],
        },
      ],
    };
    expect(evaluate(tree, { ready: false }).status).toBe('failure');
    expect(evaluate(tree, { ready: true }).action).toBe('go');
  });
});
