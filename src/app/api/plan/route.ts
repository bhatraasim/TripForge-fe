import { NextRequest, NextResponse } from 'next/server';
import axios from 'axios';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const expressBackendUrl = process.env.EXPRESS_BACKEND_URL || 'http://localhost:3000';

    const response = await axios.post(`${expressBackendUrl}/plan`, body, {
      headers: {
        'Content-Type': 'application/json',
      },
      timeout: 60000,
    });

    return NextResponse.json(response.data);
  } catch (error: any) {
    console.error('Express proxy error:', error?.response?.data || error.message);
    const status = error?.response?.status || 500;
    const data = error?.response?.data || { error: 'Failed to communicate with Express backend.' };
    return NextResponse.json(data, { status });
  }
}
