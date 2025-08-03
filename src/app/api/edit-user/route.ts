// app/api/edit-user/route.ts
import { NextRequest, NextResponse } from "next/server";
import client from "@/src/libs/redis";

export async function PUT(req: NextRequest) {
  const updatedUser = await req.json();
  console.log("updatedUser==>", updatedUser)

  if (!updatedUser || !updatedUser.id) {
    return NextResponse.json({ message: "User ID is required" }, { status: 400 });
  }

  const users = await client.lRange("users", 0, -1);
  console.log("users==>", users)

  const existingUserStr = users.find((u) => {
    const parsed = JSON.parse(u);
    return parsed.id === updatedUser.id;
  });
  console.log("existingUserStr==>", existingUserStr)


  if (!existingUserStr) {
    return NextResponse.json({ message: "User not found" }, { status: 404 });
  }

  // Remove old version
  await client.lRem("users", 1, existingUserStr);

  // Add updated version
  await client.rPush("users", JSON.stringify(updatedUser));

  return NextResponse.json({ message: "User updated successfully" });
}
