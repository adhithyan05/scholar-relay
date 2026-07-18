import { NextResponse } from 'next/server';
import { callMcpTool } from '../mcp';

export async function POST(request: Request) {
  try {
    const { paperIds } = await request.json();

    if (!paperIds || !Array.isArray(paperIds) || paperIds.length < 2 || paperIds.length > 5) {
      return NextResponse.json({ error: 'paperIds array (length 2-5) is required' }, { status: 400 });
    }

    console.log('API call: compare-papers', { paperIds });
    const data = await callMcpTool('compare-papers', { paperIds });

    return NextResponse.json(data);
  } catch (error: any) {
    console.error('API Error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
