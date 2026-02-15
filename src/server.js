import express from "express";
import authRoutes from "./routes/auth.routes.js";
import blogRoutes from "./routes/blog.routes.js";
import mongoose from "mongoose";
import dotenv from "dotenv";
// import app from "./app.js";

const app = express();
app.use(express.json());

dotenv.config();

app.use("/auth", authRoutes);
app.use("/blogs", blogRoutes);


app.get("/", (req, res) => {
  res.send("Welcome to the Blogging Platform API");
});

mongoose.connect(process.env.MONGO_URI)
.then(() => {
  console.log("MongoDB connected");
  app.listen(process.env.PORT, () =>
    console.log(`Server running on port ${process.env.PORT}`)
  );
})
.catch(console.error);