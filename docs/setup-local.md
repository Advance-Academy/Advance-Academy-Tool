# Local setup

## Prerequisites

- **Node.js 20 LTS** or newer (Next.js 16 requires Node 18.18+; we standardise on 20).
- **npm** (comes with Node). The repo uses npm workspaces.
- **Git**.

Check:

```bash
node -v   # v20.x or newer
npm -v
```

## Clone

```bash
git clone git@github.com:Advance-Academy/Advance-Academy-Tool.git
cd Advance-Academy-Tool
```

## Environment

```bash
cp .env.example .env.local
```

Then fill in the values — see [env-vars.md](./env-vars.md). For Stage 1 (frontend
barebone) no secrets are required yet.

## Install & run

> These commands become available once Stage 1 (frontend) lands.

```bash
npm install
npm run dev      # Next.js dev server → http://localhost:3000
```

Open http://localhost:3000 — you should see the homepage and navigation.

## Branch before you work

Never work on `dev` or `main` directly. See [branching-strategy.md](./branching-strategy.md).

```bash
git checkout dev && git pull origin dev
git checkout -b feature/<your-task>
```
