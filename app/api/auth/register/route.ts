import { NextResponse } from "next/server";
import { userStore } from "@/lib/users";
import { signToken, COOKIE_NAME, cookieOptions } from "@/lib/auth";

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const { name, email, password } = body ?? {};

  if (!name || !email || !password) {
    return NextResponse.json({ error: "name, email and password are required" }, { status: 400 });
  }
  if (password.length < 8) {
    return NextResponse.json({ error: "Password must be at least 8 characters" }, { status: 400 });
  }

  let user;
  try {
    user = await userStore.create({ name, email, password });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Registration failed";
    return NextResponse.json({ error: message }, { status: 409 });
  }

  const token = await signToken({ userId: user.id, email: user.email, name: user.name });
  const res = NextResponse.json({ user }, { status: 201 });
  res.cookies.set(COOKIE_NAME, token, cookieOptions);
  return res;
}
