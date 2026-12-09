# Sentinel dashboard

The dashboard connects to the Sentinel gateway for REST and live incident updates. Start with the [Sentinel backend setup](https://github.com/AbhinavG786/Sentinel#local-stack), including its PostgreSQL migrations. Applications can send logs to the same gateway using the [Sentinel SDK on npm](https://www.npmjs.com/package/@abhinavg786/sentinel-sdk).

## Local development

Use Node.js 22. If you haven't cloned this repository yet, run the first two commands below. Then install dependencies and start the dashboard.

```powershell
git clone https://github.com/AbhinavG786/Sentinel-Frontend.git
Set-Location Sentinel-Frontend
npm ci
npm run dev
```

Open [the dashboard on port 3001](http://localhost:3001). Both REST and Socket.IO use the gateway at `http://localhost:3000` by default. Set `NEXT_PUBLIC_API_URL` in `.env.local` to use another gateway. Set `NEXT_PUBLIC_SOCKET_URL` if Socket.IO is served from a different origin.

Register or sign in, then open **Settings → API Keys** to create a project and copy its ingestion key. Install the SDK in the application server that will send logs.

The browser remembers your sign-in between visits and rechecks the account when the dashboard opens. Use `docker compose stop` and `docker compose start` to pause and resume the current local stack with its PostgreSQL data. The Compose file uses an anonymous PostgreSQL volume. A new container created after `docker compose down` does not automatically reattach it, and `docker compose down -v` deletes it. After a data reset, reapply migrations, register again, and create a new project key.

## Hosted dashboard

Deploy the dashboard and backend as separate services. Set `NEXT_PUBLIC_API_URL` to the public HTTPS gateway URL before building the dashboard. Leave `NEXT_PUBLIC_SOCKET_URL` unset when the gateway serves both HTTP and Socket.IO. If you set a different Socket.IO origin, it must reach the same Sentinel deployment. SDK users send logs to the gateway URL and open the dashboard URL to view the results.

## Build checks

```powershell
npm run lint
npm run build
```
