# RASIT Replit Deploy (Vite Frontend)

Deploy-ready frontend copy of the Replit `artifacts/rasit` app.

## Scope

- Frontend-only Vite app
- No MCP project files
- No `artifacts/api-server` files
- Static assets and profile images remain inside `public/`

## Local Run

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Preview / Start

```bash
npm run preview
```

or

```bash
npm run start
```

## Environment

Copy `.env.example` to `.env` if needed:

- `PORT` (default `5173`)
- `BASE_PATH` (default `/`)
