import http from 'node:http';
import { once } from 'node:events';
import test from 'node:test';
import assert from 'node:assert/strict';
import { applyAiGuard, applyCrawlerAccessProfile } from '../src/server-guard.mjs';

test('block-known-ai guard actively returns 403 for a named training crawler', async (t) => {
  const server = http.createServer((request, response) => {
    if (!applyAiGuard(request, response)) response.end('public page');
  });
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  t.after(() => server.close());
  const { port } = server.address();
  const blocked = await fetch(`http://127.0.0.1:${port}/`, { headers: { 'user-agent': 'GPTBot/1.0' } });
  const allowed = await fetch(`http://127.0.0.1:${port}/`, { headers: { 'user-agent': 'Mozilla/5.0' } });
  assert.equal(blocked.status, 403);
  assert.equal(allowed.status, 200);
});

test('read-only profile permits named crawler reads and rejects crawler writes', async () => {
  const response = { statusCode: 200, headers: {}, setHeader(k, v) { this.headers[k] = v; }, end() {} };
  const read = applyCrawlerAccessProfile({ method: 'GET', headers: { 'user-agent': 'OAI-SearchBot/1.0' } }, response, { profile: 'read-only' });
  const write = applyCrawlerAccessProfile({ method: 'POST', headers: { 'user-agent': 'OAI-SearchBot/1.0' } }, response, { profile: 'read-only' });
  assert.equal(read, false);
  assert.equal(write, true);
  assert.equal(response.statusCode, 405);
});

test('block-known-ai profile applies a custom blacklist', () => {
  const response = { statusCode: 200, setHeader() {}, end() {} };
  const blocked = applyCrawlerAccessProfile({ method: 'GET', headers: { 'user-agent': 'ExampleBot/1.0' } }, response, { profile: 'block-known-ai', additionalBlockedAgents: ['ExampleBot'] });
  assert.equal(blocked, true);
  assert.equal(response.statusCode, 403);
});
