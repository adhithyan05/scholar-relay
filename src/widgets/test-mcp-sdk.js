import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { SSEClientTransport } from '@modelcontextprotocol/sdk/client/sse.js';

async function test() {
  const transport = new SSEClientTransport(new URL('http://localhost:3000/sse'));
  const client = new Client({ name: 'test', version: '1.0' }, { capabilities: {} });
  
  console.log('Connecting...');
  await client.connect(transport);
  console.log('Connected!');

  const result = await client.callTool({
    name: 'discover-papers',
    arguments: { topic: 'agentic AI', limit: 1 }
  });

  console.log('Result:', JSON.stringify(result, null, 2));
  process.exit(0);
}

test().catch(console.error);
