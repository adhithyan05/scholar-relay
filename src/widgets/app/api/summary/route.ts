import { NextResponse } from 'next/server';
import { callMcpTool } from '../mcp';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'Paper ID is required' }, { status: 400 });
    }

    console.log('API call: summarize-paper', { id });
    const data = await callMcpTool('summarize-paper', { paperId: id });

    return NextResponse.json(data);
  } catch (error: any) {
    console.error('API Error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
