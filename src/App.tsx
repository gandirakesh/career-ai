import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar } from "./components/Navbar";
import Dashboard from './pages/Dashboard';
import JobPortal from "./pages/JobPortal";
import Applicants from './pages/Applicants';
import Profile from './pages/Profile';
import RecruiterDashboard from "./pages/RecruiterDashboard";

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-background text-foreground selection:bg-primary/30">
        <Navbar />
        <main className="pb-20">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/jobs" element={<JobPortal />} />
            <Route path="/applicants" element={<Applicants />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/recruiter" element={<RecruiterDashboard />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}
