// // app/api/register/route.ts

// import { NextRequest, NextResponse } from 'next/server';
// import bcrypt from 'bcryptjs';
// import redis from '@/src/libs/redis'; // Adjust path based on your lib folder

// interface RegisterBody {
//   username: string;
//   email: string;
//   password: string;
// }

// export async function POST(req: NextRequest) {
//   try {
//     const body: RegisterBody = await req.json();
//     const { username, email, password } = body;
//     console.log("username, email, password", username, email, password)

//     if (!username || !email || !password) {
//       return NextResponse.json({ error: 'All fields are required.' }, { status: 400 });
//     }

//     // Check if user already exists
//     const existingUser = await redis.get(`user:${email}`);
//     console.log("existingUser", existingUser)
//     if (existingUser) {
//       return NextResponse.json({ error: 'User already exists.' }, { status: 409 });
//     }

//     // Hash the password
//     const salt = await bcrypt.genSalt(10);
//         console.log("salt", salt)

//     const hashedPassword = await bcrypt.hash(password, salt);
//     console.log("hashedPassword", hashedPassword)

//     // Save user to Redis
//     const userData = {
//       username,
//       email,
//       password: hashedPassword,
//     };
//     console.log("userData", userData)

//     await redis.set(`user:${email}`, JSON.stringify(userData));

//     return NextResponse.json({ message: 'User registered successfully.' }, { status: 201 });
//   } catch (err) {
//     console.error('Register Error:', err);
//     return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
//   }
// }


import { NextRequest, NextResponse } from "next/server";
import { redis } from "@/src/libs/redis";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { email, username, password } = body;

  if (!email || !username || !password) {
    return NextResponse.json({ message: "Missing fields" }, { status: 400 });
  }

  // Check if user already exists
  const existingUser = await redis.get(`user:${email}`);
  if (existingUser) {
    return NextResponse.json({ message: "User already exists" }, { status: 409 });
  }

  // Save user data
  await redis.set(`user:${email}`, JSON.stringify({ username, password }));

  return NextResponse.json({ message: "User registered successfully" });
}
