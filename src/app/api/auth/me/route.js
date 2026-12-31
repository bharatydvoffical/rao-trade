import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { cookieName, readSession } from "../_lib";

export async function GET() {
  const cookieStore = await cookies();
  const session = readSession(cookieStore.get(cookieName)?.value);
  return session
    ? NextResponse.json({ authenticated: true, user: { name: session.name, email: session.email } })
    : NextResponse.json({ authenticated: false }, { status: 401 });
}
