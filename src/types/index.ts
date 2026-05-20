export type Category =
  | "Tops"
  | "Jeans"
  | "Dresses"
  | "Shoes"
  | "Heels"
  | "Outerwear";

export type ProductRecord = {
  _id: string;
  name: string;
  slug: string;
  price: number;
  description: string;
  category: Category;
  brand: string;
  images: string[];
  stock: number;
  rating: number;
  featured: boolean;
  specs: string[];
  createdAt?: string;
  updatedAt?: string;
};

export type CartItem = {
  _id: string;
  name: string;
  slug: string;
  price: number;
  image: string;
  quantity: number;
  stock: number;
};

export type OrderStatus = "pending" | "paid" | "processing" | "shipped" | "delivered";

export type OrderRecord = {
  _id: string;
  items: Array<{
    productId: string;
    name: string;
    slug: string;
    image: string;
    price: number;
    quantity: number;
  }>;
  shipping: {
    fullName: string;
    address: string;
    phone: string;
  };
  subtotal: number;
  shippingFee: number;
  total: number;
  paymentStatus: "pending" | "paid";
  status: OrderStatus;
  stripeSessionId?: string;
  createdAt?: string;
};
