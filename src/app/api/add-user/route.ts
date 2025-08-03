// app/api/add-user/route.ts
import { NextRequest, NextResponse } from "next/server";
import client from "@/src/libs/redis"; // adjust path if needed

interface UserFormData {
  name: string;
  email: string;
  age: string;
  city: string;
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as UserFormData;

    const { name, email, age, city } = body;

    if (!name || !email || !age || !city) {
      return NextResponse.json(
        { message: "All fields are required." },
        { status: 400 }
      );
    }

    // TODO: Save to Redis or DB here
    console.log("User received:", body);

     const id = Date.now().toString(); // unique key for each user

    const user = { id, name, email, age, city };

    // Save the user as a JSON string in Redis list
    await client.rPush("users", JSON.stringify(user));

    return NextResponse.json({ message: "User added successfully!" });
  } catch (error) {
    return NextResponse.json(
      { message: "Something went wrong." },
      { status: 500 }
    );
  }
}
