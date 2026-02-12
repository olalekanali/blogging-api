import { Router } from "express";
import optionalAuth from "../middleware/optionalAuth.js";
import auth from "../middleware/auth.js";
import {
  createBlog,
  getBlogs,
  getMyBlogs,
  getSingleBlog,
  publishBlog,
  updateBlog,
  deleteBlog
} from "../controllers/blog.controller.js";

const router = Router();

router.get("/", optionalAuth, getBlogs);
router.get("/me", auth, getMyBlogs);
router.get("/:id", optionalAuth, getSingleBlog);

router.post("/", auth, createBlog);
router.post("/:id/publish", auth, publishBlog);

router.patch("/:id", auth, updateBlog);
router.delete("/:id", auth, deleteBlog);


export default router;
