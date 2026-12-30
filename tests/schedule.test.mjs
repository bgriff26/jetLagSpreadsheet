import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

test('weekly refresh has an off-hour primary and next-day recovery',()=>{
  const workflow=readFileSync('.github/workflows/deploy.yml','utf8');
  const schedules=[...workflow.matchAll(/^    - cron: '([^']+)'(?:\s*#.*)?\s*$/gm)].map(m=>m[1]);
  assert.deepEqual(schedules,['23 16 * * 2','43 21 * * 3']);
  assert.match(workflow,/github\.event_name == 'schedule' \|\| inputs\.refresh/);
  assert.match(workflow,/cancel-in-progress: false/);
});
