// backend/models/StudentProfile.js
import mongoose from "mongoose";

const studentProfileSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", unique: true },
  tenthScore: Number,
  twelfthScore: Number,
  interests: [String],
  skills: [String],
});

export default mongoose.model("StudentProfile", studentProfileSchema);
