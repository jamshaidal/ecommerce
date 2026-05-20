import bcrypt from "bcryptjs";
import "dotenv/config";
import { generateCatalogProducts } from "@/lib/catalog-generator";
import { connectToDatabase } from "@/lib/db";
import { AdminModel } from "@/models/Admin";
import { ProductModel } from "@/models/Product";

async function run() {
  await connectToDatabase();

  const products = generateCatalogProducts();

  await ProductModel.deleteMany({});
  await ProductModel.insertMany(
    products.map((product) => ({
      name: product.name,
      slug: product.slug,
      price: product.price,
      description: product.description,
      category: product.category,
      brand: product.brand,
      images: product.images,
      stock: product.stock,
      rating: product.rating,
      featured: product.featured,
      specs: product.specs,
    })),
  );

  const adminEmail = (process.env.ADMIN_EMAIL || "admin@example.com").toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD || "Admin@123";
  const passwordHash = await bcrypt.hash(adminPassword, 10);

  await AdminModel.findOneAndUpdate(
    { email: adminEmail },
    {
      name: "Store Admin",
      email: adminEmail,
      passwordHash,
    },
    { upsert: true, new: true },
  );

  console.log(`Seeded ${products.length} products and ensured admin ${adminEmail}.`);
  process.exit(0);
}

run().catch((error) => {
  console.error(error);
  process.exit(1);
});
