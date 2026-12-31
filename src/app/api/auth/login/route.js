import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import clientPromise from "../../../../../lib/mongodb";
import { cookieName, createSession, verifyPassword } from "../_lib";

export async function POST(request) {
  try {
    const { email, password } = await request.json();
    if (!email?.trim() || !password) {
      return NextResponse.json({ error: "Email and password are required." }, { status: 400 });
    }
    const client = await clientPromise;
    const users = client.db("raoTrade").collection("users");
    const user = await users.findOne({ email: email.trim().toLowerCase() });
    if (!user || !verifyPassword(password, user.passwordHash)) {
      return NextResponse.json({ error: "Invalid email or password." }, { status: 401 });
    }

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
    return NextResponse.json({ error: error.message || "Unable to log in." }, { status: 500 });
  }
}
