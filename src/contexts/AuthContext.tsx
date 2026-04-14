import { createContext, useContext, useEffect, useState } from "react";
import { api, setToken } from "@/lib/api";

// ---------------- TYPES ----------------
interface Profile {
  id: string;
  user_id: string;
  full_name: string | null;
  role: "student" | "job_seeker" | "recruiter";
}

interface AppUser {
  id: string;
  email: string;
  role: string;
}

interface AuthContextType {
  token: string | null;
  user: AppUser | null;
  profile: Profile | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<any>;
  signInWithGoogle: (credential: string) => Promise<any>;
  signOut: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// ---------------- PROVIDER ----------------
export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [token, setTokenState] = useState<string | null>(localStorage.getItem("token"));
  const [user, setUser] = useState<AppUser | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);

  // ---------------- LOAD USER ----------------
  const loadUser = async () => {
    const t = localStorage.getItem("token");

    if (!t) {
      setLoading(false);
      return;
    }

    setTokenState(t);

    try {
      const res = await api<{
        user: AppUser;
        profile: Profile | null;
      }>("/auth/me", { auth: true });

      console.log("ME RESPONSE:", res);

      setUser(res.user);
      setProfile(res.profile);

    } catch (err) {
      console.error("LOAD USER ERROR:", err);
      signOut();
    }

    setLoading(false);
  };

  useEffect(() => {
    loadUser();
  }, []);

  // ---------------- LOGIN ----------------
  const signIn = async (email: string, password: string) => {
    try {
      const res = await api<{
        token: string;
        user: AppUser;
        profile: Profile | null;
      }>("/auth/login", {
        method: "POST",
        body: { email, password },
      });

      console.log("LOGIN RESPONSE:", res);

      const { token, user, profile } = res;

      setToken(token);
      setTokenState(token);
      setUser(user);
      setProfile(profile);

      // 🔥 REDIRECT
      if (profile?.role === "recruiter") {
        window.location.href = "/recruiter";
      } else {
        window.location.href = "/jobs";
      }

      return { error: null };

    } catch (e) {
      console.error("LOGIN ERROR:", e);
      return { error: e };
    }
  };

  // ---------------- GOOGLE LOGIN ----------------
  const signInWithGoogle = async (credential: string) => {
    try {
      const res = await api<{
        token: string;
        user: AppUser;
        profile: Profile | null;
      }>("/auth/google", {
        method: "POST",
        body: { credential },
      });

      console.log("GOOGLE RESPONSE:", res);

      const { token, user, profile } = res;

      setToken(token);
      setTokenState(token);
      setUser(user);
      setProfile(profile);

      if (profile?.role === "recruiter") {
        window.location.href = "/recruiter";
      } else {
        window.location.href = "/jobs";
      }

      return { error: null };

    } catch (e) {
      console.error("GOOGLE ERROR:", e);
      return { error: e };
    }
  };

  // ---------------- LOGOUT ----------------
  const signOut = () => {
    setToken(null);
    setTokenState(null);
    setUser(null);
    setProfile(null);
    localStorage.removeItem("token");
  };

  return (
    <AuthContext.Provider
      value={{ token, user, profile, loading, signIn, signInWithGoogle, signOut }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// ---------------- HOOK ----------------
export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
};