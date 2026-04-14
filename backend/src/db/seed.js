import { randomUUID } from "node:crypto";
import bcrypt from "bcryptjs";
import { getDb } from "./sql.js";

const db = getDb();

function createUser({ email, password, fullName, role }) {
  const existing = db.prepare("SELECT id FROM users WHERE email = ?").get(email);
  if (existing) return { id: existing.id };

  const id = randomUUID();
  const passwordHash = bcrypt.hashSync(password, 10);
  db.prepare("INSERT INTO users (id, email, password_hash, email_verified_at) VALUES (?, ?, ?, datetime('now'))").run(
    id,
    email,
    passwordHash
  );

  const profileId = randomUUID();
  db.prepare(
    `INSERT INTO profiles (id, user_id, full_name, role, skills_json, headline)
     VALUES (?, ?, ?, ?, ?, ?)`
  ).run(
    profileId,
    id,
    fullName,
    role,
    JSON.stringify(["React", "TypeScript", "Node.js"]),
    role === "recruiter" ? "Hiring great engineers" : "Open to opportunities"
  );

  return { id, profileId };
}

const recruiter = createUser({
  email: "recruiter@example.com",
  password: "Password123!",
  fullName: "Recruiter Demo",
  role: "recruiter",
});
const seeker = createUser({
  email: "user@example.com",
  password: "Password123!",
  fullName: "User Demo",
  role: "job_seeker",
});

const jobId = randomUUID();
db.prepare(
  `INSERT INTO jobs (id, recruiter_id, title, company, location, job_type, salary, description, requirements, skills_json)
   VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
).run(
  jobId,
  recruiter.id,
  "Frontend Developer",
  "DemoCorp",
  "Remote",
  "Full-time",
  "$100k-$140k",
  "Build delightful UIs with React and TypeScript.",
  "2+ years experience building web apps.",
  JSON.stringify(["React", "TypeScript", "Tailwind CSS"])
);

const postId = randomUUID();
db.prepare(
  `INSERT INTO posts (id, user_id, content, post_type)
   VALUES (?, ?, ?, ?)`
).run(postId, seeker.id, "Hello! This is my first post.", "text");

console.log("Seed OK");
console.log("Demo accounts:");
console.log("- recruiter@example.com / Password123!");
console.log("- user@example.com / Password123!");

