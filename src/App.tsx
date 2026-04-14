import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";

import { Navbar } from "./components/Navbar"; // ✅ FIXED
import Dashboard from "./pages/Dashboard";
import RecruiterDashboard from "./pages/RecruiterDashboard";
import JobPortal from "./pages/JobPortal";
import Login from "./pages/Login";

export default function App() {
  const { profile, loading } = useAuth();

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center text-white">
        Loading...
      </div>
    );
  }

  return (
    <BrowserRouter>
      {profile && <Navbar />}

      <Routes>
        {/* ❌ NOT LOGGED IN */}
        {!profile && (
  <>
    <Route path="/" element={<Login />} />
    <Route path="*" element={<Navigate to="/" />} />
  </>
)}

        {/* ✅ RECRUITER */}
        {profile?.role === "recruiter" && (
          <>
            <Route path="/" element={<Navigate to="/recruiter" />} />
            <Route path="/recruiter" element={<RecruiterDashboard />} />
          </>
        )}

        {/* ✅ USER */}
        {profile && profile.role !== "recruiter" && (
          <>
            <Route path="/" element={<Navigate to="/dashboard" />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/jobs" element={<JobPortal />} />
          </>
        )}
      </Routes>
    </BrowserRouter>
  );
}