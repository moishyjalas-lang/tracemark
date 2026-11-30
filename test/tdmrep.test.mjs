import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  absolutePolicyUrl, buildStaticHeaders, buildTdmMeta, buildTdmRep, safetyReport
} from '../src/build.mjs';

const base = {
  siteUrl: 'https://example.com',
  policyUrl: '/ai-use-policy',
  owner: 'Owner',
  rightsContact: 'a@b.com'
};

test('tdmrep.json is an array, per the spec, even with one rule', () => {
  const parsed = JSON.parse(buildTdmRep(base));
  assert.ok(Array.isArray(parsed), 'top level must be an array');
  assert.equal(parsed.length, 1);
});

test('the rule carries the two required fields with legal values', () => {
  const [rule] = JSON.parse(buildTdmRep(base));
  assert.equal(rule.location, '/');
  // 1 means reserved. Any value other than 0 or 1 is a protocol error that
  // agents are told to treat as unset, which would silently void the opt-out.
  assert.equal(rule['tdm-reservation'], 1);
  assert.equal(typeof rule['tdm-reservation'], 'number');
});

test('tdm-policy is an absolute URL, or absent -- never a bare path', () => {
  const [withSite] = JSON.parse(buildTdmRep(base));
  assert.equal(withSite['tdm-policy'], 'https://example.com/ai-use-policy');

  const [noSite] = JSON.parse(buildTdmRep({ policyUrl: '/ai-use-policy' }));
  assert.ok(!('tdm-policy' in noSite), 'a bare path must be omitted, not written');
});

test('a policyUrl that is already absolute is passed through unchanged', () => {
  assert.equal(
    absolutePolicyUrl({ policyUrl: 'https://other.test/policy' }),
    'https://other.test/policy'
  );
});

test('a trailing slash on siteUrl does not produce a double slash', () => {
  assert.equal(
    absolutePolicyUrl({ siteUrl: 'https://example.com/', policyUrl: '/p' }),
    'https://example.com/p'
  );
});

test('_headers uses the Cloudflare Pages and Netlify format', () => {
  const headers = buildStaticHeaders(base);
  assert.match(headers, /^\/\*$/m, 'needs a /* path block');
  assert.match(headers, /^ {2}tdm-reservation: 1$/m, 'two-space indent is the format');
  assert.match(headers, /^ {2}tdm-policy: https:\/\/example\.com\/ai-use-policy$/m);
});

test('the meta tags are emitted in the documented form', () => {
  const meta = buildTdmMeta(base);
  assert.match(meta, /<meta name="tdm-reservation" content="1">/);
  assert.match(meta, /<meta name="tdm-policy" content="https:\/\/example\.com\/ai-use-policy">/);
});

test('lockdown is refused unless it is confirmed explicitly', () => {
  const unconfirmed = safetyReport({ ...base, accessProfile: 'lockdown' });
  assert.equal(unconfirmed.errors.length, 1, 'must be a blocking error, not a warning');
  assert.match(unconfirmed.warnings.join(' '), /Googlebot/);

  const confirmed = safetyReport({ ...base, accessProfile: 'lockdown', confirmLockdown: true });
  assert.equal(confirmed.errors.length, 0);
  assert.equal(confirmed.warnings.length, 1, 'confirming does not remove the warning');
});

test('block-known-ai warns about Bing and about user-directed fetches', () => {
  const { warnings } = safetyReport({ ...base, accessProfile: 'block-known-ai' });
  const text = warnings.join(' ');
  assert.match(text, /bingbot/);
  assert.match(text, /Claude-User|ChatGPT-User/);
});

test('naming Googlebot in additionalBlockedAgents is a hard error', () => {
  for (const name of ['Googlebot', 'googlebot', 'Google-InspectionTool']) {
    const { errors } = safetyReport({ ...base, additionalBlockedAgents: [name] });
    assert.equal(errors.length, 1, `${name} must be refused`);
    assert.match(errors[0], /removes the site from Google/);
  }
});

test('Google-Extended is explained rather than warned about', () => {
  const { warnings, errors, notes } = safetyReport(base);
  assert.equal(errors.length, 0);
  assert.equal(warnings.length, 0, 'the default profile is safe and must not cry wolf');
  assert.match(notes.join(' '), /Google-Extended/);
});

test('a missing siteUrl is reported as a note, not an error', () => {
  const { errors, notes } = safetyReport({ policyUrl: '/p' });
  assert.equal(errors.length, 0);
  assert.match(notes.join(' '), /siteUrl/);
});
