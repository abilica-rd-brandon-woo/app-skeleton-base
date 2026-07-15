# App Skeleton Base

A small, production-minded starting point for a web application. The included todo app demonstrates a complete vertical slice without turning the skeleton into a framework of its own.

## Included

- Next.js App Router with TypeScript and React
- shadcn/ui components with Tailwind CSS
- English and Japanese localization with next-intl
- PostgreSQL persistence with Drizzle ORM and migrations
- Zod validation shared by React Hook Form and server actions
- Vitest unit tests and Playwright browser tests
- mise-managed Node.js and pnpm versions
- Docker Compose services for the app, database, and browser tests
- automatic isolation for multiple checkouts on one machine

## Prerequisites

- [Docker Desktop](https://docs.docker.com/desktop/) or Docker Engine with Compose
- [mise](https://mise.jdx.dev/getting-started.html)

No host PostgreSQL installation or fixed application port is required.

## Start a stack

```sh
mise trust
mise install
pnpm install --frozen-lockfile
pnpm stack:up
```

`stack:up` waits for PostgreSQL, applies migrations, waits for the web health check, and prints the URL Docker assigned, for example:

```text
Stack: app-skeleton-base-a1b2c3d4e5f6
Web:   http://127.0.0.1:55001
```

Edit files normally; the source directory is mounted into the development container and Next.js reloads changes.

Useful commands:

```sh
pnpm stack:logs              # follow service logs
pnpm stack:ps                # show only this checkout's resources
pnpm stack:test              # run Vitest in Docker
pnpm stack:e2e               # run Playwright in Docker
pnpm stack:down              # stop containers, preserve database data
pnpm stack:down --volumes    # stop and delete this checkout's data
```

## Multiple copies without conflicts

The stack launcher hashes the checkout's absolute path into its Compose project name. Compose then prefixes the network, containers, and named volumes with that value. The web service asks Docker for an available loopback port, and PostgreSQL is reachable only inside its project network.

As a result, two agents can clone or copy this repository—even into folders with the same basename—and run `pnpm stack:up` independently. Each copy gets:

- a different Compose project name;
- its own PostgreSQL data, dependency, and build-cache volumes;
- its own network and service DNS names;
- a different automatically allocated host port.

To request a fixed web port for a particular checkout, copy `.env.example` to `.env` and set `WEB_PORT`. Leaving it at `0` preserves automatic allocation.

## Project layout

```text
src/app/                 Next.js routes, layout, styles, and health check
src/components/ui/       shadcn/ui source components owned by this app
src/db/                  Drizzle client and schema
src/features/todos/      Todo validation, persistence, actions, and UI
src/i18n/                next-intl request and routing configuration
messages/                Locale message catalogs
drizzle/                 Generated, committed database migrations
scripts/                 Checkout-isolated Compose launcher
tests/e2e/               Playwright browser behavior
```

The todo persistence module is the main application seam. Pages and server actions use its small interface; connection details and Drizzle queries stay local to the module.

## Database changes

Update `src/db/schema.ts`, then generate a migration inside the running web container:

```sh
pnpm stack exec web pnpm db:generate
```

Restarting the web service applies committed migrations automatically. To apply them immediately:

```sh
pnpm stack exec web pnpm db:migrate
```

## Checks

The Docker-first checks are:

```sh
pnpm stack:test
pnpm stack:e2e
```

When using the mise toolchain directly, the equivalent static checks are:

```sh
pnpm typecheck
pnpm lint
pnpm format:check
pnpm build
```

The Playwright service uses the official browser image and talks to `web:3000` on the private Compose network, so it does not need to know the dynamically assigned host port.
