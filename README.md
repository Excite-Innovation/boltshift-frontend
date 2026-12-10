# Sellex Shopper

![Sellex Shopper Preview](./app/opengraph-image.png)

# Technologies

- Next.js 16: React framework used for routing and app structure
- React 19: UI library
- TypeScript: Static typing
- Tailwind CSS v4: Utility-first styling
- shadcn/ui: Reusable component setup
- Base UI: Accessible UI primitives
- next-themes: Theme management
- ESLint: Code linting

# Product Engineering Team

- Special Contributions: Denil Anyonyi & Paul Mbingu
- Product Design & Research: Paul Mbingu
- Frontend Engineers: Denil Anyonyi

# How to Run


1. Clone the repository:

```bash
git clone https://github.com/Excite-Innovation/sellex-shopper.git
cd sellex-shopper
```

## Run Locally

2. Install dependencies:

```bash
npm install
```

3. Start development server:

```bash
npm run dev:pwa
```

4. Open in browser:

```text
http://localhost:3000
```

## Run with Docker (Production)

```bash
npm run docker
```

## Run with Docker (Development — Hot Reload)

This setup is recommended for designers and developers who want to see changes reflected instantly without rebuilding the container. It mounts your local source code into the container so Next.js hot-reload works on every file save.

**Prerequisites:** Docker and Docker Compose installed.

1. Pull the latest changes from the remote branch:

```bash
git pull origin <branch-name>
```

2. Start the dev server in detached mode (runs in the background):

```bash
docker compose -f docker-compose.yml up -d
```

3. Open in browser:

```text
http://localhost:3000
```

4. Storybook is available at:

```text
http://localhost:6006
```

5. The email preview app is available at:

```text
http://localhost:3001
```

6. To see logs from the running containers:

```bash
docker compose -f docker-compose.yml logs -f
```

7. To stop the dev servers:

```bash
docker compose -f docker-compose.yml down
```

> **Note:** The first run will take a moment as it installs dependencies inside the container. Subsequent starts are fast.
>
> Once the container is running, `git pull` changes are reflected automatically via hot-reload; no restart needed. The only exception is when a pull includes new packages (`package.json` changed), in which case restart the container so dependencies are installed:
>
> ```bash
> docker compose -f docker-compose.yml down && docker compose -f docker-compose.yml up -d
> ```

> The Docker Compose setup now starts three services:
>
> - `app` on port `3000`
> - `storybook` on port `6006`
> - `email` on port `3001`

# Useful Scripts

```bash
npm run docker # Build and run the application
npm run dev:pwa # Start development server
npm run build   # Build for production
npm run start   # Start production server
npm run lint    # Run lint checks
```
