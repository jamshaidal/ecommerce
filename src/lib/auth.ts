import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { AUTH_COOKIE } from "@/lib/constants";
import { connectToDatabase, isDatabaseConfigured } from "@/lib/db";
import { AdminModel } from "@/models/Admin";

type AdminToken = {
  adminId: string;
  email: string;
};

function getJwtSecret() {
  const secret = process.env.JWT_SECRET;

  if (!secret) {
    return "studio-commerce-demo-secret";
  }

  return secret;
}

export async function createAdminToken(payload: AdminToken) {
  return jwt.sign(payload, getJwtSecret(), { expiresIn: "7d" });
}

export function verifyAdminToken(token: string) {
  return jwt.verify(token, getJwtSecret()) as AdminToken;
}

export async function getAdminSession() {
  const cookieStore = await cookies();
  const token = cookieStore.get(AUTH_COOKIE)?.value;

  if (!token) {
    return null;
  }

  try {
    return verifyAdminToken(token);
  } catch {
    return null;
  }
}

export async function requireAdmin() {
  const session = await getAdminSession();

  if (!session) {
    redirect("/admin/login");
  }

  return session;
}

export async function authenticateAdmin(email: string, password: string) {
  if (!isDatabaseConfigured()) {
    const adminEmail = (process.env.ADMIN_EMAIL || "admin@example.com").toLowerCase();
    const adminPassword = process.env.ADMIN_PASSWORD || "Admin@123";

    if (email === adminEmail && password === adminPassword) {
      return {
        id: "demo-admin",
        email: adminEmail,
        name: "Demo Admin",
      };
    }

    return null;
  }

  await connectToDatabase();
  const admin = await AdminModel.findOne({ email }).lean();

  if (!admin) {
    return null;
  }

  const validPassword = await bcrypt.compare(password, admin.passwordHash);

  if (!validPassword) {
    return null;
  }

  return {
    id: admin._id.toString(),
    email: admin.email,
    name: admin.name,
  };
}
