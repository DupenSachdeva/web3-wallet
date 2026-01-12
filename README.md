# Web3 Wallet Monorepo

A monorepo structure for building a Web3 wallet application, powered by [Turborepo](https://turbo.build/repo).

## Structure

```
web3-wallet-monorepo/
├── apps/
│   └── web-wallet/     # React frontend application
├── packages/
│   └── ui/             # Shared UI components package
├── turbo.json          # Turborepo configuration
└── package.json        # Root workspace configuration
```

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm (or yarn/pnpm)

### Installation

```bash
npm install
```

### Development

Start the development server:

```bash
npm run dev
```

This will start the Vite dev server for the web-wallet app at `http://localhost:5173`

### Build

Build the application:

```bash
npm run build
```

## Tech Stack

- **Turborepo** - High-performance build system for monorepos
- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling
- **shadcn/ui** - UI component library

## Project Structure

- `apps/web-wallet/` - Main React application
  - `src/` - Source code
  - `public/` - Static assets

- `packages/ui/` - Shared UI components package
  - `src/components/` - Reusable UI components (Button, Card, Wallet components)
  - `src/lib/` - Utility functions

## Turborepo Commands

All commands are run from the root of the monorepo:

- `npm run dev` - Start development servers for all apps
- `npm run build` - Build all packages and apps (with caching)
- `npm run lint` - Lint all packages and apps
- `npm run type-check` - Type check all packages and apps
- `npm run clean` - Clean all build artifacts and caches

## Turborepo Features

- **Task Caching** - Build outputs are cached and reused across runs
- **Parallel Execution** - Tasks run in parallel when possible
- **Task Dependencies** - Automatically handles build order (e.g., `@wallet/ui` builds before `@wallet/web-wallet`)
- **Remote Caching** - (Optional) Share cache across team and CI/CD

## Future Additions

- Backend services
- Additional shared packages
- Testing setup
- CI/CD configuration with remote caching
