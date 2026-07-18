import { NextResponse } from 'next/server';
import { callMcpTool } from '../mcp';

export async function GET() {
  try {
    const session = await callMcpTool('get-current-session', {});
    return NextResponse.json(session);
  } catch (error: any) {
    console.error('API Error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
