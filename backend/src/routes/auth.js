import { Router } from "express";
import { z } from "zod";
import bcrypt from "bcryptjs";
import { randomUUID } from "node:crypto";
import { db } from "../db.js";
import { signToken, authMiddleware } from "../lib/auth.js";
import { OAuth2Client } from "google-auth-library";

const router = Router();

console.log("🔥 GOOGLE CLIENT ID:", process.env.GOOGLE_CLIENT_ID);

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

    return res.status(201).json({
      user,
      profile: user.profile,
    });

  } catch (err) {
    console.error("SIGNUP ERROR:", err);
    return res.status(500).json({ error: "Signup failed" });
  }
});



// ================= LOGIN =================
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await db.user.findUnique({
      where: { email },
    });

    if (!user) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    const valid = bcrypt.compareSync(password, user.password);
    if (!valid) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    const profile = await db.profile.findUnique({
      where: { userId: user.id },
    });

    const token = signToken({
      sub: user.id,
      email: user.email,
    });

    return res.json({
      token,
      user,
      profile,
    });

  } catch (err) {
    console.error("LOGIN ERROR:", err);
    return res.status(500).json({ error: "Login failed" });
  }
});



// ================= GOOGLE LOGIN =================
router.post("/google", async (req, res) => {
  try {
    const { credential } = req.body;

    if (!credential) {
      return res.status(400).json({ error: "Missing credential" });
    }

    const ticket = await client.verifyIdToken({
      idToken: credential,
      audience: process.env.GOOGLE_CLIENT_ID,
    });

    const payload = ticket.getPayload();

    const email = payload.email;
    const name = payload.name;

    let user = await db.user.findUnique({
      where: { email },
      include: { profile: true },
    });

    // CREATE USER IF NOT EXISTS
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

    const token = signToken({
      sub: user.id,
      email: user.email,
    });

    return res.json({
      token,
      user,
      profile: user.profile,
    });

  } catch (err) {
    console.error("GOOGLE ERROR:", err);
    return res.status(500).json({ error: "Google login failed" });
  }
});



// ================= GET CURRENT USER =================
router.get("/me", authMiddleware, async (req, res) => {
  try {
    const user = await db.user.findUnique({
      where: { id: req.auth.sub },
    });

    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    const profile = await db.profile.findUnique({
      where: { userId: user.id },
    });

    return res.json({
      user,
      profile,
    });

  } catch (err) {
    console.error("ME ERROR:", err);
    return res.status(500).json({ error: "Failed to fetch user" });
  }
});



export default router;