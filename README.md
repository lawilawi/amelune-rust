# Amelune Coffee & Eatery

Amelune is a Laravel for Rust web application for a coffee shop and eatery. It pairs a Rust backend
with an Inertia v3 and React frontend, and stores data in SQLite by default. The repository holds the
application foundation (routing, sessions, authentication, cache, queues, and migrations) and the
frontend build pipeline.

## Stack

| Layer | Choice |
| --- | --- |
| Framework | `laravel-rust` 0.3 with the `database-sqlite`, `redis`, and `sqs` features |
| Language | Rust, edition 2024, MSRV 1.99 |
| Frontend | Inertia v3, React 19, TypeScript 5.9 |
| Styling | Tailwind CSS 4, with font tokens in `resources/css/app.css` |
| Build | Vite Plus (`vp`) and `laravel-vite-plugin` |
| Database | SQLite by default, at `storage/app/database.sqlite` |
| Runtime | mimalloc allocator, `tracing`, and a Sentry configuration section |

## Requirements

- Rust 1.99 or newer.
- Node.js matching the `engines` field in `package.json`: `^22.18.0`, `^24.11.0`, or `>=26.0.0`.
- The `laravel` CLI is optional. App commands also run as `cargo run -- <command>`.

## Quick start

```sh
cp .env.example .env
cargo run -- key:generate
cargo run -- migrate
npm install
npm run dev
```

`npm run dev` runs three processes through `concurrently`: the Rust server (`cargo run`), a queue
worker (`cargo run -- queue:work`), and the Vite dev server. Open the URL from `APP_URL` in `.env`;
the example file uses `http://localhost:8000`.

To serve built assets instead of the Vite dev server:

```sh
npm run build
cargo run
```

`npm run build:ssr` builds the SSR bundle, and `npm run ssr` serves that bundle when `INERTIA_SSR=true`.

## Commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Server, queue worker, and Vite in watch mode |
| `npm run build` / `npm run build:ssr` | Production client assets / SSR assets |
| `npm run types:check` | TypeScript check |
| `npm run check` / `npm run check:fix` | Vite Plus lint and format |
| `cargo test` | Rust test suite |
| `cargo clippy --all-targets -- -D warnings` | Clippy with warnings as errors |
| `cargo fmt` / `cargo fmt --check` | Format / verify formatting |
| `cargo run -- route:list` | List routes through the app CLI |

CI runs the same checks: formatting, Clippy, `cargo test`, `npm ci`, `types:check`, `check`, and
`build` (`.github/workflows/ci.yml`).

## Routes

| Method | Path | Handler |
| --- | --- | --- |
| GET | `/` | Welcome page (`src/http/handlers/welcome.rs`) |
| GET | `/up` | Health check, registered in `src/app.rs` |
| GET | `/api/version` | Framework version as JSON (`src/routes/api.rs`) |
| private | `example-channel` | Broadcast auth placeholder (`src/routes/channels.rs`) |

Unknown web routes abort with a 404, and the Inertia middleware renders `resources/js/pages/Error.tsx`
as the error page.

## Project layout

```text
src/
  app.rs                application configuration, migrations, auth, routing, middleware
  routes/               web, api, and channel route definitions
  http/handlers/        request handlers
  http/middleware/      Inertia shared props and error page
  models/               models and factories (User)
  config/               database, CORS, and service configuration
  console/              commands and schedule (inspire)
  events/, listeners/   application events and listeners
database/
  migrations/           users, sessions, cache, and queue tables
  seeders/              default seeder (test user)
resources/
  js/pages/             Inertia React pages
  js/welcome/           hero artwork
  views/app.html        HTML shell
tests/                  feature and component tests
```

## Configuration

`.env.example` documents every variable. The defaults use SQLite with database-backed sessions,
cache, and queues:

```dotenv
APP_NAME="Amelune Coffee & Eatery"
DB_CONNECTION=sqlite
DATABASE_URL=sqlite://storage/app/database.sqlite?mode=rwc&journal_mode=wal&synchronous=normal
SESSION_DRIVER=database
CACHE_STORE=database
QUEUE_CONNECTION=database
```

`APP_NAME` feeds `og:site_name` and the shared `name` prop. Redis, SQS, Resend, Telnyx, Slack, and
AWS values are optional; the default mail, SMS, and broadcast drivers write to the log. Git ignores
`.env`, `node_modules`, `public/build`, `target`, and the SQLite files under `storage/app`.

## Tests

- `tests/welcome.rs` checks the welcome page head, the Inertia component, and the `brand`, `subtitle`,
  `tagline`, and `name` props.
- `tests/api.rs` checks `/api/version`.

Run `cargo test`. The test application refreshes the database and switches the queue, cache, session,
and workflow stores to in-memory drivers (`src/testing.rs`).

## License

MIT. See `LICENSE.md`.
