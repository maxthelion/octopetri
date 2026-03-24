import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import yaml from 'js-yaml';

const DEFAULTS = {
  explorationBudget: 0.2,
  regressionThreshold: 0.2,
  standardInputs: [],
  actionsDir: null,
  tier2Metrics: [],
};

/**
 * Load .petri/config.yaml, merged with defaults.
 */
export function loadConfig(root) {
  const configPath = join(root, '.petri', 'config.yaml');
  if (!existsSync(configPath)) return { ...DEFAULTS };

  const raw = readFileSync(configPath, 'utf-8');
  const parsed = yaml.load(raw) || {};
  return { ...DEFAULTS, ...parsed };
}
