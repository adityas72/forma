import { Schema, model } from "mongoose";

const critiqueIssueSchema = new Schema(
  {
    title: String,
    severity: { type: String, enum: ["critical", "suggested", "minor"] },
    dimension: String,
    summary: String,
    suggestion: String
  },
  { _id: false }
);

const designSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    projectName: { type: String, required: true },
    sourceUrl: String,
    imageUrl: { type: String, required: true },
    critiqueScore: Number,
    improvementTrend: Number,
    overview: String,
    issues: [critiqueIssueSchema]
  },
  { timestamps: true }
);

export const DesignModel = model("Design", designSchema);
