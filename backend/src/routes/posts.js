import express from "express";

const router = express.Router();

// ---------------- MOCK DATA ----------------
let posts = [
  {
    id: 1,
    title: "First Post",
    content: "This is a test post",
    userId: "1",
  },
];

// ---------------- GET ALL POSTS ----------------
router.get("/", (req, res) => {
  res.json(posts);
});

// ---------------- GET MY POSTS ----------------
router.get("/me", (req, res) => {
  res.json(posts);
});

// ---------------- CREATE POST ----------------
router.post("/", (req, res) => {
  const newPost = {
    id: Date.now(),
    ...req.body,
  };
  posts.push(newPost);
  res.json(newPost);
});

export default router;