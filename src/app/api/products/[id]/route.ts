import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { getAdminSession } from "@/lib/auth";
import { deleteDemoProduct, updateDemoProduct } from "@/lib/demo-store";
import { connectToDatabase, isDatabaseConfigured } from "@/lib/db";
import { ProductModel } from "@/models/Product";

async function ensureAdmin() {
  const session = await getAdminSession();

  if (!session) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  return null;
}

export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const unauthorized = await ensureAdmin();
  if (unauthorized) return unauthorized;

  const { id } = await params;
  const payload = await request.json();

  if (!isDatabaseConfigured()) {
    const product = updateDemoProduct(id, {
      ...payload,
      images: payload.images?.length ? payload.images : ["https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1200&q=80"],
    });

    if (!product) {
      return NextResponse.json({ error: "Product not found." }, { status: 404 });
    }

    revalidatePath("/");
    revalidatePath("/products");
    revalidatePath(`/products/${product.slug}`);
    revalidatePath("/admin");

    return NextResponse.json({ ok: true });
  }

  await connectToDatabase();

  const product = await ProductModel.findByIdAndUpdate(
    id,
    {
      ...payload,
      images: payload.images?.length ? payload.images : ["https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1200&q=80"],
    },
    { new: true },
  );

  if (!product) {
    return NextResponse.json({ error: "Product not found." }, { status: 404 });
  }

  revalidatePath("/");
  revalidatePath("/products");
  revalidatePath(`/products/${product.slug}`);
  revalidatePath("/admin");

  return NextResponse.json({ ok: true });
}

export async function DELETE(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const unauthorized = await ensureAdmin();
  if (unauthorized) return unauthorized;

  const { id } = await params;

  if (!isDatabaseConfigured()) {
    deleteDemoProduct(id);
    revalidatePath("/");
    revalidatePath("/products");
    revalidatePath("/admin");
    return NextResponse.json({ ok: true });
  }

  await connectToDatabase();
  await ProductModel.findByIdAndDelete(id);

  revalidatePath("/");
  revalidatePath("/products");
  revalidatePath("/admin");

  return NextResponse.json({ ok: true });
}

export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const formData = await request.formData();

  if (formData.get("_method") === "DELETE") {
    return DELETE(request, { params });
  }

  return NextResponse.json({ error: "Unsupported action." }, { status: 400 });
}
