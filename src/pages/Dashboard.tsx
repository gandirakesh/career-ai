import { useState, useEffect } from "react";
import { Briefcase, FileText, TrendingUp } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { api } from "@/lib/api";

export default function Dashboard() {
  const { profile } = useAuth();

  const [jobs, setJobs] = useState<any[]>([]);
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const j = await api("/jobs");
        const p = [];
        setJobs(j || []);
        setPosts(p || []);
      } catch (e) {
        console.error("Dashboard error:", e);
        setJobs([]);
        setPosts([]);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return (
    <div className="container py-8 space-y-8">

      {/* HEADER */}
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-bold tracking-tight">
          Welcome back, {profile?.full_name || "User"} 👋
        </h1>
        <p className="text-muted-foreground">
          Track your career progress and opportunities
        </p>
      </div>

      {/* LOADING */}
      {loading ? (
        <p className="text-muted-foreground">Loading dashboard...</p>
      ) : (
        <>
          {/* STATS */}
          <div className="grid md:grid-cols-3 gap-6">
            <StatCard title="Jobs Available" value={jobs.length} icon={<Briefcase className="h-5 w-5" />} />
            <StatCard title="Your Posts" value={posts.length} icon={<FileText className="h-5 w-5" />} />
            <StatCard title="Growth" value="+24%" icon={<TrendingUp className="h-5 w-5" />} highlight />
          </div>

          {/* JOBS */}
          <div>
            <h2 className="text-lg font-semibold mb-4">
              Recommended Jobs
            </h2>

            {jobs.length === 0 ? (
              <p className="text-muted-foreground">No jobs available</p>
            ) : (
              <div className="grid md:grid-cols-2 gap-5">
                {jobs.slice(0, 6).map((job) => (
                  <JobCard key={job.id} job={job} />
                ))}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}

// ---------------- STAT CARD ----------------
function StatCard({ title, value, icon, highlight }: any) {
  return (
    <div className="p-6 rounded-xl border bg-card flex items-center justify-between hover:shadow-md transition">
      <div>
        <p className="text-sm text-muted-foreground">{title}</p>
        <h2 className={`text-2xl font-bold mt-1 ${highlight ? "text-green-500" : ""}`}>
          {value}
        </h2>
      </div>

      <div className="p-3 bg-primary/10 rounded-lg text-primary">
        {icon}
      </div>
    </div>
  );
}

// ---------------- JOB CARD ----------------
function JobCard({ job }: any) {
  return (
    <div className="p-5 rounded-xl border bg-card hover:shadow-md transition cursor-pointer">
      <h3 className="font-semibold text-lg">{job.title}</h3>

      <p className="text-sm text-muted-foreground">
        {job.company} • {job.location}
      </p>

      {job.salary && (
        <p className="text-primary text-sm mt-2 font-medium">
          {job.salary}
        </p>
      )}
    </div>
  );
}