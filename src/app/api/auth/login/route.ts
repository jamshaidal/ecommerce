import { NextResponse } from "next/server";
import { authenticateAdmin, createAdminToken } from "@/lib/auth";
import { AUTH_COOKIE } from "@/lib/constants";

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json();
    const admin = await authenticateAdmin(String(email).toLowerCase(), String(password));

    if (!admin) {
      return NextResponse.json({ error: "Invalid admin credentials." }, { status: 401 });
    }

    const token = await createAdminToken({
      adminId: admin.id,
      email: admin.email,
    });

    const response = NextResponse.json({ ok: true });
    response.cookies.set(AUTH_COOKIE, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });

    return response;
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Login failed." },
      { status: 500 },
    );
  }
}
