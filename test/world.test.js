import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { readWorldState } from '../src/state/world.js';
import { mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';

describe('readWorldState', () => {
  let root;

  beforeEach(() => {
    root = join(tmpdir(), `petri-test-${Date.now()}`);
    mkdirSync(join(root, '.petri', 'state'), { recursive: true });
    mkdirSync(join(root, '.petri', 'baseline'), { recursive: true });
    mkdirSync(join(root, '.petri', 'evidence'), { recursive: true });
    mkdirSync(join(root, '.petri', 'inbox'), { recursive: true });
  });

  afterEach(() => {
    rmSync(root, { recursive: true, force: true });
  });

  it('reports no baseline when baseline dir is empty', () => {
    const state = readWorldState(root);
    expect(state.hasBaseline).toBe(false);
  });

  it('reports baseline when baseline dir has files', () => {
    writeFileSync(join(root, '.petri', 'baseline', 'metrics.json'), '{}');
    const state = readWorldState(root);
    expect(state.hasBaseline).toBe(true);
  });

  it('detects evidence', () => {
    writeFileSync(join(root, '.petri', 'evidence', 'metrics.json'), '{}');
    const state = readWorldState(root);
    expect(state.hasEvidence).toBe(true);
  });

  it('detects verdict', () => {
    writeFileSync(join(root, '.petri', 'state', 'verdict.md'), 'KEEP');
    const state = readWorldState(root);
    expect(state.hasVerdict).toBe(true);
  });

  it('detects work item', () => {
    writeFileSync(join(root, '.petri', 'state', 'work-item.md'), '# Work');
    const state = readWorldState(root);
    expect(state.hasWorkItem).toBe(true);
  });

  it('reads inbox messages', () => {
    writeFileSync(join(root, '.petri', 'inbox', 'hint.md'), 'Try reducing grid bias');
    const state = readWorldState(root);
    expect(state.inboxMessages).toHaveLength(1);
    expect(state.inboxMessages[0].name).toBe('hint.md');
    expect(state.inboxMessages[0].content).toContain('grid bias');
  });

  it('no regression when state dir has seeds-ok marker', () => {
    writeFileSync(join(root, '.petri', 'state', 'seeds-ok'), '');
    const state = readWorldState(root);
    expect(state.hasRegression).toBe(false);
  });

  it('regression when regression-check exists but no seeds-ok', () => {
    mkdirSync(join(root, '.petri', 'state', 'regression-check'), { recursive: true });
    const state = readWorldState(root);
    expect(state.hasRegression).toBe(true);
  });
});
