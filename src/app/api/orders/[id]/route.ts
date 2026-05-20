import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { getAdminSession } from "@/lib/auth";
import { connectToDatabase, isDatabaseConfigured } from "@/lib/db";
import { updateDemoOrder } from "@/lib/demo-store";
import { OrderModel } from "@/models/Order";

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await getAdminSession();

  if (!session) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const { id } = await params;
  const { status } = await request.json();

  if (!isDatabaseConfigured()) {
    updateDemoOrder(id, { status });
    revalidatePath("/admin/orders");
    return NextResponse.json({ ok: true });
  }

  await connectToDatabase();

  await OrderModel.findByIdAndUpdate(id, { status }, { new: true });
  revalidatePath("/admin/orders");

  return NextResponse.json({ ok: true });
}
