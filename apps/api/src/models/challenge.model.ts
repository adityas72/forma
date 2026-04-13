import { Schema, model } from "mongoose";

const challengeSchema = new Schema(
  {
    title: { type: String, required: true },
    brief: { type: String, required: true },
    category: { type: String, required: true },
    publishAt: { type: Date, required: true, index: true },
    deadline: { type: Date, required: true },
    featuredSubmissionId: { type: Schema.Types.ObjectId, ref: "Submission" }
  },
  { timestamps: true }
);

export const ChallengeModel = model("Challenge", challengeSchema);
