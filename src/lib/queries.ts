import { getDemoOrders, getDemoProductById, getDemoProductBySlug, getDemoProducts } from "@/lib/demo-store";
import { isDatabaseConfigured } from "@/lib/db";
import { SHIPPING_FEE } from "@/lib/constants";
import { connectToDatabase } from "@/lib/db";
import { OrderModel } from "@/models/Order";
import { ProductDocument, ProductModel } from "@/models/Product";
import { OrderRecord, ProductRecord } from "@/types";

function serializeProduct(product: ProductDocument): ProductRecord {
  return {
    _id: product._id.toString(),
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
    createdAt: product.createdAt?.toISOString(),
    updatedAt: product.updatedAt?.toISOString(),
  };
}

function serializeOrder(order: {
  _id?: { toString(): string } | string;
  items?: OrderRecord["items"];
  shipping?: Partial<OrderRecord["shipping"]> | null;
  subtotal?: number;
  shippingFee?: number;
  total?: number;
  paymentStatus?: "pending" | "paid";
  status?: OrderRecord["status"];
  stripeSessionId?: string | null;
  createdAt?: Date;
}): OrderRecord {
  return {
    _id: typeof order._id === "string" ? order._id : order._id?.toString() ?? "",
    items: order.items ?? [],
    shipping: {
      fullName: order.shipping?.fullName ?? "",
      address: order.shipping?.address ?? "",
      phone: order.shipping?.phone ?? "",
    },
    subtotal: order.subtotal ?? 0,
    shippingFee: order.shippingFee ?? SHIPPING_FEE,
    total: order.total ?? 0,
    paymentStatus: order.paymentStatus ?? "pending",
    status: order.status ?? "pending",
    stripeSessionId: order.stripeSessionId ?? undefined,
    createdAt: order.createdAt?.toISOString(),
  };
}

export async function getFeaturedProducts(limit = 8) {
  if (!isDatabaseConfigured()) {
    return getDemoProducts()
      .filter((product) => product.featured)
      .sort((left, right) => {
        const leftPriority = left.category === "Shoes" || left.category === "Heels" ? 0 : 1;
        const rightPriority = right.category === "Shoes" || right.category === "Heels" ? 0 : 1;
        return leftPriority - rightPriority;
      })
      .slice(0, limit);
  }

  try {
    await connectToDatabase();
    const products = await ProductModel.find({ featured: true }).sort({ createdAt: -1 }).limit(limit).lean();
    return products.map((product) => serializeProduct(product as ProductDocument));
  } catch {
    return getDemoProducts()
      .filter((product) => product.featured)
      .sort((left, right) => {
        const leftPriority = left.category === "Shoes" || left.category === "Heels" ? 0 : 1;
        const rightPriority = right.category === "Shoes" || right.category === "Heels" ? 0 : 1;
        return leftPriority - rightPriority;
      })
      .slice(0, limit);
  }
}

export async function getProductBySlug(slug: string) {
  if (!isDatabaseConfigured()) {
    return getDemoProductBySlug(slug);
  }

  try {
    await connectToDatabase();
    const product = await ProductModel.findOne({ slug }).lean();
    return product ? serializeProduct(product as ProductDocument) : null;
  } catch {
    return getDemoProductBySlug(slug);
  }
}

export async function getProductById(id: string) {
  if (!isDatabaseConfigured()) {
    return getDemoProductById(id);
  }

  try {
    await connectToDatabase();
    const product = await ProductModel.findById(id).lean();
    return product ? serializeProduct(product as ProductDocument) : null;
  } catch {
    return getDemoProductById(id);
  }
}

export async function getProducts(filters: {
  category?: string;
  brand?: string;
  minPrice?: number;
  maxPrice?: number;
  featured?: boolean;
}) {
  const query: {
    category?: string;
    brand?: string;
    featured?: boolean;
    price?: {
      $gte?: number;
      $lte?: number;
    };
  } = {};

  if (filters.category) {
    query.category = filters.category;
  }

  if (filters.brand) {
    query.brand = filters.brand;
  }

  if (filters.featured) {
    query.featured = true;
  }

  if (filters.minPrice || filters.maxPrice) {
    query.price = {};

    if (filters.minPrice) {
      query.price.$gte = filters.minPrice;
    }

    if (filters.maxPrice) {
      query.price.$lte = filters.maxPrice;
    }
  }

  const applyFilters = (products: ProductRecord[]) =>
    products.filter((product) => {
      if (filters.category && product.category !== filters.category) {
        return false;
      }

      if (filters.brand && product.brand !== filters.brand) {
        return false;
      }

      if (filters.featured && !product.featured) {
        return false;
      }

      if (filters.minPrice && product.price < filters.minPrice) {
        return false;
      }

      if (filters.maxPrice && product.price > filters.maxPrice) {
        return false;
      }

      return true;
    });

  if (!isDatabaseConfigured()) {
    return applyFilters(getDemoProducts());
  }

  try {
    await connectToDatabase();
    const products = await ProductModel.find(query).sort({ createdAt: -1 }).lean();
    return products.map((product) => serializeProduct(product as ProductDocument));
  } catch {
    return applyFilters(getDemoProducts());
  }
}

export async function getDistinctBrands() {
  if (!isDatabaseConfigured()) {
    return Array.from(new Set(getDemoProducts().map((product) => product.brand))).sort();
  }

  try {
    await connectToDatabase();
    const brands = await ProductModel.distinct("brand");
    return brands.sort();
  } catch {
    return Array.from(new Set(getDemoProducts().map((product) => product.brand))).sort();
  }
}

export async function getAdminStats() {
  if (!isDatabaseConfigured()) {
    const products = getDemoProducts();
    const orders = getDemoOrders();
    return {
      productCount: products.length,
      orderCount: orders.length,
      paidOrders: orders.filter((order) => order.paymentStatus === "paid").length,
      stockValue: products.reduce((total, product) => total + product.price * product.stock, 0),
    };
  }

  try {
    await connectToDatabase();
    const [productCount, orderCount, paidOrders, stockValue] = await Promise.all([
      ProductModel.countDocuments(),
      OrderModel.countDocuments(),
      OrderModel.countDocuments({ paymentStatus: "paid" }),
      ProductModel.aggregate([
        {
          $group: {
            _id: null,
            total: { $sum: { $multiply: ["$price", "$stock"] } },
          },
        },
      ]),
    ]);

    return {
      productCount,
      orderCount,
      paidOrders,
      stockValue: stockValue[0]?.total ?? 0,
    };
  } catch {
    const products = getDemoProducts();
    const orders = getDemoOrders();
    return {
      productCount: products.length,
      orderCount: orders.length,
      paidOrders: orders.filter((order) => order.paymentStatus === "paid").length,
      stockValue: products.reduce((total, product) => total + product.price * product.stock, 0),
    };
  }
}

export async function getOrders() {
  if (!isDatabaseConfigured()) {
    return getDemoOrders();
  }

  try {
    await connectToDatabase();
    const orders = await OrderModel.find().sort({ createdAt: -1 }).lean();
    return orders.map((order) => serializeOrder(order));
  } catch {
    return getDemoOrders();
  }
}
