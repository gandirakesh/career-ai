import { Router } from "express";
import { z } from "zod";
import { randomUUID } from "node:crypto";
import { ok, created, badRequest, forbidden, notFound } from "../lib/http.js";
import { authMiddleware } from "../lib/auth.js";
import { db } from "../db.js"; // ✅ FIXED

const router = Router();


// ---------------- GET MY POSTS ----------------
router.get("/me", authMiddleware, async (req, res) => {
  try {
    const posts = await db.post.findMany({
      where: { user_id: req.auth.sub },
      orderBy: { createdAt: "desc" },
    });

    return ok(res, posts);
  } catch (err) {
    console.error(err);
    return badRequest(res, "Failed to fetch posts");
  }
});


// ---------------- CREATE POST ----------------
router.post("/", authMiddleware, async (req, res) => {
  try {
    const schema = z.object({
      content: z.string().min(1),
      post_type: z.string().default("text"),
      media_url: z.string().url().nullable().optional(),
    });

    const parsed = schema.safeParse(req.body);
    if (!parsed.success) {
      return badRequest(res, "Invalid payload", parsed.error.flatten());
    }

    const post = await db.post.create({
      data: {
        id: randomUUID(),
        user_id: req.auth.sub,
        content: parsed.data.content,
        post_type: parsed.data.post_type,
        media_url: parsed.data.media_url ?? null,
      },
    });

    return created(res, post);
  } catch (err) {
    console.error(err);
    return badRequest(res, "Failed to create post");
  }
});


// ---------------- TOGGLE LIKE ----------------
router.post("/:id/toggle-like", authMiddleware, async (req, res) => {
  try {
    const post = await db.post.findUnique({
      where: { id: req.params.id },
    });

    if (!post) return notFound(res, "Post not found");

    const existing = await db.like.findFirst({
      where: {
        post_id: req.params.id,
        user_id: req.auth.sub,
      },
    });

    if (existing) {
      await db.like.delete({
        where: { id: existing.id },
      });
    } else {
      await db.like.create({
        data: {
          id: randomUUID(),
          post_id: req.params.id,
          user_id: req.auth.sub,
        },
      });
    }

    const updated = await db.post.findUnique({
      where: { id: req.params.id },
    });

    return ok(res, updated);

  } catch (err) {
    console.error(err);
    return badRequest(res, "Failed to toggle like");
  }
});


// ---------------- DELETE POST ----------------
router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    const post = await db.post.findUnique({
      where: { id: req.params.id },
    });

    if (!post) return notFound(res, "Post not found");

    if (post.user_id !== req.auth.sub) {
      return forbidden(res, "Not your post");
    }

    await db.post.delete({
      where: { id: req.params.id },
    });

    return ok(res, { deleted: true });

  } catch (err) {
    console.error(err);
    return badRequest(res, "Failed to delete post");
  }
});

export default router;