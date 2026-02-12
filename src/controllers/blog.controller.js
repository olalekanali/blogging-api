import Blog from "../models/blog.model.js";

const readingTime = body => Math.ceil(body.split(" ").length / 200);

export const createBlog = async (req, res) => {
  try {
    const lastBlog = await Blog.findOne({ author: req.user.userId })
      .sort({ blogId: -1 });

    let nextBlogId = 1;

    if (lastBlog && typeof lastBlog.blogId === "number") {
      nextBlogId = lastBlog.blogId + 1;
    }

    const blog = await Blog.create({
      ...req.body,
      blogId: nextBlogId,
      author: req.user.userId,
      reading_time: readingTime(req.body.body)
    });

    res.status(201).json(blog);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


export const publishBlog = async (req, res) => {
  const blog = await Blog.findOneAndUpdate(
    { blogId: req.params.id, author: req.user.userId },
    { state: "published" },
    { new: true }
  );
  if (!blog) {
    return res.status(403).json({ message: "Not authorized" });
  }
  res.json(blog);
};



export const getBlogs = async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = 20;

  const search = req.query.search;
  const sortBy = req.query.sortBy; 
  const order = req.query.order === "asc" ? 1 : -1;

  let filter = { state: "published" };

  // Search by title or tags
  if (search) {
    filter.$text = { $search: search };
  }

  let sortOptions = { createdAt: -1 };

  if (sortBy) {
    sortOptions = { [sortBy]: order };
  }

  const blogs = await Blog.find(filter)
    .populate("author", "first_name last_name")
    .skip((page - 1) * limit)
    .limit(limit)
    .sort(sortOptions);

  res.json({
    page,
    results: blogs.length,
    blogs
  });
};



export const getSingleBlog = async (req, res) => {
  let filter = {
    blogId: req.params.id,
    state: "published"
  };

  if (req.user) {
    filter = {
      blogId: req.params.id,
      $or: [
        { state: "published" },
        { author: req.user.userId }
      ]
    };
  }

  const blog = await Blog.findOneAndUpdate(
    filter,
    { $inc: { read_count: 1 } },
    { new: true }
  ).populate("author", "first_name last_name email");

  if (!blog) return res.status(404).json({ message: "Not found" });

  res.json(blog);
};

export const updateBlog = async (req, res) => {
  const blog = await Blog.findOneAndUpdate(
    {
      blogId: req.params.id,
      author: req.user.userId
    },
    req.body,
    { new: true }
  );
  if (!blog) {
    return res.status(403).json({ message: "Not authorized" });
  }
  res.json(blog);
};

export const getMyBlogs = async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = 20;
  const state = req.query.state; // draft or published

  let filter = { author: req.user.userId };

  if (state) {
    filter.state = state;
  }

  const blogs = await Blog.find(filter)
    .skip((page - 1) * limit)
    .limit(limit)
    .sort({ createdAt: -1 });

  res.json({
    page,
    results: blogs.length,
    blogs
  });
};

export const deleteBlog = async (req, res) => {
  const blog = await Blog.findOneAndDelete({
    blogId: req.params.id,
    author: req.user.userId
  });

  if (!blog) {
    return res.status(403).json({ message: "Not authorized" });
  }

  res.json({ message: "Blog deleted" });
};
