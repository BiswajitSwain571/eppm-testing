#!/usr/bin/env node
/**
 * Git automation agent.
 *
 * Usage:
 *   npm run git:sync                    Pull → stage all → auto-commit → push
 *   npm run git:sync -- --message "msg" Use a custom commit message
 *   npm run git:sync -- --pull-only     Only pull, skip commit/push
 *   npm run git:sync -- --no-push       Commit but don't push
 *   npm run git:sync -- --dry-run       Show what would happen, make no changes
 */

import { execSync, spawnSync } from 'child_process';
import { parseArgs } from 'util';

const { values } = parseArgs({
  args: process.argv.slice(2),
  options: {
    message:   { type: 'string'  },
    'pull-only': { type: 'boolean' },
    'no-push':   { type: 'boolean' },
    'dry-run':   { type: 'boolean' },
  },
  allowPositionals: false,
});

const DRY = values['dry-run'] ?? false;

function run(cmd: string, label: string): string {
  if (DRY) {
    console.log(`  [dry-run] ${cmd}`);
    return '';
  }
  try {
    const out = execSync(cmd, { encoding: 'utf8', stdio: ['pipe', 'pipe', 'pipe'] });
    return out.trim();
  } catch (err: any) {
    console.error(`\n  Error during "${label}":`);
    console.error(err.stderr?.trim() ?? err.message);
    process.exit(1);
  }
}

function runSafe(cmd: string): string {
  const result = spawnSync(cmd, { shell: true, encoding: 'utf8' });
  return result.stdout?.trim() ?? '';
}

function header(msg: string) {
  console.log(`\n${'─'.repeat(50)}`);
  console.log(`  ${msg}`);
  console.log('─'.repeat(50));
}

function buildCommitMessage(): string {
  if (values.message) return values.message;

  const now   = new Date();
  const stamp = now.toISOString().replace('T', ' ').slice(0, 16);

  // Count staged files by change type
  const status = runSafe('git status --short');
  if (!status) return `chore: sync [${stamp}]`;

  const lines = status.split('\n').filter(Boolean);
  const added    = lines.filter(l => l.startsWith('A') || l.startsWith('??')).length;
  const modified = lines.filter(l => l.startsWith('M') || l.startsWith(' M')).length;
  const deleted  = lines.filter(l => l.startsWith('D') || l.startsWith(' D')).length;

  const parts: string[] = [];
  if (added)    parts.push(`${added} added`);
  if (modified) parts.push(`${modified} modified`);
  if (deleted)  parts.push(`${deleted} deleted`);

  const summary = parts.length ? parts.join(', ') : `${lines.length} file(s) changed`;
  return `chore: ${summary} [${stamp}]`;
}

async function main() {
  console.log('\nGit Agent starting...');
  if (DRY) console.log('  Mode: DRY RUN — no changes will be made\n');

  // ── 1. Check we're inside a git repo ───────────────────────────────────────
  const repoRoot = runSafe('git rev-parse --show-toplevel');
  if (!repoRoot) {
    console.error('Not inside a git repository. Aborting.');
    process.exit(1);
  }

  // ── 2. Show current branch ─────────────────────────────────────────────────
  const branch = runSafe('git rev-parse --abbrev-ref HEAD');
  header(`Branch: ${branch}`);

  // ── 3. Pull ─────────────────────────────────────────────────────────────────
  header('Step 1/3 — Pull latest changes');
  const pullOut = run('git pull --rebase', 'git pull');
  console.log(pullOut || '  Already up to date.');

  if (values['pull-only']) {
    console.log('\nDone (--pull-only flag set, skipping commit/push).\n');
    return;
  }

  // ── 4. Check for changes ───────────────────────────────────────────────────
  header('Step 2/3 — Stage & commit');
  const statusOut = runSafe('git status --short');
  if (!statusOut) {
    console.log('  Nothing to commit — working tree clean.');
    console.log('\nDone.\n');
    return;
  }

  console.log('  Changes detected:');
  statusOut.split('\n').filter(Boolean).forEach(l => console.log(`    ${l}`));

  // Stage everything
  run('git add -A', 'git add');
  console.log('  Staged all changes.');

  const msg = buildCommitMessage();
  console.log(`  Commit message: "${msg}"`);

  run(`git commit -m "${msg.replace(/"/g, '\\"')}"`, 'git commit');
  console.log('  Commit created.');

  // ── 5. Push ─────────────────────────────────────────────────────────────────
  if (values['no-push']) {
    console.log('\n  Skipping push (--no-push flag set).');
    console.log('\nDone.\n');
    return;
  }

  header('Step 3/3 — Push to remote');
  // Use --set-upstream in case the branch has no tracking ref yet
  const pushOut = run(`git push --set-upstream origin ${branch}`, 'git push');
  console.log(pushOut || `  Pushed to origin/${branch}.`);

  console.log('\nAll done!\n');
}

main().catch(err => {
  console.error('\nUnexpected error:', err.message ?? err);
  process.exit(1);
});
