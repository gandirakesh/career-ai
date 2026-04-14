import jwt from "jsonwebtoken";
import { config } from "../config.js";

export function signToken(payload) {
  return jwt.sign(payload, config.jwtSecret, { expiresIn: "7d" });
}

export function verifyToken(token) {
  return jwt.verify(token, config.jwtSecret);
}

export function authMiddleware(req, res, next) {
  const header = req.headers.authorization || "";
  const [, token] = header.split(" ");
  if (!token) return res.status(401).json({ error: { message: "Missing token" } });
  try {
    const decoded = verifyToken(token);
    req.auth = decoded;
    return next();
  } catch {
    return res.status(401).json({ error: { message: "Invalid token" } });
  }
}

