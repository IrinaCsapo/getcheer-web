# getcheer.app

The website for **Cheer**, a tiny, private squad that cheers on your effort.

Cheer is for the small stuff: applications sent, a walk, a hard day. You log a moment, and a few people you trust cheer you on. No likes, no streaks, no followers. Just a corner of positivity.

The app is in testing with friends and family right now. Visit [getcheer.app](https://getcheer.app) to ask for early access.

## What's here

- **The landing page** (`public/index.html`): what Cheer is, how it works, and the early access sign-up.
- **The invite page** (`public/invite/`): where an invite link from a friend lands. It shows who invited you and to which journey, then helps you get the app.
- **The privacy page** (`public/privacy/`): what Cheer keeps, who sees what, and what we never do.
- **A small Cloudflare Worker** (`src/worker.js`): serves the pages, keeps invite links out of search engines and other sites' logs, and passes anonymous visit counting through our own domain.

It's plain HTML, CSS and a little JavaScript. No framework, no build step.

## Privacy, built in

- No cookies and no tracking across sites. Visits are counted anonymously with [Umami](https://umami.is), which we run ourselves. It respects "Do Not Track" and never counts invite pages.
- Each invite link is a secret, so invite pages are never indexed, cached or shared with other sites.
- The only key in this code is Supabase's publishable key, which is designed to be public. Data is protected by the database's own rules, proven by privacy tests in the app's codebase.

## Run it locally

```bash
npx wrangler dev --port 8788
```

Then open [localhost:8788](http://localhost:8788).

## Publish

```bash
npx wrangler deploy
```

This publishes to getcheer.app on Cloudflare Workers.

## About

Designed and built by Irina Csapo. The Cheer app itself lives in a separate, private repository.
