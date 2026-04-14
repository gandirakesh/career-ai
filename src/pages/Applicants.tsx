import { useEffect, useState } from 'react';
import { motion } from "framer-motion";
import { 
  Search, Filter, MoreVertical, Mail, FileText,
  Star, CheckCircle2, XCircle, Clock, ArrowUpRight
} from 'lucide-react';

import { api } from '@/lib/api';
import { Card } from '@/components/ui/card';
import { Button, buttonVariants } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { 
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow 
} from '@/components/ui/table';
import { cn } from '@/lib/utils';

// ---------------- TYPES ----------------
interface Applicant {
  id: string;
  status: string;
  created_at: string;
  profiles?: {
    full_name: string;
    email?: string;
  };
  job?: {
    title: string;
    company: string;
  };
}

// ---------------- COMPONENT ----------------
export default function Applicants() {
  const [searchTerm, setSearchTerm] = useState('');
  const [data, setData] = useState<Applicant[]>([]);
  const [loading, setLoading] = useState(true);

  // ---------------- FETCH DATA ----------------
  useEffect(() => {
    const load = async () => {
      try {
        const res = await api<{ data: Applicant[] }>("/jobs/applications", {
          auth: true,
        });

        setData(res.data || []);
      } catch (e) {
        console.error(e);
        setData([]);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  // ---------------- FILTER ----------------
  const filteredApplicants = data.filter(app =>
    app.profiles?.full_name?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // ---------------- STATUS COLOR ----------------
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'hired': return 'bg-green-500/10 text-green-500 border-green-500/20';
      case 'accepted': return 'bg-blue-500/10 text-blue-500 border-blue-500/20';
      case 'rejected': return 'bg-red-500/10 text-red-500 border-red-500/20';
      default: return 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20';
    }
  };

  if (loading) {
    return <p className="p-6">Loading applicants...</p>;
  }

  return (
    <div className="container mx-auto p-4 md:p-8 space-y-8">

      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Candidates</h1>
          <p className="text-muted-foreground">
            Review and manage applications
          </p>
        </div>

        <Button variant="outline" className="gap-2">
          <FileText className="h-4 w-4" />
          Export CSV
        </Button>
      </div>

      {/* SEARCH */}
      <div className="flex gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search candidates..."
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

      {/* TABLE */}
      <Card className="border-none shadow-sm bg-secondary/20 overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Candidate</TableHead>
              <TableHead>Job</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Date</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {filteredApplicants.map((app, i) => (
              <motion.tr
                key={app.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="hover:bg-secondary/30"
              >
                {/* USER */}
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarImage src={`https://i.pravatar.cc/150?u=${app.id}`} />
                      <AvatarFallback>
                        {app.profiles?.full_name?.charAt(0) || "U"}
                      </AvatarFallback>
                    </Avatar>

                    <div>
                      <p className="font-semibold">
                        {app.profiles?.full_name || "Unknown"}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {app.profiles?.email || "No email"}
                      </p>
                    </div>
                  </div>
                </TableCell>

                {/* JOB */}
                <TableCell>
                  <p className="font-medium">{app.job?.title || "Job"}</p>
                  <p className="text-xs text-muted-foreground">
                    {app.job?.company || "Company"}
                  </p>
                </TableCell>

                {/* STATUS */}
                <TableCell>
                  <Badge className={cn(getStatusColor(app.status))}>
                    {app.status}
                  </Badge>
                </TableCell>

                {/* DATE */}
                <TableCell>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Clock className="h-3 w-3" />
                    {new Date(app.created_at).toLocaleDateString()}
                  </div>
                </TableCell>

                {/* ACTIONS */}
                <TableCell className="text-right">
                  <div className="flex justify-end gap-2">
                    <Button size="icon" variant="ghost">
                      <Mail className="h-4 w-4" />
                    </Button>

                    <DropdownMenu>
                      <DropdownMenuTrigger className={cn(buttonVariants({ variant: "ghost", size: "icon" }))}>
                        <MoreVertical className="h-4 w-4" />
                      </DropdownMenuTrigger>

                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>
                          <CheckCircle2 className="h-4 w-4 text-green-500 mr-2" />
                          Accept
                        </DropdownMenuItem>

                        <DropdownMenuItem>
                          <Star className="h-4 w-4 text-yellow-500 mr-2" />
                          Shortlist
                        </DropdownMenuItem>

                        <DropdownMenuItem className="text-destructive">
                          <XCircle className="h-4 w-4 mr-2" />
                          Reject
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </TableCell>
              </motion.tr>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}