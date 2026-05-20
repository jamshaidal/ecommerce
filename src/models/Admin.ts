import { InferSchemaType, Model, Schema, model, models } from "mongoose";

const adminSchema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    passwordHash: { type: String, required: true },
  },
  {
    timestamps: true,
  },
);

export type AdminDocument = InferSchemaType<typeof adminSchema> & {
  _id: { toString(): string };
};

export const AdminModel = (models.Admin as Model<AdminDocument>) || model<AdminDocument>("Admin", adminSchema);
