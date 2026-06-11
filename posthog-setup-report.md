<wizard-report>
# PostHog post-wizard report

The wizard has completed a deep integration of PostHog into the DevEvent Next.js App Router project. Here is a summary of what was set up:

- **`instrumentation-client.ts`** — New file that initializes PostHog on the client side using the `instrumentation-client.ts` pattern (recommended for Next.js 15.3+). Configures the reverse proxy host, enables error tracking via `capture_exceptions`, and debug mode in development.
- **`next.config.ts`** — Added reverse proxy rewrites for `/ingest/*`, `/ingest/static/*`, and `/ingest/array/*` so PostHog requests route through your own domain, improving ad-blocker resilience. Also set `skipTrailingSlashRedirect: true`.
- **`.env.local`** — Created with `NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN` and `NEXT_PUBLIC_POSTHOG_HOST` environment variables.
- **`components/ExploreBtn.tsx`** — Added `posthog.capture('explore_events_clicked')` to the button click handler.
- **`components/EventCard.tsx`** — Converted to a client component and added `posthog.capture('event_card_clicked', { title, slug, location, date })` to track which events users click on.

| Event | Description | File |
|---|---|---|
| `explore_events_clicked` | User clicks the "Explore Events" CTA button on the homepage | `components/ExploreBtn.tsx` |
| `event_card_clicked` | User clicks on an event card; includes `title`, `slug`, `location`, `date` properties | `components/EventCard.tsx` |

## Next steps

We've built some insights and a dashboard for you to keep an eye on user behavior, based on the events we just instrumented:

- [Analytics basics (wizard) — Dashboard](https://us.posthog.com/project/465794/dashboard/1699359)
- [Explore Events Clicks Over Time](https://us.posthog.com/project/465794/insights/pthUbNSG)
- [Event Card Clicks Over Time](https://us.posthog.com/project/465794/insights/b975PccY)
- [Most Clicked Events (by Title)](https://us.posthog.com/project/465794/insights/IF2cSklz)
- [Unique Users Exploring Events](https://us.posthog.com/project/465794/insights/MbYV0uq4)
- [Engagement Overview: Explore vs Event Card Clicks](https://us.posthog.com/project/465794/insights/KWx9Rx0J)

> **Note:** Run `bun add posthog-js` in your terminal to complete the package installation (network access was restricted during the wizard run).

### Agent skill

We've left an agent skill folder in your project. You can use this context for further agent development when using Claude Code. This will help ensure the model provides the most up-to-date approaches for integrating PostHog.

</wizard-report>
