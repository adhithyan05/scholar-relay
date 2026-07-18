import { NextResponse } from 'next/server';
import { callMcpTool } from '../mcp';

export async function POST(request: Request) {
  try {
    const { topic } = await request.json();

    if (!topic) {
      return NextResponse.json({ error: 'Topic is required' }, { status: 400 });
    }

    console.log('API call: find-research-gaps', { topic });
    const data = await callMcpTool('find-research-gaps', { topic });

    return NextResponse.json(data);
  } catch (error: any) {
    console.error('API Error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
