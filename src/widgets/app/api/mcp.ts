import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StreamableHTTPClientTransport } from '@modelcontextprotocol/sdk/client/streamableHttp.js';

// ---------------------------------------------------------------------------
// MCP endpoint configuration
// ---------------------------------------------------------------------------
// The URL of the deployed NitroCloud MCP endpoint.
// Set via the NEXT_PUBLIC_MCP_URL environment variable.
// Example: https://my-nitrocloud-app.nitro.run/mcp
// ---------------------------------------------------------------------------

function getMcpUrl(): URL {
  const raw = process.env.NEXT_PUBLIC_MCP_URL;

  if (!raw) {
    throw new Error(
      [
        '⚠️  NEXT_PUBLIC_MCP_URL is not configured.',
        '',
        'The Scholar Relay frontend needs the URL of your deployed NitroCloud MCP endpoint.',
        '',
        'To fix this:',
        '  1. Create a .env.local file in src/widgets/ (or set the variable in your hosting dashboard).',
        '  2. Add the following line:',
        '',
        '     NEXT_PUBLIC_MCP_URL=https://<your-nitrocloud-app>/mcp',
        '',
        '  3. Restart the dev server.',
      ].join('\n'),
    );
  }

  try {
    return new URL(raw);
  } catch {
    throw new Error(
      `⚠️  NEXT_PUBLIC_MCP_URL is not a valid URL: "${raw}"\n\n` +
        'It should look like: https://<your-nitrocloud-app>/mcp',
    );
  }
}

let mcpClient: Client | null = null;
let connectPromise: Promise<void> | null = null;

export async function getMcpClient() {
  if (mcpClient) return mcpClient;

  if (!connectPromise) {
    connectPromise = (async () => {
      const url = getMcpUrl();
      const transport = new StreamableHTTPClientTransport(url);
      const client = new Client(
        { name: 'scholar-relay-frontend', version: '1.0.0' },
        { capabilities: {} },
      );
      await client.connect(transport);
      mcpClient = client;
    })();
  }

  await connectPromise;
  return mcpClient!;
}

export async function callMcpTool(name: string, args: Record<string, any>) {
  const client = await getMcpClient();
  const result: any = await client.callTool({
    name,
    arguments: args,
  });

  if (result.structuredContent) {
    return result.structuredContent;
  }

  if (result.content && result.content.length > 0 && result.content[0].type === 'text') {
    try {
      return JSON.parse(result.content[0].text);
    } catch {
      return result.content[0].text;
    }
  }

  return null;
}
