import { Router } from "express";
import crypto from "crypto";
import { authMiddleware } from "../lib/auth.js";
import { db } from "../db.js";

const router = Router();

// ================= CREATE JOB =================
router.post("/", authMiddleware, async (req, res) => {
  try {
    const user = await db.user.findUnique({
      where: { id: req.auth.sub },
    });

    if (user.role !== "recruiter") {
      return res.status(403).json({ error: "Only recruiters allowed" });
    }

    const job = await db.job.create({
      data: {
        id: crypto.randomUUID(),
        recruiter_id: user.id,
        title: req.body.title,
        company: req.body.company,
        location: req.body.location,
        salary: req.body.salary,
        is_active: true,
      },
    });

    res.json(job);

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to create job" });
  }
});


// ================= GET ALL JOBS =================
router.get("/", async (req, res) => {
  try {
    const jobs = await db.job.findMany({
      where: { is_active: true },
      orderBy: { createdAt: "desc" },
    });

    res.json(jobs);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch jobs" });
  }
});


// ================= APPLY JOB =================
router.post("/:jobId/apply", authMiddleware, async (req, res) => {
  try {
    const userId = req.auth.sub;

    const job = await db.job.findUnique({
      where: { id: req.params.jobId },
    });

    if (!job) {
      return res.status(404).json({ error: "Job not found" });
    }

    const existing = await db.application.findFirst({
      where: {
        job_id: req.params.jobId,
        user_id: userId,
      },
    });

    if (existing) {
      return res.status(400).json({ error: "Already applied" });
    }

    const app = await db.application.create({
      data: {
        id: crypto.randomUUID(),
        job_id: req.params.jobId,
        user_id: userId,
        status: "applied",
      },
    });

    res.json(app);

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Apply failed" });
  }
});


// ================= GET MY APPLICATIONS =================
router.get("/applications/me", authMiddleware, async (req, res) => {
  try {
    const apps = await db.application.findMany({
      where: { user_id: req.auth.sub },
    });

    const jobIds = apps.map((a) => a.job_id);
    res.json(jobIds);

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch applications" });
  }
});


// ================= VIEW APPLICATIONS (FIXED ROUTE) =================
router.get("/:jobId/applications", authMiddleware, async (req, res) => {
  try {
    const apps = await db.application.findMany({
      where: { job_id: req.params.jobId },
      include: { user: true },
    });

    res.json(apps);

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch applications" });
  }
});

export default router;