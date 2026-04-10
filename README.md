# Discovery Tree

Interactive Opportunity Solution Tree based on Teresa Torres' Continuous Discovery Habits framework. Map outcomes to opportunities, solutions, and experiments -- with AI-powered discovery briefs.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/forkable-factory/discovery-tree&env=ANTHROPIC_API_KEY&envDescription=Your%20Anthropic%20API%20key&envLink=https://console.anthropic.com/)

## What It Does

Build an Opportunity Solution Tree for your product. Map business outcomes to user opportunities, potential solutions, and experiments to validate assumptions. Score opportunities on customer value, business impact, and effort. Track assumption status from untested through validated. A signal inbox collects unprocessed product signals. Claude generates a Discovery Brief: top priority, untested assumptions, competitive context, and recommended experiments.

## Quick Start

1. Click "Deploy with Vercel" above
2. Add your `ANTHROPIC_API_KEY` when prompted
3. Done -- start building your tree

## Configure

Edit `config.js` to customise the AI prompt and storage key. Edit the DEFAULT_TREE and DEFAULT_SIGNALS in index.html to pre-seed with your product data.

## Run Locally

```bash
git clone https://github.com/forkable-factory/discovery-tree
cd discovery-tree
echo "ANTHROPIC_API_KEY=your-key-here" > .env.local
npx vercel dev
```

## Stack

- Vanilla HTML/CSS/JS (zero dependencies)
- Vercel serverless functions
- Claude API (Anthropic)

## Licence

MIT

---

Part of [Forkable Factory](https://github.com/forkable-factory) -- physical products should be developed the way software is.

Built by [Roman Martins](https://romanmartins.com)
