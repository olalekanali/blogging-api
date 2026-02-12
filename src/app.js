import express from "express";
import authRoutes from "./routes/auth.routes.js";
import blogRoutes from "./routes/blog.routes.js";

const app = express();
app.use(express.json());

app.use("/auth", authRoutes);
app.use("/blogs", blogRoutes);

export default app;