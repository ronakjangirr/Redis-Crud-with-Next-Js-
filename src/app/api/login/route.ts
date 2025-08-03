import { NextRequest, NextResponse } from "next/server";
import { createClient } from "redis";
import bcrypt from "bcryptjs";
import { connectRedis } from "@/src/libs/redis";

// Redis client setup
const redis = createClient();
redis.connect().catch(console.error);

const MAX_ATTEMPTS = 3;
const BLOCK_DURATION = 60 * 5; // 5 minutes in seconds

export async function POST(req: NextRequest) {
    await connectRedis(); // Ensure Redis is connected once

  const body = await req.json();
  const { email, password } = body;
  console.log("email, password", email, password)
  if (!email || !password) {
    return NextResponse.json({ message: "Email and password are required" }, { status: 400 });
  }

  const attemptKey = `login:attempts:${email}`;
    console.log("attemptKey",attemptKey)

  const blockKey = `login:blocked:${email}`;
  console.log("blockKey", blockKey)

  // Check if user is blocked
  const isBlocked = await redis.exists(blockKey);
    console.log("isBlocked", isBlocked)

  if (isBlocked) {
    return NextResponse.json(
      { message: "Too many login attempts. Try again in 5 minutes." },
      { status: 429 }
    );
  }

  // Get user data from Redis (normally from DB)
  const userKey = `user:${email}`;
      console.log("userKey", userKey)

  const userData = await redis.hGetAll(userKey);
    console.log("userData", userData)

  if (!userData || !userData.password) {
    return NextResponse.json({ message: "Invalid credentials" }, { status: 401 });
  }

  const passwordMatch = await bcrypt.compare(password, userData.password);
    console.log("passwordMatch", passwordMatch)

  if (!passwordMatch) {
    const attempts = await redis.incr(attemptKey);
    console.log("attempts", attempts)

    if (attempts === 1) {
      await redis.expire(attemptKey, BLOCK_DURATION); // Set expiry for first failed attempt
    }

    if (attempts >= MAX_ATTEMPTS) {
      await redis.set(blockKey, "1", { EX: BLOCK_DURATION });
      await redis.del(attemptKey); // reset attempts after blocking
      return NextResponse.json(
        { message: "Too many attempts. You are blocked for 5 minutes." },
        { status: 429 }
      );
    }

    return NextResponse.json({ message: "Invalid email or password" }, { status: 401 });
  }

  // Success: Clear failed attempts
  await redis.del(attemptKey);
  return NextResponse.json({ message: "Login successful!" }, { status: 200 });
}
