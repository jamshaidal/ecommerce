import { InferSchemaType, Model, Schema, model, models } from "mongoose";
import { CATEGORIES } from "@/lib/constants";

const productSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, trim: true },
    price: { type: Number, required: true, min: 1 },
    description: { type: String, required: true },
    category: { type: String, required: true, enum: CATEGORIES },
    brand: { type: String, required: true },
    images: { type: [String], default: [] },
    stock: { type: Number, required: true, min: 0 },
    rating: { type: Number, default: 4.4 },
    featured: { type: Boolean, default: false },
    specs: { type: [String], default: [] },
  },
  {
    timestamps: true,
  },
);

export type ProductDocument = InferSchemaType<typeof productSchema> & {
  _id: { toString(): string };
  createdAt?: Date;
  updatedAt?: Date;
};

export const ProductModel = (models.Product as Model<ProductDocument>) || model<ProductDocument>("Product", productSchema);
