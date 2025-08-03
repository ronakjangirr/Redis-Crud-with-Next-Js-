// app/api/get-users/route.ts
import { NextResponse } from "next/server";
import client from "@/src/libs/redis";

export async function GET() {
  try {
    // Fetch all users stored as individual JSON strings in a Redis list
    const users = await client.lRange("users", 0, -1);

    // Parse JSON strings into JS objects
    const parsedUsers = users.map((user) => JSON.parse(user));

    return NextResponse.json({ users: parsedUsers });
  } catch (error) {
    return NextResponse.json(
      { message: "Failed to fetch users." },
      { status: 500 }
    );
  }
}



