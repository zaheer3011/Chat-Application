import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true, minlength: 6 },
    profilePic: { type: String, default: "" },
    bio: { type: String, default: "Hey There! Iam using QuickChat" },
  },
  { timestamps: true },
);

const User = mongoose.model("User", userSchema);

export default User;
