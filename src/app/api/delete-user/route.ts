import { NextResponse } from "next/server";
import client from "@/src/libs/redis";

export async function DELETE(req: Request) {
  try {
    const { id } = await req.json();

    if (!id) {
      return NextResponse.json({ message: "User ID is required." }, { status: 400 });
    }

    const users = await client.lRange("users", 0, -1);

    const userToDelete = users.find((user) => {
      const parsed = JSON.parse(user);
      return parsed.id === id.toString(); // ✅ Fix here
    });

    if (!userToDelete) {
      return NextResponse.json({ message: "User not found." }, { status: 404 });
    }

    await client.lRem("users", 1, userToDelete);

    return NextResponse.json({ message: "User deleted successfully." });
  } catch (error) {
    console.error("Delete error:", error);
    return NextResponse.json({ message: "Failed to delete user." }, { status: 500 });
  }
}
