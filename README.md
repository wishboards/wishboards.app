# wishboards.app

[![Deploy to AWS](https://github.com/wishboards/wishboards.app/actions/workflows/release.yml/badge.svg)](https://github.com/wishboards/wishboards.app/actions/workflows/release.yml)
[![CI](https://github.com/wishboards/wishboards.app/actions/workflows/ci.yml/badge.svg)](https://github.com/wishboards/wishboards.app/actions/workflows/ci.yml)

The official public web presence and live demonstration directory for the **[Wishboard](https://github.com/wishboards/wishboard)** project, hosted at **[wishboards.app](https://wishboards.app)**.

---

## Overview

Wishboard is a source-available (CC BY-NC 4.0), private, and disconnected social connection board engineered for conventions, conferences, unconferences, and community gatherings.

This repository contains the marketing, documentation showcase, and interactive simulator web application for `https://wishboards.app` (and `https://www.wishboards.app`).

### Key Highlights

- **Interactive Product Sandbox:** An engaging, client-side simulator demonstrating attendee wish creation with identity stickers, real-time deterministic rule matching, and kiosk vs. serverless setup comparisons.
- **Live Demonstrations Showcase:** Direct directory linking to live production demo stacks:
  - [demo.wishboards.app](https://demo.wishboards.app) — Convention & Community Meetup profile.
  - [conference.wishboards.app](https://conference.wishboards.app) — Professional & Tech Unconference profile.
  - [ai.wishboards.app](https://ai.wishboards.app) — Convention & Community profile with optional Cloud AI enabled for side-by-side comparison.
- **Minimal Cloud Costs (~$0.52/mo):** Infrastructure runs within AWS Always Free Tier limits via Amazon CloudFront (OAC) and Amazon S3, plus a Route 53 hosted zone (~$0.50–$0.52/month) for custom domains.
- **UI Component Catalog (Storybook):** Live interactive component explorer at [wishboards.github.io/wishboard/storybook](https://wishboards.github.io/wishboard/storybook/) across 4 themes and 5 tactile card swatches.

---

## Tech Stack & Architecture

- **Frontend:** React 19, TypeScript, Vite.
- **Styling:** Custom Vanilla CSS design system with responsive dark-mode aesthetics and fluid micro-animations.
- **Hosting & CDN:** AWS CloudFront distribution with Origin Access Control (OAC) in front of a private S3 bucket.
- **Edge Routing:** CloudFront Functions for 301 redirection (`www.wishboards.app` → `wishboards.app`) and single-page application routing.
- **DNS & TLS:** Amazon Route 53 alias records paired with AWS Certificate Manager (ACM).

---

## Local Development

```bash
# Clone the repository
git clone https://github.com/wishboards/wishboards.app.git
cd wishboards.app

# Install dependencies
npm install

# Start local development server
npm run dev

# Check Prettier formatting
npm run format:check

# Run linter
npm run lint

# Run production build and type-checking
npm run build

# Run unit & WCAG 2.1 AA accessibility tests
npm test
```

---

## AWS Deployment

### Infrastructure as Code (AWS SAM)

The infrastructure is defined in [`template.yaml`](template.yaml). To deploy manually using the AWS SAM CLI:

```bash
# Build the SAM artifacts
sam build

# Deploy to AWS CloudFront + S3
sam deploy --guided
```

### Continuous Deployment (CI/CD) & Automated Releases

This repository uses **[release-please](https://github.com/googleapis/release-please)** to maintain automated release changelogs and SemVer tagging. Merging a release pull request automatically initiates the AWS SAM deployment, synchronizes production static assets to S3, and invalidates the CloudFront cache.

---

## Related Repositories

- **[wishboards/wishboard](https://github.com/wishboards/wishboard):** The core application repository (CC BY-NC 4.0), containing the Raspberry Pi kiosk setup, Express backend, React frontend, and unified deployment CLI.
- **[wishboards/matching-engine](https://github.com/wishboards/matching-engine):** Zero-dependency dynamic identity matchmaking, rules evaluation, and ruleset validation engine (CC BY-NC 4.0).
- **[Documentation](https://wishboards.github.io/wishboard/):** Comprehensive guides for event hosts, kiosk hardware, and serverless architectures.

---

## License & Intellectual Property

Copyright © 2026 Peter 'Happy' Thomas / Wishboard Project. All Rights Reserved.

The website code, copywriting, design assets, trademarks, branding, and presentation of `wishboards.app` are proprietary and protected under copyright law. They are not licensed for redistribution or unauthorized commercial reproduction.

The underlying software engines and libraries are independently licensed under the Creative Commons Attribution-NonCommercial 4.0 International License (CC BY-NC 4.0):

- [`wishboards/wishboard`](https://github.com/wishboards/wishboard/blob/main/LICENSE) (CC BY-NC 4.0)
- [`wishboards/matching-engine`](https://github.com/wishboards/matching-engine/blob/main/LICENSE) (CC BY-NC 4.0)

## Status dashboard & repository relationships

The Deployment status section is a themed, pure consumer of the public
JSON at https://wishboards-status.wishboards.workers.dev/api/status,
published by [wishboards/status](https://github.com/wishboards/status)
(a Cloudflare Worker monitoring from outside our AWS infrastructure).
There is no code or build-time dependency in either direction: if the
monitor is unreachable the section reports "status unavailable" and the
site is otherwise unaffected. Only public deployments appear; private
targets are monitored via that repo's Worker secrets and never reach
this site. Design/acceptance: wishboards/wishboard#805.
