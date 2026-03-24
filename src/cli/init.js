import { existsSync, mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const templatesDir = join(__dirname, '..', '..', 'templates');

const DIRS = [
  '.petri',
  '.petri/baseline',
  '.petri/evidence',
  '.petri/state',
  '.petri/inbox',
];

const TEMPLATES = [
  { src: 'config.yaml', dest: '.petri/config.yaml' },
  { src: 'rubric.md', dest: '.petri/rubric.md' },
  { src: 'review-guide.md', dest: '.petri/review-guide.md' },
];

export async function init(root) {
  console.log('[petri] Initialising .petri/ in', root);

  // Create directories
  for (const dir of DIRS) {
    const full = join(root, dir);
    if (!existsSync(full)) {
      mkdirSync(full, { recursive: true });
      console.log(`  created ${dir}/`);
    }
  }

  // Copy templates (don't overwrite existing)
  for (const { src, dest } of TEMPLATES) {
    const fullDest = join(root, dest);
    if (existsSync(fullDest)) {
      console.log(`  skipped ${dest} (already exists)`);
      continue;
    }
    const content = readFileSync(join(templatesDir, src), 'utf-8');
    writeFileSync(fullDest, content, 'utf-8');
    console.log(`  created ${dest}`);
  }

  // Create empty fitness log if missing
  const fitnessLog = join(root, '.petri', 'fitness-log.md');
  if (!existsSync(fitnessLog)) {
    writeFileSync(fitnessLog, '# Fitness Log\n\n', 'utf-8');
    console.log('  created .petri/fitness-log.md');
  }

  // Add .gitkeep files to empty dirs
  for (const dir of ['baseline', 'evidence', 'state', 'inbox']) {
    const keepFile = join(root, '.petri', dir, '.gitkeep');
    if (!existsSync(keepFile)) {
      writeFileSync(keepFile, '', 'utf-8');
    }
  }

  // Suggest .gitignore entries
  console.log(`
[petri] Done. You may want to add to your .gitignore:

  .petri/baseline/
  .petri/evidence/
  .petri/state/

And keep tracked:
  .petri/config.yaml
  .petri/rubric.md
  .petri/review-guide.md
  .petri/fitness-log.md
  .petri/inbox/
`);
}
