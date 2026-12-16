import { spawnSync } from 'node:child_process';

const msg = process.argv.slice(2).join(' ').trim() || `chore: update bigairport.blog (${new Date().toISOString().slice(0, 16).replace('T', ' ')})`;

function run(cmd, args, timeoutMs = 45000) {
  const res = spawnSync(cmd, args, {
    stdio: 'inherit',
    timeout: timeoutMs,
    env: {
      ...process.env,
      GIT_TERMINAL_PROMPT: '0',
      GCM_INTERACTIVE: 'never',
      SKIP_AUTO_PUSH: '1',
    },
  });
  if (res.error) {
    console.error(`[auto-push] Failed or timed out (${timeoutMs}ms):`, res.error.message);
    process.exit(1);
  }
  return res.status ?? 0;
}

const status = spawnSync('git', ['status', '--porcelain'], { encoding: 'utf8' });
if ((status.stdout || '').trim().length > 0) {
  run('git', ['add', '-A']);
  const commitCode = run('git', ['commit', '-m', msg]);
  if (commitCode !== 0) process.exit(commitCode);
}

console.log('[auto-push] Pushing to origin/main with hard 45s timeout...');
const pushCode = run('git', ['push', 'origin', 'main'], 45000);
process.exit(pushCode);
