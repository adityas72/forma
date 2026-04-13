import { Schema, model } from "mongoose";

const userSchema = new Schema(
  {
    username: { type: String, required: true, unique: true, index: true },
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, index: true },
    avatarUrl: String,
    role: { type: String, enum: ["designer", "developer", "both"], required: true },
    bio: String,
    skills: [String],
    portfolioTheme: { type: String, enum: ["minimal", "editorial", "bold"], default: "editorial" },
    accentColor: { type: String, default: "#F4845F" },
    isPro: { type: Boolean, default: false }
  },
  { timestamps: true }
);

export const UserModel = model("User", userSchema);
