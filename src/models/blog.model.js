import mongoose from "mongoose";

const blogSchema = new mongoose.Schema({
  blogId: { type: Number, required: true }, // 👈 per-user auto increment
  title: { type: String, required: true },
  description: String,
  body: { type: String, required: true },
  tags: [String],
  author: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  state: { type: String, enum: ["draft", "published"], default: "draft" },
  read_count: { type: Number, default: 0 },
  reading_time: Number
}, { timestamps: true });

// Ensure one user cannot have duplicate blogId
blogSchema.index({ author: 1, blogId: 1 }, { unique: true });
blogSchema.index({ title: "text", tags: "text" });

export default mongoose.model("Blog", blogSchema);
