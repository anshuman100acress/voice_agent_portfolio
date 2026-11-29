import { App } from '@/components/app/app';

// Use the configured token server or the app's own token endpoint.
const tokenServerId = process.env.LIVEKIT_TOKEN_SERVER_ID;

export default function Page() {
  return (
    <App
      tokenServerId={tokenServerId}
      tokenEndpoint="/api/token"
      agentName={process.env.AGENT_NAME}
      isVideoInputSupported={true}
    />
  );
}
