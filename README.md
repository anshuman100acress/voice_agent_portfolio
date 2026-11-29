# Voice Assistant

A real-time AI voice assistant built with Next.js and React. Includes voice calls, chat transcripts, microphone and camera controls, screen sharing, audio visualizers, and light and dark themes.

## Development

```bash
pnpm install
pnpm dev
```

Open http://localhost:3000 in your browser.

## Configuration

Copy `.env.example` to `.env.local` and fill in your connection credentials. Configure either the token server ID or the server URL, API key, and API secret. Set `AGENT_NAME` to select a named agent, or leave it blank for automatic dispatch.

The app uses your configured token server or the local endpoint in `app/api/token/route.ts`. A configured agent is required to start a call.

The included token endpoint is intended for development. Add authentication before using it in production.

## Customization

- `app/layout.tsx`: page title, description, fonts, and theme provider.
- `app/icon.svg`: browser icon.
- `components/app/welcome-view.tsx`: welcome message and start-call button.
- `components/app/view-controller.tsx`: session controls and transitions.
- `components/agents-ui/`: locally maintained media controls, transcripts, and visualizers.
- `styles/globals.css`: colors and theme tokens.

## Validation

```bash
pnpm exec tsc --noEmit
pnpm exec eslint app components hooks
pnpm build
```
