export const trainingAgents = [
  'GPTBot',
  'ClaudeBot',
  'Google-Extended',
  'Applebot-Extended',
  'Amazonbot',
  'MistralAI-Training',
  'meta-externalagent'
];

// Search bots are separate from training bots: blocking these can remove a site
// from AI/search answers and, for Bing, Microsoft Copilot grounding.
export const searchAgents = [
  'OAI-SearchBot', 'Claude-SearchBot', 'Amzn-SearchBot', 'MistralAI-Index',
  'meta-webindexer', 'PerplexityBot', 'bingbot', 'YouBot', 'Kagibot'
];
// These are documented as fetching pages at a user's direction. Some providers
// say robots.txt may not apply, so server-side enforcement is the stronger layer.
export const userDirectedAgents = [
  'ChatGPT-User', 'Claude-User', 'Amzn-User', 'MistralAI-User', 'Perplexity-User'
];
export const safeReadMethods = new Set(['GET', 'HEAD', 'OPTIONS']);

export const accessProfiles = {
  discovery: 'discovery',
  readOnly: 'read-only',
  blockKnownAi: 'block-known-ai',
  lockdown: 'lockdown'
};

export function knownAgents({ includeUserDirected = false, additionalBlockedAgents = [] } = {}) {
  return [...trainingAgents, ...searchAgents, ...(includeUserDirected ? userDirectedAgents : []), ...additionalBlockedAgents];
}

export function hasNamedAgent(userAgent = '', agents = []) {
  const normalized = String(userAgent).toLowerCase();
  return agents.some((agent) => normalized.includes(String(agent).toLowerCase()));
}

export function shouldBlockUserAgent(userAgent = '', { blockUserDirectedAgents = false, additionalBlockedAgents = [] } = {}) {
  return hasNamedAgent(userAgent, [...trainingAgents, ...(blockUserDirectedAgents ? userDirectedAgents : []), ...additionalBlockedAgents]);
}

export function applyAiGuard(request, response, options = {}) {
  if (!shouldBlockUserAgent(request.headers['user-agent'], options)) return false;
  response.statusCode = 403;
  response.setHeader('content-type', 'text/plain; charset=utf-8');
  response.end('Automated access policy: this crawler is not permitted.');
  return true;
}

export function applyCrawlerAccessProfile(request, response, { profile = accessProfiles.discovery, additionalBlockedAgents = [] } = {}) {
  const userAgent = request.headers['user-agent'];
  const method = String(request.method || 'GET').toUpperCase();
  const allAgents = knownAgents({ includeUserDirected: true, additionalBlockedAgents });
  const namedAgent = hasNamedAgent(userAgent, allAgents);

  if (profile === accessProfiles.discovery) return false;

  if (profile === accessProfiles.readOnly && namedAgent && !safeReadMethods.has(method)) {
    response.statusCode = 405;
    response.setHeader('allow', 'GET, HEAD, OPTIONS');
    response.setHeader('content-type', 'text/plain; charset=utf-8');
    response.end('Crawler access is read-only. State-changing requests are not permitted.');
    return true;
  }

  if ((profile === accessProfiles.blockKnownAi || profile === accessProfiles.lockdown) && namedAgent) {
    response.statusCode = 403;
    response.setHeader('content-type', 'text/plain; charset=utf-8');
    response.end('Automated access policy: this crawler is not permitted.');
    return true;
  }
  return false;
}
