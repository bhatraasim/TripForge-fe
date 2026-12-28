import { NextRequest, NextResponse } from 'next/server';
import axios from 'axios';
import { auth } from '@/auth';

export const maxDuration = 300;

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session) {
    return NextResponse.json({ error: 'Please sign in first.' }, { status: 401 });
  }

  try {
    const body = await req.json();
    const response = await axios.post(`${process.env.EXPRESS_BACKEND_URL}/plan`, body, {
      timeout: 280000,
    });
    return NextResponse.json(response.data);
  } catch (error: any) {
    console.error('Backend error:', error?.response?.data || error.message);
    const status = error?.response?.status || 500;
    const data = error?.response?.data || { error: 'Failed to reach the trip planner.' };
    return NextResponse.json(data, { status });
  }
}
