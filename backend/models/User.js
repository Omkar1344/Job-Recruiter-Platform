import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: { type: String },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  phone: { type: String },
  skills: [{ type: String }],
  experience: { type: String },
  education: { type: String },
  resumeUrl: { type: String },
  profilePic: { type: String },
  role: { type: String, enum: ["jobseeker", "recruiter"], default: "jobseeker" }
}, { timestamps: true });

export default mongoose.model("User", userSchema);
