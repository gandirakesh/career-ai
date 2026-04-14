import { motion } from "framer-motion";
import { 
  Mail, Calendar, Edit3, Briefcase, Users, Heart,
  Plus, Image as ImageIcon, Video, Trophy, Send
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

export default function Profile() {
  return (
    <div className="container mx-auto p-4 md:p-8 space-y-8">

      {/* PROFILE HEADER */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <Card className="border-none shadow-sm bg-secondary/20 overflow-hidden">
          <div className="h-32 bg-gradient-to-r from-primary/20 via-primary/10 to-secondary" />

          <CardContent className="relative pt-0 pb-6 px-6">
            <div className="flex flex-col md:flex-row md:items-end gap-6 -mt-12">

              <Avatar className="h-24 w-24 border-4 border-background shadow-xl">
                <AvatarImage src="https://picsum.photos/seed/recruiter/200" />
                <AvatarFallback>GB</AvatarFallback>
              </Avatar>

              <div className="flex-1 space-y-1">
                <div className="flex items-center gap-2">
                  <h2 className="text-2xl font-bold">Gandi Bunny</h2>
                  <Badge className="bg-primary/20 text-primary border-none">
                    Recruiter
                  </Badge>
                </div>

                <p className="text-muted-foreground">
                  Senior Talent Acquisition Specialist at CareerAI
                </p>

                <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground pt-1">
                  <span className="flex items-center gap-1">
                    <Mail className="h-4 w-4" /> harshavardhanbethu@gmail.com
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" /> Joined April 2024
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
              <p className="text-muted-foreground leading-relaxed">
                Passionate about connecting top talent with innovative companies.
                Specialized in building high-performing teams using AI-powered hiring.
              </p>
            </CardContent>
          </Card>

          {/* POST BOX */}
          <Card className="border-none shadow-sm bg-secondary/20">
            <CardHeader>
              <CardTitle>Share an Update</CardTitle>
              <CardDescription>Post updates or hiring news</CardDescription>
            </CardHeader>

            <CardContent className="space-y-4">
              <div className="p-4 rounded-lg bg-background/50 border">

                <textarea
                  placeholder="What's on your mind?"
                  className="w-full bg-transparent resize-none min-h-[100px] text-sm outline-none"
                />

                <div className="flex items-center justify-between pt-4 border-t mt-4">

                  <div className="flex gap-2">
                    <Button variant="ghost" size="sm">
                      <ImageIcon className="h-4 w-4 text-blue-500" />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Video className="h-4 w-4 text-purple-500" />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Trophy className="h-4 w-4 text-orange-500" />
                    </Button>
                  </div>

                  <Button size="sm">
                    <Send className="h-4 w-4" />
                    Post
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* EMPTY STATE */}
          <div className="flex flex-col items-center justify-center p-12 border-dashed border rounded-xl text-muted-foreground">
            <ImageIcon className="h-10 w-10 opacity-20 mb-2" />
            No posts yet
          </div>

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

          {/* TOOLS */}
          <Card className="border-none shadow-sm bg-secondary/20">
            <CardHeader>
              <CardTitle>Recruiter Tools</CardTitle>
            </CardHeader>

            <CardContent className="space-y-3">
              <Tool icon={<Plus />} title="Post Job" desc="Hire talent" />
              <Tool icon={<Users />} title="Applicants" desc="Review candidates" />
            </CardContent>
          </Card>

          {/* SKILLS */}
          <Card className="border-none shadow-sm bg-secondary/20">
            <CardHeader className="flex justify-between items-center">
              <CardTitle>Skills</CardTitle>
              <Plus className="h-4 w-4 cursor-pointer" />
            </CardHeader>

            <CardContent className="flex flex-wrap gap-2">
              {["Recruitment", "Sourcing", "Interviewing"].map(skill => (
                <Badge key={skill}>{skill}</Badge>
              ))}
            </CardContent>
          </Card>

        </div>
      </div>
    </div>
  );
}

// ---------------- SMALL COMPONENTS ----------------

function Stat({ icon, label, value }: any) {
  return (
    <div className="flex justify-between p-3 rounded bg-background/50">
      <div className="flex gap-2 items-center">
        {icon}
        <span className="text-sm">{label}</span>
      </div>
      <span className="font-bold">{value}</span>
    </div>
  );
}

function Tool({ icon, title, desc }: any) {
  return (
    <Button variant="secondary" className="w-full justify-start gap-3 h-12">
      {icon}
      <div className="text-left">
        <p className="text-sm font-semibold">{title}</p>
        <p className="text-xs text-muted-foreground">{desc}</p>
      </div>
    </Button>
  );
}