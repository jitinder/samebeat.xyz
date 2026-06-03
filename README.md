# SameBeat

A Website and API that allows users to create a universal link to share their songs from one Music service to another. So that we can all be on the SameBeat (heh).

## Inspiration

I use YouTube Music, my friends use either Spotify or Apple Music. I share links with them that they just can't open. Some songs just don't have a very good 1-1 mapping across platforms either so searching is awkward and time consuming.

### "What about existing solutions?"

I'm sure there are many existing solutions that (attempt to) solve this problem already, but my initial discovery didn't really help me find one that just "clicked". So, as Software Engineer, here is my attempt to make something simple yet scalable in my free time.

> Special Mention: Songlink/Odesli.co are amazing and revolutionary in what they do. They've created a powerful system that allows magic-link solutions for music sharing across multiple platforms via their API, but this API is deprecated (as of July 31, 2026).

If all else fails, at least its a fun little side project that I can learn from.

## "Sounds Interesting - can I help/share my thoughts?"

If you want to contribute to this project or raise a feature/bug request, please read [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines on how to do so in the most effective way.

## Folder Structure

```
.
├── turbo.json                 <!-- Turborepo monorepo configuration -->
├── pnpm-workspace.yaml        <!-- pnpm workspace root configuration -->
├── tsconfig.base.json         <!-- Base TypeScript configuration for all packages -->
├── web/                       <!-- SvelteKit frontend application -->
│   ├── src/
│   │   ├── routes/            <!-- SvelteKit page routes and API endpoints -->
│   │   ├── lib/               <!-- Reusable components and utilities -->
│   │   └── app.html           <!-- Root HTML template -->
│   └── svelte.config.js       <!-- SvelteKit configuration -->
└── api/                       <!-- Hono API backend (Cloudflare Workers) -->
    ├── src/                   <!-- API route handlers and business logic -->
    └── wrangler.jsonc         <!-- Cloudflare Workers deployment config -->
```


## Utilities

- [TypeScript](https://www.typescriptlang.org/) for static type checking
- [ESLint](https://eslint.org/) for code linting
- [Prettier](https://prettier.io) for code formatting
- [Vitest](https://vitest.dev/) for testing
