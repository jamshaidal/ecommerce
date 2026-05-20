import { InferSchemaType, Model, Schema, model, models } from "mongoose";
import { ORDER_STATUSES, SHIPPING_FEE } from "@/lib/constants";

const orderSchema = new Schema(
  {
    items: [
      {
        productId: { type: String, required: true },
        name: { type: String, required: true },
        slug: { type: String, required: true },
        image: { type: String, required: true },
        price: { type: Number, required: true },
        quantity: { type: Number, required: true },
      },
    ],
    shipping: {
      fullName: { type: String, required: true },
      address: { type: String, required: true },
      phone: { type: String, required: true },
    },
    subtotal: { type: Number, required: true },
    shippingFee: { type: Number, default: SHIPPING_FEE },
    total: { type: Number, required: true },
    paymentStatus: { type: String, enum: ["pending", "paid"], default: "pending" },
    status: { type: String, enum: ORDER_STATUSES, default: "pending" },
    stripeSessionId: { type: String },
  },
  {
    timestamps: true,
  },
);

export type OrderDocument = InferSchemaType<typeof orderSchema> & {
  _id: { toString(): string };
  createdAt?: Date;
};

export const OrderModel = (models.Order as Model<OrderDocument>) || model<OrderDocument>("Order", orderSchema);
