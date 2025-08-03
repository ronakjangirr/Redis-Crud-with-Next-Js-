import { NextResponse } from 'next/server';
import { createClient } from 'redis';

export async function GET() {
  const redis = createClient({ url: 'redis://127.0.0.1:6379' });

  try {
    await redis.connect();
    await redis.set('testKey', 'Hello from Redis!');
    const value = await redis.get('testKey');
    await redis.disconnect();

    return NextResponse.json({ value });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: 'Redis connection failed' }, { status: 500 });
  }
}
