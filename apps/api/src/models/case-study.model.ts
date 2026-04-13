import { Schema, model } from "mongoose";

const caseStudySectionSchema = new Schema(
  {
    label: String,
    content: String
  },
  { _id: false }
);

const caseStudySchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true, index: true },
    visibility: { type: String, enum: ["draft", "public", "portfolio-only"], default: "draft" },
    coverImageUrl: String,
    sections: [caseStudySectionSchema],
    embedded: { type: Boolean, default: false }
  },
  { timestamps: true }
);

export const CaseStudyModel = model("CaseStudy", caseStudySchema);
