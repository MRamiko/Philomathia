# Philomathia (φ)

A mobile-first film and book diary and personalized cultural discovery application, with a particular focus on Georgian culture.

**Status:** Deployment in progress. The standalone Supabase database has been provisioned and the repository is connected to Cloudflare Workers. The public application and end-to-end functionality have not yet been verified.

## What the application does

| Area | Implementation |
| --- | --- |
| Discover | Swipe-based film and book discovery, with undo and personalized recommendations |
| Taste engine | Explainable scoring using genres, moods, creators, history, novelty and diversity |
| Ask Phi | Natural-language search with AI intent parsing and a rule-based fallback |
| Library | Personal lists, ratings and logged titles |
| Culture | English and Georgian interface and catalog content |
| Integrations | TMDB, optional Google Books, Letterboxd import, streaming availability and bookshop stock tools |
| Accounts | Sign-up, sign-in, password recovery, preferences and data deletion |
| PWA | Installable web app with an offline fallback |

Bookshop stock is sample data unless supplied by participating shops; the project does not claim an operational bookshop partnership.

## Architecture

```mermaid
flowchart TD
    UI[React / TanStack Start UI] --> SF[Server functions]
    UI --> AUTH[Supabase authentication]
    SF --> DB[(PostgreSQL / RLS / SQL RPCs)]
    SF --> AI[AI gateway]
    SF --> API[Catalog and streaming APIs]
    AUTH --> DB
```

The recommendation system combines a deterministic TypeScript scoring implementation with database-side catalog queries and taste-state updates. AI is used to interpret search intent, not to invent catalog results.

## Technology

React 19, TypeScript, TanStack Start, Vite 8, Tailwind CSS 4, PostgreSQL / Supabase, Drizzle migrations, Vitest, Lovable Cloud and AI Gateway integrations.

## Repository tour

| Path | Contents |
| --- | --- |
| [src/routes](src/routes) | File-based routes, authentication and application pages |
| [src/components](src/components) | Shared UI and interaction components |
| [src/lib](src/lib) | Recommendations, search parsing, server functions and tests |
| [src/integrations/supabase](src/integrations/supabase) | Authentication and backend clients |
| [drizzle/migrations](drizzle/migrations) | Database schema, access policies and subsequent changes |
| [public](public) | PWA assets and service worker |
| [scripts](scripts) | Browser smoke-test script |
| [roadmap.md](roadmap.md) | Development roadmap |

## Local development

Install Bun (the repository tracks `bun.lock`) and a compatible Node.js runtime (22.12+).

```sh
git clone https://github.com/MRamiko/Philomathia.git
cd Philomathia
bun install --frozen-lockfile
cp .env.example .env
# Configure your own backend before starting
bun run dev
```

The backend must provide the Supabase authentication service and compatible database schema. Review the migrations in order and provision a development database before using account or catalog features. The original Lovable configuration remains part of the codebase; a standalone production deployment has not been verified.

Never use production credentials for local experiments. Only publishable client configuration belongs in VITE-prefixed variables. Keep service-role and provider keys in the server environment.

## Development commands

| Command | Purpose |
| --- | --- |
| `bun run dev` | Development server |
| `bun run test` | Unit tests |
| `bun run lint` | ESLint |
| `bun run build` | Production build |
| `bun run preview` | Preview build |
| `bun run format` | Format code |

The Python browser script requires a running configured application and its own browser-test dependencies. Unit tests and a successful build do not establish production readiness.

## Security and limitations

The source includes role-based access checks, row-level security policies, server-side privileged clients and a restricted service-worker cache. See [SECURITY.md](SECURITY.md) for the security model and verification checklist.

- Regional streaming availability depends on provider data.
- Bookshop prices and inventory are illustrative until real stock is supplied.
- Account confirmation and external services depend on backend configuration.
- Offline startup, production performance and end-to-end deployment require further testing.

## Author

Amiran Oniani · [GitHub](https://github.com/MRamiko) · [LinkedIn](https://www.linkedin.com/in/amiran-oniani/)
