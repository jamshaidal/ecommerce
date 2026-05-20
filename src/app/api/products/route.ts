import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { getAdminSession } from "@/lib/auth";
import { createDemoProduct } from "@/lib/demo-store";
import { connectToDatabase, isDatabaseConfigured } from "@/lib/db";
import { slugify } from "@/lib/utils";
import { ProductModel } from "@/models/Product";

export async function POST(request: Request) {
  const session = await getAdminSession();

  if (!session) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const payload = await request.json();
  const baseSlug = slugify(String(payload.name || "product"));
  const slug = `${baseSlug}-${Date.now().toString().slice(-6)}`;

  if (!isDatabaseConfigured()) {
    const product = createDemoProduct({
      _id: `demo-${slug}`,
      slug,
      name: String(payload.name || "Product"),
      price: Number(payload.price || 0),
      description: String(payload.description || ""),
      category: payload.category,
      brand: String(payload.brand || ""),
      images: payload.images?.length ? payload.images : ["https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1200&q=80"],
      stock: Number(payload.stock || 0),
      rating: Number(payload.rating || 4.5),
      featured: Boolean(payload.featured),
      specs: Array.isArray(payload.specs) ? payload.specs : [],
    });

    revalidatePath("/");
    revalidatePath("/products");
    revalidatePath("/admin");

    return NextResponse.json({ id: product._id }, { status: 201 });
  }

  await connectToDatabase();

  const product = await ProductModel.create({
    ...payload,
    slug,
    images: payload.images?.length ? payload.images : ["https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1200&q=80"],
  });

  revalidatePath("/");
  revalidatePath("/products");
  revalidatePath("/admin");

  return NextResponse.json({ id: product._id.toString() }, { status: 201 });
}
