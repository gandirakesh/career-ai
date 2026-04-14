import { Router } from "express";
import { z } from "zod";
import { ok, badRequest, notFound } from "../lib/http.js";
import { authMiddleware } from "../lib/auth.js";
import { db } from "../db.js"; // ✅ IMPORTANT

const router = Router();


// ---------------- GET PROFILE ----------------
router.get("/me", authMiddleware, async (req, res) => {
  try {
    const userId = req.auth.sub;

    const profile = await db.profile.findUnique({
      where: { userId },
    });

    if (!profile) return notFound(res, "Profile not found");

    return ok(res, {
      ...profile,
      skills: profile.skills ? profile.skills.split(",") : null,
    });

  } catch (err) {
    console.error(err);
    return badRequest(res, "Failed to fetch profile");
  }
});


// ---------------- UPDATE PROFILE ----------------
router.put("/me", authMiddleware, async (req, res) => {
  try {
    const schema = z.object({
      full_name: z.string().nullable().optional(),
      avatar_url: z.string().url().nullable().optional(),
      bio: z.string().nullable().optional(),
      headline: z.string().nullable().optional(),
      location: z.string().nullable().optional(),
      website: z.string().url().nullable().optional(),
      skills: z.array(z.string()).nullable().optional(),
    });

    const parsed = schema.safeParse(req.body);
    if (!parsed.success) {
      return badRequest(res, "Invalid payload", parsed.error.flatten());
    }

    const userId = req.auth.sub;

    const existing = await db.profile.findUnique({
      where: { userId },
    });

    if (!existing) return notFound(res, "Profile not found");

    const update = parsed.data;

    const profile = await db.profile.update({
      where: { userId },
      data: {
        full_name: update.full_name,
        avatar_url: update.avatar_url,
        bio: update.bio,
        headline: update.headline,
        location: update.location,
        website: update.website,
        skills: update.skills ? update.skills.join(",") : undefined,
      },
    });

    return ok(res, {
      ...profile,
      skills: profile.skills ? profile.skills.split(",") : null,
    });

  } catch (err) {
    console.error(err);
    return badRequest(res, "Failed to update profile");
  }
});

export default router;