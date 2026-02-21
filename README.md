Quick ways to run this project locally

- With VS Code Live Server extension: open `tip.html` and click **Go Live**.
- If the extension fails, use the npm fallback below.

Fallback (npm)

1. Install dependencies:

```bash
npm install
```

2. Start the server:

```bash
npm start
```

This runs `live-server` on port 5500 and opens `tip.html`.

Quick diagnostics for VS Code Live Server

- Confirm the Live Server extension is installed and enabled.
- Open the **Output** panel and select **Live Server** to view errors.
- If Live Server doesn't open, try changing port in `.vscode/settings.json`:

```jsonc
{
  "liveServer.settings.port": 5500
}
```

- If you're using OneDrive or synced folders, try opening the project from a local folder (e.g., `C:\projects`) — some sync services interfere with file watching.
