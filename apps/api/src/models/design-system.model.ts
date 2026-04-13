import { Schema, model } from "mongoose";

const tokenSchema = new Schema(
  {
    label: String,
    value: String,
    note: String
  },
  { _id: false }
);

const groupSchema = new Schema(
  {
    name: String,
    description: String,
    tokens: [tokenSchema]
  },
  { _id: false }
);

const designSystemSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    name: { type: String, required: true },
    visibility: { type: String, enum: ["public", "private"], default: "private" },
    groups: [groupSchema]
  },
  { timestamps: true }
);

export const DesignSystemModel = model("DesignSystem", designSystemSchema);
