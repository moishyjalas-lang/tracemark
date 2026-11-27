import test from 'node:test';
import assert from 'node:assert/strict';
import { buildBadge, buildHumanPolicy, buildNginx, buildPolicy, buildRobots } from '../src/build.mjs';

test('discovery profile contains documented training crawler requests', () => {
  const robots = buildRobots({ accessProfile: 'discovery' });
  for (const agent of ['GPTBot', 'ClaudeBot', 'Google-Extended', 'Applebot-Extended', 'Amazonbot', 'MistralAI-Training', 'meta-externalagent']) {
    assert.match(robots, new RegExp(`User-agent: ${agent}`));
  }
  assert.doesNotMatch(robots, /ChatGPT-User/);
});

test('block-known-ai adds user-directed agents and a custom blacklist', () => {
  const robots = buildRobots({ accessProfile: 'block-known-ai', additionalBlockedAgents: ['ExampleBot'] });
  assert.match(robots, /User-agent: ChatGPT-User/);
  assert.match(robots, /User-agent: Claude-User/);
  assert.match(robots, /User-agent: bingbot/);
  assert.match(robots, /User-agent: YouBot/);
  assert.match(robots, /User-agent: Kagibot/);
  assert.match(robots, /User-agent: ExampleBot/);
  assert.match(buildNginx({ accessProfile: 'block-known-ai' }), /return 403/);
});

test('Nginx snippet leaves the host application routing untouched', () => {
  const snippet = buildNginx({ accessProfile: 'read-only' });
  assert.match(snippet, /return 405/);
  assert.doesNotMatch(snippet, /^\s*try_files\s/m);
  assert.doesNotMatch(snippet, /^\s*proxy_pass\s/m);
});

test('lockdown requests no cooperative public crawling', () => {
  assert.match(buildRobots({ accessProfile: 'lockdown' }), /User-agent: \*/);
});

test('badge inherits the host site color and exposes human policy text', () => {
  const badge = buildBadge({ policyUrl: '/ai-use-policy', label: 'Original Work Policy' });
  assert.match(badge, /color:inherit/);
  assert.match(badge, /Original Work Policy/);
  assert.match(badge, /aria-label=/);
});

test('policy does not claim ownership of a general layout', () => {
  const policy = buildPolicy({ owner: 'Example', rightsContact: 'rights@example.test', policyUrl: '/ai-use-policy', accessProfile: 'read-only', contentUseLevel: 'original-alternative' });
  assert.match(policy, /general layouts/);
  assert.match(policy, /read-only/);
  assert.match(policy, /policyClauses/);
  assert.match(policy, /No permission is granted/);
  assert.match(policy, /original-alternative/);
});

test('human policy asks assistants for an original alternative without promising a universal block', () => {
  const policy = buildHumanPolicy({ owner: 'Example Co.', rightsContact: 'rights@example.test', accessProfile: 'read-only', contentUseLevel: 'original-alternative' });
  assert.match(policy, /genuinely original alternative/);
  assert.match(policy, /read-only/);
  assert.doesNotMatch(policy, /every AI/);
  assert.match(policy, /Content-use level/);
  assert.match(policy, /Not permitted by this declaration/);
});

test('unknown content-use level fails loudly instead of silently weakening policy', () => {
  assert.throws(() => buildPolicy({ contentUseLevel: 'anything-goes' }), /Unknown contentUseLevel/);
});
