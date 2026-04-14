import { Router } from "express";
import { z } from "zod";
import bcrypt from "bcryptjs";
import { randomUUID } from "node:crypto";
import { db } from "../db.js";
import { signToken, authMiddleware } from "../lib/auth.js";
import { OAuth2Client } from "google-auth-library";

const router = Router();
const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

// ================= SIGNUP =================
router.post("/signup", async (req, res) => {
  try {
    const schema = z.object({
      email: z.string().email(),
      password: z.string().min(6),
      full_name: z.string().min(1),
      role: z.enum(["student", "job_seeker", "recruiter"]),
    });

    const parsed = schema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ error: "Invalid payload" });
    }

    const { email, password, full_name, role } = parsed.data;

    const existing = await db.user.findUnique({ where: { email } });
    if (existing) {
      return res.status(400).json({ error: "Email already exists" });
    }

    const user = await db.user.create({
      data: {
        id: randomUUID(),
        email,
        password: bcrypt.hashSync(password, 10),
        role,
        profile: {
          create: {
            id: randomUUID(),
            full_name,
            role,
          },
        },
      },
      include: { profile: true },
    });

    const token = signToken({ sub: user.id, email: user.email });

    res.json({ token, user, profile: user.profile });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Signup failed" });
  }
});

// ================= LOGIN =================
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await db.user.findUnique({
      where: { email },
      include: { profile: true },
    });

    if (!user) return res.status(401).json({ error: "User not found" });
    if (!user.password) return res.status(401).json({ error: "Use Google login" });

    const valid = bcrypt.compareSync(password, user.password);
    if (!valid) return res.status(401).json({ error: "Wrong password" });

    // 🔥 ENSURE PROFILE EXISTS
    if (!user.profile) {
      user.profile = await db.profile.create({
        data: {
          id: randomUUID(),
          userId: user.id,
          full_name: "User",
          role: user.role || "job_seeker",
        },
      });
    }

    const token = signToken({ sub: user.id, email: user.email });

    res.json({ token, user, profile: user.profile });

  } catch (err) {
    res.status(500).json({ error: "Login failed" });
  }
});

// ================= GOOGLE =================
router.post("/google", async (req, res) => {
  try {
    const { credential } = req.body;

    const ticket = await client.verifyIdToken({
      idToken: credential,
      audience: process.env.GOOGLE_CLIENT_ID,
    });

    const payload = ticket.getPayload();
    const email = payload.email;
    const name = payload.name || "User";

    let user = await db.user.findUnique({
      where: { email },
      include: { profile: true },
    });

    if (!user) {
      user = await db.user.create({
        data: {
          id: randomUUID(),
          email,
          password: "",
          role: "job_seeker",
          profile: {
            create: {
              id: randomUUID(),
              full_name: name,
              role: "job_seeker",
            },
          },
        },
        include: { profile: true },
      });
    }

    if (!user.profile) {
      user.profile = await db.profile.create({
        data: {
          id: randomUUID(),
          userId: user.id,
          full_name: name,
          role: "job_seeker",
        },
      });
    }

    const token = signToken({ sub: user.id, email: user.email });

    res.json({ token, user, profile: user.profile });

  } catch {
    res.status(500).json({ error: "Google login failed" });
  }
});

// ================= ME =================
router.get("/me", authMiddleware, async (req, res) => {
  const user = await db.user.findUnique({
    where: { id: req.auth.sub },
    include: { profile: true },
  });

  if (!user) return res.status(404).json({ error: "User not found" });

  res.json({ user, profile: user.profile });
});

export default router;