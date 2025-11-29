# HonoJS CMS with React (SSR + SPA)

This project demonstrates a hybrid architecture using **HonoJS** as the backend framework, serving a **Server-Side Rendered (SSR)** React application for the public home page and a **Single Page Application (SPA)** for the admin console.

## Architecture Overview

The application is built as a monolith but logically separated into server and client domains.

### Technology Stack
- **Backend**: [Hono](https://hono.dev/) (Node.js adapter)
- **Frontend**: [React](https://react.dev/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Database**: [SQLite](https://www.sqlite.org/) with [Drizzle ORM](https://orm.drizzle.team/)
- **UI Framework**: [Ant Design](https://ant.design/) (Console), [Tailwind CSS](https://tailwindcss.com/) (Home)
- **Authentication**: JWT (JSON Web Tokens)

### Key Features
1.  **Hybrid Rendering**:
    -   **Home Page (`/`)**: Rendered on the server (SSR) for SEO and performance. Hydrated on the client.
    -   **Console (`/console`)**: Served as a traditional SPA for rich interactivity and admin management.
2.  **Unified Server**: A single Hono instance handles API requests, serves static assets, and performs SSR.
3.  **Type Safety**: End-to-end type safety with TypeScript and Drizzle ORM.
4.  **Optimized Build**: Custom Vite configuration handles both SSR and SPA builds, including a custom plugin to strip `"use client"` directives for compatibility.

## Directory Structure

```
src/
├── client/
│   ├── console/       # Admin Console (SPA)
│   │   ├── index.html # Entry HTML for SPA
│   │   ├── index.tsx  # Entry script
│   │   └── App.tsx    # Main Console Component
│   ├── home/          # Public Home Page (SSR)
│   │   ├── index.tsx  # Hydration entry
│   │   └── App.tsx    # Main Home Component
│   └── index.css      # Global styles (Tailwind)
├── db/
│   ├── index.ts       # Database connection
│   └── schema.ts      # Drizzle schema definitions
├── server/
│   ├── api.ts         # RESTful API routes
│   ├── auth.ts        # JWT Middleware
│   └── index.tsx      # Hono Server Entry & SSR Handler
```

## Getting Started

### Prerequisites
- Node.js (v18+ recommended)

### Installation

1.  **Install dependencies**:
    ```bash
    npm install
    ```

2.  **Setup Database**:
    Initialize the SQLite database schema.
    ```bash
    npx drizzle-kit push
    ```

3.  **Create Admin User**:
    You can create an initial admin user via the API (or use the one created during setup if applicable).
    ```bash
    curl -X POST http://localhost:3000/api/auth/register \
      -H "Content-Type: application/json" \
      -d '{"username":"admin", "password":"password"}'
    ```

### Development

Start the development server with hot reload:
```bash
npm run dev
```
- Home: http://localhost:3000/
- Console: http://localhost:3000/console

### Production Build

Build the client and server bundles:
```bash
npm run build
```

Start the production server:
```bash
npm start
```

## Configuration Highlights

### Vite Configuration (`vite.config.ts`)
The Vite config is tuned to handle Hono's dev server and the hybrid build requirements:
- **Hono Adapter**: Uses `@hono/vite-dev-server/node`.
- **Exclusions**: Explicitly excludes client-side paths (`/src/client`, `/@vite/client`) from Hono's middleware to prevent interception.
- **"use client" Fix**: Includes a custom plugin to strip `"use client"` directives from dependencies (like Ant Design) to prevent Rollup warnings/errors in this environment.
- **Rollup Options**: Defines multiple entry points for the build (`console` HTML and `home` script).

### Server Routing (`src/server/index.tsx`)
- **API Routes**: Mounted at `/api`.
- **Static Assets**: Served from `./dist` (production) or handled by Vite (dev).
- **SSR Route**: The root path `/` handles SSR rendering.
- **SPA Route**: The `/console/*` path serves the SPA HTML shell.
