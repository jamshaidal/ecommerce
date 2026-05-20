import { NextResponse } from "next/server";
import { fallbackProducts } from "@/lib/fallback-data";
import { createDemoOrder } from "@/lib/demo-store";
import { SHIPPING_FEE } from "@/lib/constants";
import { connectToDatabase, isDatabaseConfigured } from "@/lib/db";
import { OrderModel } from "@/models/Order";
import { ProductModel } from "@/models/Product";

type RequestCartItem = {
  _id: string;
  quantity: number;
};

type RequestShipping = {
  fullName: string;
  address: string;
  phone: string;
};

type RequestPayment = {
  cardName: string;
  cardNumber: string;
  expiry: string;
  cvv: string;
};

export async function POST(request: Request) {
  try {
    const { items, shipping, payment } = (await request.json()) as {
      items?: RequestCartItem[];
      shipping?: RequestShipping;
      payment?: RequestPayment;
    };

    if (!Array.isArray(items) || items.length === 0) {
      return NextResponse.json({ error: "Your cart is empty." }, { status: 400 });
    }

    if (!shipping?.fullName || !shipping?.address || !shipping?.phone) {
      return NextResponse.json({ error: "Please complete your shipping details." }, { status: 400 });
    }

    const sanitizedCardNumber = payment?.cardNumber?.replace(/\s+/g, "") ?? "";

    if (!payment?.cardName || !sanitizedCardNumber || !payment?.expiry || !payment?.cvv) {
      return NextResponse.json({ error: "Please complete the Visa payment form." }, { status: 400 });
    }

    if (!/^4\d{12}(\d{3})?$/.test(sanitizedCardNumber)) {
      return NextResponse.json({ error: "Use a Visa-style test number that starts with 4." }, { status: 400 });
    }

    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(payment.expiry)) {
      return NextResponse.json({ error: "Expiry must use MM/YY format." }, { status: 400 });
    }

    if (!/^\d{3,4}$/.test(payment.cvv)) {
      return NextResponse.json({ error: "CVV must be 3 or 4 digits." }, { status: 400 });
    }

    let normalizedItems: Array<{
      productId: string;
      name: string;
      slug: string;
      image: string;
      price: number;
      quantity: number;
    }> = [];
    let orderId = `demo-${Date.now()}`;
    const databaseConfigured = isDatabaseConfigured();

    if (databaseConfigured) {
      await connectToDatabase();
      const productIds = items.map((item) => item._id);
      const products = await ProductModel.find({ _id: { $in: productIds } }).lean();
      const productMap = new Map(products.map((product) => [product._id.toString(), product]));

      normalizedItems = items.map((item) => {
        const product = productMap.get(item._id);

        if (!product) {
          throw new Error("A product in your cart no longer exists.");
        }

        return {
          productId: product._id.toString(),
          name: product.name,
          slug: product.slug,
          image: product.images[0],
          price: product.price,
          quantity: Math.max(1, Math.min(item.quantity, product.stock)),
        };
      });
    } else {
      const productMap = new Map(fallbackProducts.map((product) => [product._id, product]));

      normalizedItems = items.map((item) => {
        const product = productMap.get(item._id);

        if (!product) {
          throw new Error("A product in your cart is unavailable in demo mode.");
        }

        return {
          productId: product._id,
          name: product.name,
          slug: product.slug,
          image: product.images[0],
          price: product.price,
          quantity: Math.max(1, Math.min(item.quantity, product.stock)),
        };
      });
    }

    const subtotal = normalizedItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const total = subtotal + SHIPPING_FEE;

    if (databaseConfigured) {
      const order = await OrderModel.create({
        items: normalizedItems,
        shipping,
        subtotal,
        shippingFee: SHIPPING_FEE,
        total,
        paymentStatus: "paid",
        status: "paid",
      });

      orderId = order._id.toString();
    } else {
      createDemoOrder({
        _id: orderId,
        items: normalizedItems,
        shipping,
        subtotal,
        shippingFee: SHIPPING_FEE,
        total,
        paymentStatus: "paid",
        status: "paid",
        createdAt: new Date().toISOString(),
      });
    }

    const appUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
    const query = new URLSearchParams({
      orderId,
      payment: "simulated",
      total: total.toString(),
    });

    return NextResponse.json({ url: `${appUrl}/checkout/success?${query.toString()}` });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Could not process demo payment." },
      { status: 500 },
    );
  }
}
