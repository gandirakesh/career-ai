import { useState, useEffect } from 'react';
import { motion } from "framer-motion";
import { 
  Plus, Search, Filter, MoreVertical, MapPin, Clock,
  Briefcase, Tag
} from 'lucide-react';

import { api } from '@/lib/api';
import { Card, CardContent } from '@/components/ui/card';
import { Button, buttonVariants } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';

// ---------------- TYPES ----------------
interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  job_type: string;
  created_at: string;
  is_active: boolean;
  skills?: string[];
}

// ---------------- COMPONENT ----------------
export default function JobPortal() {
  const [searchTerm, setSearchTerm] = useState('');
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);

  // ---------------- FETCH ----------------
  useEffect(() => {
    const load = async () => {
      try {
        const data = await api<Job[]>("/jobs");
        setJobs(data || []);
      } catch (e) {
        console.error("Jobs error:", e);
        setJobs([]);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  // ---------------- FILTER ----------------
  const filteredJobs = jobs.filter(job =>
    job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    job.company.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container mx-auto p-4 md:p-8 space-y-8">

      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Job Portal</h1>
          <p className="text-muted-foreground">
            Manage job postings and opportunities
          </p>
        </div>

        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          Post New Job
        </Button>
      </div>

      {/* SEARCH */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search jobs..."
            className="pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <Button variant="outline" className="gap-2">
          <Filter className="h-4 w-4" />
          Filters
        </Button>
      </div>

      {/* LOADING */}
      {loading ? (
        <p className="text-muted-foreground">Loading jobs...</p>
      ) : filteredJobs.length === 0 ? (
        <p className="text-muted-foreground">No jobs found</p>
      ) : (

        /* JOB LIST */
        <div className="grid gap-4">
          {filteredJobs.map((job, i) => (
            <motion.div
              key={job.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <Card className="group hover:border-primary/50 transition border-none shadow-sm bg-secondary/20">
                <CardContent className="p-6">

                  <div className="flex flex-col lg:flex-row justify-between gap-6">

                    {/* LEFT */}
                    <div className="flex gap-4">
                      <div className="h-12 w-12 flex items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <Briefcase className="h-6 w-6" />
                      </div>

                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="text-xl font-bold group-hover:text-primary transition">
                            {job.title}
                          </h3>

                          <Badge variant={job.is_active ? "default" : "secondary"}>
                            {job.is_active ? "Active" : "Closed"}
                          </Badge>
                        </div>

                        <p className="text-muted-foreground font-medium">
                          {job.company}
                        </p>

                        <div className="flex flex-wrap gap-4 mt-2 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <MapPin className="h-4 w-4" /> {job.location}
                          </span>

                          <span className="flex items-center gap-1">
                            <Clock className="h-4 w-4" /> {job.job_type}
                          </span>

                          <span className="flex items-center gap-1">
                            <Tag className="h-4 w-4" />
                            {new Date(job.created_at).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* SKILLS */}
                    <div className="flex flex-wrap gap-2">
                      {job.skills?.map((skill) => (
                        <Badge key={skill} variant="outline">
                          {skill}
                        </Badge>
                      ))}
                    </div>

                    {/* ACTIONS */}
                    <div className="flex items-center gap-3">
                      <Button size="sm" variant="outline">
                        View
                      </Button>

                      <DropdownMenu>
                        <DropdownMenuTrigger className={cn(buttonVariants({ variant: "ghost", size: "icon" }))}>
                          <MoreVertical className="h-4 w-4" />
                        </DropdownMenuTrigger>

                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>Edit Job</DropdownMenuItem>
                          <DropdownMenuItem>Duplicate</DropdownMenuItem>
                          <DropdownMenuItem className="text-destructive">
                            Close Job
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>

                  </div>

                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}