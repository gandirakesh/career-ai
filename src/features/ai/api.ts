import { api } from "@/lib/api";

export const generateProfile = async (skills: string, role: string) => {
  return api<{ text: string }>("/ai/generate-profile", {
    method: "POST",
    body: { skills, role },
    auth: true,
  });
};

export const suggestJobs = async (skills: string) => {
  return api<{ text: string }>("/ai/suggest-jobs", {
    method: "POST",
    body: { skills },
    auth: true,
  });
};

export const generatePost = async (topic: string) => {
  return api<{ text: string }>("/ai/generate-post", {
    method: "POST",
    body: { topic },
    auth: true,
  });
};