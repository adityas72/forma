import { Schema, model } from "mongoose";

const rubricSchema = new Schema(
  {
    clarity: { type: Number, min: 1, max: 5 },
    creativity: { type: Number, min: 1, max: 5 },
    usability: { type: Number, min: 1, max: 5 }
  },
  { _id: false }
);

const submissionSchema = new Schema(
  {
    challengeId: { type: Schema.Types.ObjectId, ref: "Challenge", required: true, index: true },
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    imageUrl: { type: String, required: true },
    description: String,
    rubric: rubricSchema,
    score: Number
  },
  { timestamps: true }
);

export const SubmissionModel = model("Submission", submissionSchema);
