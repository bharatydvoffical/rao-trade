import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import clientPromise from "../../../../../lib/mongodb";
import { cookieName, createSession, hashPassword } from "../_lib";

export async function POST(request) {
  try {
    const { name, email, password } = await request.json();
    if (!name?.trim() || !email?.trim() || !password || password.length < 8) {
      return NextResponse.json({ error: "Valid name, email and 8-character password are required." }, { status: 400 });
    }

    const client = await clientPromise;
    const users = client.db("raoTrade").collection("users");
    const normalizedEmail = email.trim().toLowerCase();
    if (await users.findOne({ email: normalizedEmail })) {
      return NextResponse.json({ error: "An account already exists with this email." }, { status: 409 });
    }

    const user = {
      _id: new ObjectId(),
      name: name.trim(),
      email: normalizedEmail,
      passwordHash: hashPassword(password),
      balance: 10000,
      kycStatus: "not_submitted",
      createdAt: new Date(),
    };
    await users.insertOne(user);

    const cookieStore = await cookies();
    cookieStore.set(cookieName, createSession(user), {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7,
      path: "/",
    });
    return NextResponse.json({ user: { name: user.name, email: user.email } });
  } catch (error) {
    return NextResponse.json({ error: error.message || "Unable to create account." }, { status: 500 });
  }
}
