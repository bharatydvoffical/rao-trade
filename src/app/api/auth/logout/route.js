import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { cookieName } from "../_lib";

export async function POST() {
  const cookieStore = await cookies();
  cookieStore.set(cookieName, "", { httpOnly: true, maxAge: 0, path: "/" });
  return NextResponse.json({ success: true });
}
