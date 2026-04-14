import { motion } from "framer-motion";
import {
  Mail, Calendar, Edit3, Briefcase, Users, Heart,
  Plus, Image as ImageIcon, Video, Trophy, Send
} from "lucide-react";

import { useAuth } from "@/contexts/AuthContext";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

export default function Profile() {
  const { user, profile } = useAuth();

  if (!profile) {
    return <div className="p-6 text-white">Loading profile...</div>;
  }

  const initials =
    profile.full_name
      ?.split(" ")
      .map((n: string) => n[0])
      .join("")
      .slice(0, 2)
      .toUpperCase() || "U";

  return (
    <div className="container mx-auto p-4 md:p-8 space-y-8">

      {/* PROFILE HEADER */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <Card className="border-none shadow-sm bg-secondary/20 overflow-hidden">
          <div className="h-32 bg-gradient-to-r from-primary/20 via-primary/10 to-secondary" />

          <CardContent className="relative pt-0 pb-6 px-6">
            <div className="flex flex-col md:flex-row md:items-end gap-6 -mt-12">

              <Avatar className="h-24 w-24 border-4 border-background shadow-xl">
                <AvatarImage
                  src={`https://api.dicebear.com/7.x/initials/svg?seed=${profile.full_name}`}
                />
                <AvatarFallback>{initials}</AvatarFallback>
              </Avatar>

              <div className="flex-1 space-y-1">
                <div className="flex items-center gap-2">
                  <h2 className="text-2xl font-bold">
                    {profile.full_name || "User"}
                  </h2>

                  <Badge className="bg-primary/20 text-primary border-none">
                    {profile.role}
                  </Badge>
                </div>

                <p className="text-muted-foreground">
                  {profile.role === "recruiter"
                    ? "Recruiter at CareerAI"
                    : "Job Seeker"}
                </p>

                <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground pt-1">
                  <span className="flex items-center gap-1">
                    <Mail className="h-4 w-4" />
                    {user?.email}
                  </span>

                  <span className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    Joined recently
                  </span>
                </div>
              </div>

              <Button variant="outline" size="sm" className="gap-2">
                <Edit3 className="h-4 w-4" />
                Edit Profile
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* MAIN GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* LEFT */}
        <div className="lg:col-span-2 space-y-8">

          {/* ABOUT */}
          <Card className="border-none shadow-sm bg-secondary/20">
            <CardHeader>
              <CardTitle>About</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                {profile.role === "recruiter"
                  ? "Hiring top talent and building strong teams."
                  : "Looking for exciting job opportunities."}
              </p>
            </CardContent>
          </Card>

          {/* POST BOX */}
          <Card className="border-none shadow-sm bg-secondary/20">
            <CardHeader>
              <CardTitle>Share an Update</CardTitle>
              <CardDescription>Post updates</CardDescription>
            </CardHeader>

            <CardContent className="space-y-4">
              <textarea
                placeholder="What's on your mind?"
                className="w-full bg-background p-3 rounded-lg border"
              />

              <Button>
                <Send className="h-4 w-4 mr-2" />
                Post
              </Button>
            </CardContent>
          </Card>

        </div>

        {/* RIGHT */}
        <div className="space-y-8">

          {/* STATS */}
          <Card className="border-none shadow-sm bg-secondary/20">
            <CardHeader>
              <CardTitle>Profile Stats</CardTitle>
            </CardHeader>

            <CardContent className="space-y-4">
              <Stat icon={<Briefcase />} label="Posts" value="0" />
              <Stat icon={<Heart />} label="Likes" value="0" />
            </CardContent>
          </Card>

          {/* CONDITIONAL TOOLS */}
          {profile.role === "recruiter" && (
            <Card className="border-none shadow-sm bg-secondary/20">
              <CardHeader>
                <CardTitle>Recruiter Tools</CardTitle>
              </CardHeader>

              <CardContent className="space-y-3">
                <Tool icon={<Plus />} title="Post Job" desc="Hire talent" />
                <Tool icon={<Users />} title="Applicants" desc="View candidates" />
              </CardContent>
            </Card>
          )}

        </div>
      </div>
    </div>
  );
}

// COMPONENTS
function Stat({ icon, label, value }: any) {
  return (
    <div className="flex justify-between p-3 rounded bg-background/50">
      <div className="flex gap-2 items-center">
        {icon}
        <span>{label}</span>
      </div>
      <span>{value}</span>
    </div>
  );
}

function Tool({ icon, title, desc }: any) {
  return (
    <Button className="w-full justify-start gap-3">
      {icon}
      <div>
        <p>{title}</p>
        <p className="text-xs">{desc}</p>
      </div>
    </Button>
  );
}