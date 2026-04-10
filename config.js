// config.js — Edit this file to customise for your product
const CONFIG = {
  name: 'Discovery Tree',
  tagline: 'Opportunity Solution Tree',
  storageKey: 'discovery-tree',

  ai: {
    model: 'claude-sonnet-4-6',
    maxTokens: 2000,
    systemPrompt: 'You are a senior product manager generating a Discovery Brief from an Opportunity Solution Tree. Reference actual data (vote counts, competitor features, experiment results) when available.'
  }
};

if (typeof module !== 'undefined') module.exports = { CONFIG };
