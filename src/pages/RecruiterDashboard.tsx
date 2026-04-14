import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { useAuth } from "@/contexts/AuthContext";
import { Briefcase, Users, UserCheck } from "lucide-react";

export default function RecruiterDashboard() {
  const { user, profile } = useAuth();

  const [jobs, setJobs] = useState<any[]>([]);
  const [applications, setApplications] = useState<any[]>([]);

  useEffect(() => {
    fetchData();
  }, [user]);

  const fetchData = async () => {
    if (!user) return;

    try {
      const j = await api(`/jobs?recruiter_id=${user.id}`, { auth: true });
      const jobsData = j.data || [];
      setJobs(jobsData);

      let allApps: any[] = [];

      for (const job of jobsData) {
        const apps = await api(`/jobs/${job.id}/applications`, { auth: true });
        allApps = [...allApps, ...(apps.data || [])];
      }

      setApplications(allApps);
    } catch {
      setJobs([]);
      setApplications([]);
    }
  };

  const hiredCount = applications.filter(a => a.status === "hired").length;

  return (
    <div className="container py-10 space-y-10">

      {/* HEADER */}
      <div>
        <h1 className="text-3xl font-bold">
          Welcome, {profile?.full_name?.split(" ")[0] || "Recruiter"} 👋
        </h1>
        <p className="text-muted-foreground mt-1">
          Manage your hiring pipeline and track applicants
        </p>
      </div>

      {/* STATS */}
      <div className="grid md:grid-cols-3 gap-6">
        <Stat 
          title="Jobs Posted" 
          value={jobs.length} 
          icon={<Briefcase />}
        />
        <Stat 
          title="Applicants" 
          value={applications.length} 
          icon={<Users />}
        />
        <Stat 
          title="Hired" 
          value={hiredCount} 
          icon={<UserCheck />}
          highlight
        />
      </div>

      {/* JOB LIST */}
      <div>
        <h2 className="text-lg font-semibold mb-4">Your Jobs</h2>

        <div className="grid md:grid-cols-2 gap-5">
          {jobs.map((job) => {
            const applicantCount = applications.filter(
              a => a.job_id === job.id
            ).length;

            return (
              <div
                key={job.id}
                className="p-5 rounded-xl border bg-card hover:shadow-glow transition"
              >
                <div className="flex justify-between items-start">
                  
                  {/* LEFT */}
                  <div>
                    <h3 className="font-semibold text-lg">{job.title}</h3>
                    <p className="text-sm text-muted-foreground">
                      {job.company} • {job.location}
                    </p>

                    {job.salary && (
                      <p className="text-primary text-sm mt-2">
                        {job.salary}
                      </p>
                    )}
                  </div>

                  {/* RIGHT */}
                  <div className="text-right">
                    <p className="text-lg font-bold text-primary">
                      {applicantCount}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Applicants
                    </p>
                  </div>

                </div>
              </div>
            );
          })}
        </div>

        {jobs.length === 0 && (
          <p className="text-muted-foreground mt-4">
            No jobs posted yet.
          </p>
        )}
      </div>
    </div>
  );
}

/* ---------------- COMPONENT ---------------- */

function Stat({ title, value, icon, highlight }: any) {
  return (
    <div className="p-6 rounded-xl border bg-card flex items-center justify-between hover:shadow-card transition">
      
      <div>
        <p className="text-sm text-muted-foreground">{title}</p>
        <h2 className={`text-2xl font-bold mt-1 ${highlight ? "text-green-500" : ""}`}>
          {value}
        </h2>
      </div>

      <div className="p-3 rounded-lg bg-primary/10 text-primary">
        {icon}
      </div>

    </div>
  );
}