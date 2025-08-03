// app/api/get-user/route.ts
import { NextRequest, NextResponse } from "next/server";
import client from "@/src/libs/redis";

export async function GET(req: NextRequest) {
  const id = req.nextUrl.searchParams.get("id");
    console.log("id===>>", id)
  if (!id) {
    return NextResponse.json({ message: "ID is required" }, { status: 400 });
  }

  const users = await client.lRange("users", 0, -1);
      console.log("users===>>", users)

  const user = users
  .map((user) => JSON.parse(user))
  .find((user) => user.id === id); // compare string to string

console.log("user===>>", user)

  if (!user) {
    return NextResponse.json({ message: "User not found" }, { status: 404 });
  }

  return NextResponse.json({ user });
}
