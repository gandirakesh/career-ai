import { createContext, useContext, useEffect, useState } from "react";
import { api, setToken } from "@/lib/api";

const AuthContext = createContext<any>(null);

export const AuthProvider = ({ children }: any) => {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  // 🔥 LOAD USER
  const loadUser = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return setLoading(false);

      setToken(token);

      const res = await api("/auth/me", { auth: true });

      setUser(res.user);
      setProfile(res.profile);
    } catch {
      setUser(null);
      setProfile(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUser();
  }, []);

  // 🔥 SIGNUP
  const signUp = async (email: string, password: string, full_name: string, role: string) => {
    const res = await api("/auth/signup", {
      method: "POST",
      body: { email, password, full_name, role },
    });

    setToken(res.token);
    setUser(res.user);
    setProfile(res.profile);

    redirectUser(res.profile.role);
  };

  // 🔥 LOGIN
  const signIn = async (email: string, password: string) => {
    const res = await api("/auth/login", {
      method: "POST",
      body: { email, password },
    });

    setToken(res.token);
    setUser(res.user);
    setProfile(res.profile);

    redirectUser(res.profile.role);
  };

  // 🔥 GOOGLE LOGIN
  const signInWithGoogle = async (credential: string) => {
    const res = await api("/auth/google", {
      method: "POST",
      body: { credential },
    });

    setToken(res.token);
    setUser(res.user);
    setProfile(res.profile);

    redirectUser(res.profile.role);
  };

  // 🔥 REDIRECT BASED ON ROLE
  const redirectUser = (role: string) => {
    if (role === "recruiter") {
      window.location.href = "/recruiter";
    } else {
      window.location.href = "/dashboard";
    }
  };

  // 🔥 LOGOUT
  const signOut = () => {
    setToken(null);
    localStorage.clear();
    window.location.href = "/";
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        loading,
        signUp,
        signIn,
        signOut,
        signInWithGoogle,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);