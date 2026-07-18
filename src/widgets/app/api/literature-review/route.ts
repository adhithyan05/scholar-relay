import { NextResponse } from 'next/server';
import { callMcpTool } from '../mcp';

export async function POST(request: Request) {
  try {
    const { topic } = await request.json();

    if (!topic) {
      return NextResponse.json({ error: 'Topic is required' }, { status: 400 });
    }

    console.log('API call: generate-literature-review', { topic });
    const data = await callMcpTool('generate-literature-review', { topic });

    return NextResponse.json(data);
  } catch (error: any) {
    console.error('API Error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
