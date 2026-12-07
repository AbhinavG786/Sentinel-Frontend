# Sentinel dashboard

The dashboard uses the Sentinel API gateway for REST and live incident updates. Start the backend first, including its PostgreSQL migrations.

## Local development

Use Node.js 22. From this repository run

```powershell
npm ci
npm run dev
```

Open [the dashboard on port 3001](http://localhost:3001). Both REST and Socket.IO use the gateway at `http://localhost:3000` by default. Set `NEXT_PUBLIC_API_URL` in `.env.local` to use another gateway. Set `NEXT_PUBLIC_SOCKET_URL` if Socket.IO is served from a different origin.

Register or sign in, then open **Settings → API Keys** to create a project and copy its ingestion key. Install the SDK in the application server that will send logs.

## Build checks

```powershell
npm run lint
npm run build
```
