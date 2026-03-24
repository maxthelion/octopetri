import { describe, it, expect } from 'vitest';
import {
  hasRegression,
  noBaseline,
  evidenceAwaitingJudge,
  verdictPending,
  workItemExists,
  always,
} from '../src/conditions.js';

describe('conditions', () => {
  it('hasRegression', () => {
    expect(hasRegression({ hasRegression: true })).toBe(true);
    expect(hasRegression({ hasRegression: false })).toBe(false);
    expect(hasRegression({})).toBe(false);
  });

  it('noBaseline', () => {
    expect(noBaseline({ hasBaseline: false })).toBe(true);
    expect(noBaseline({ hasBaseline: true })).toBe(false);
    expect(noBaseline({})).toBe(true);
  });

  it('evidenceAwaitingJudge', () => {
    expect(evidenceAwaitingJudge({ hasEvidence: true, hasVerdict: false })).toBe(true);
    expect(evidenceAwaitingJudge({ hasEvidence: true, hasVerdict: true })).toBe(false);
    expect(evidenceAwaitingJudge({ hasEvidence: false, hasVerdict: false })).toBe(false);
  });

  it('verdictPending', () => {
    expect(verdictPending({ hasVerdict: true })).toBe(true);
    expect(verdictPending({ hasVerdict: false })).toBe(false);
  });

  it('workItemExists', () => {
    expect(workItemExists({ hasWorkItem: true })).toBe(true);
    expect(workItemExists({ hasWorkItem: false })).toBe(false);
  });

  it('always returns true', () => {
    expect(always()).toBe(true);
    expect(always({})).toBe(true);
  });
});
