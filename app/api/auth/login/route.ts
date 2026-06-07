import { NextResponse } from "next/server";
import { userStore } from "@/lib/users";
import { signToken, COOKIE_NAME, cookieOptions } from "@/lib/auth";

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const { email, password } = body ?? {};

  if (!email || !password) {
    return NextResponse.json({ error: "email and password are required" }, { status: 400 });
  }

  const user = await userStore.verify(email, password);
  if (!user) {
    return NextResponse.json({ error: "Invalid email or password" }, { status: 401 });
  }

  const token = await signToken({ userId: user.id, email: user.email, name: user.name });
  const res = NextResponse.json({ user });
  res.cookies.set(COOKIE_NAME, token, cookieOptions);
  return res;
}
