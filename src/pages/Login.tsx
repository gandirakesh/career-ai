import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Sparkles, Mail, Lock, User, ArrowRight, Briefcase, Users } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";
import { GoogleLogin } from "@react-oauth/google";

const roles = [
  { value: "job_seeker", label: "Job Seeker", icon: Briefcase },
  { value: "recruiter", label: "Recruiter", icon: Users },
];

export default function Login() {
  const [isSignup, setIsSignup] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [role, setRole] = useState("job_seeker");
  const [isLoading, setIsLoading] = useState(false);

  const { signIn, signInWithGoogle } = useAuth(); // ❗ removed signUp (safe)
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      if (isSignup) {
        // ⚠️ TEMP SIGNUP (until backend supports it)
        toast.error("Signup not implemented yet");
      } else {
        const { error } = await signIn(email, password);
        if (error) toast.error(error.message);
        else navigate("/dashboard");
      }
    } catch (e: any) {
      toast.error(e.message || "Something went wrong");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center gradient-hero p-4">

      {/* BACKGROUND EFFECT */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute left-1/3 top-1/3 h-80 w-80 rounded-full bg-primary/20 blur-[100px]" />
      </div>

      <div className="relative w-full max-w-md">

        {/* HEADER */}
        <div className="mb-8 text-center">
          <Link to="/" className="inline-flex items-center gap-2 font-display text-2xl font-bold">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl gradient-primary">
              <Sparkles className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-gradient">CareerAI</span>
          </Link>

          <p className="mt-3 text-muted-foreground">
            {isSignup ? "Create your account" : "Welcome back!"}
          </p>
        </div>

        {/* CARD */}
        <div className="rounded-2xl border border-border bg-card p-8 shadow-card">

          <form onSubmit={handleSubmit} className="space-y-4">

            {/* SIGNUP EXTRA */}
            {isSignup && (
              <>
                <InputField icon={<User />} value={name} setValue={setName} placeholder="Full Name" />

                <div>
                  <p className="mb-2 text-sm text-muted-foreground">Select Role</p>
                  <div className="grid grid-cols-2 gap-2">
                    {roles.map((r) => {
                      const Icon = r.icon;
                      return (
                        <button
                          key={r.value}
                          type="button"
                          onClick={() => setRole(r.value)}
                          className={`p-3 rounded-lg border transition ${
                            role === r.value
                              ? "border-primary bg-primary/10 text-primary"
                              : "border-border text-muted-foreground"
                          }`}
                        >
                          <Icon className="mx-auto mb-1 h-5 w-5" />
                          <span className="text-xs">{r.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </>
            )}

            {/* EMAIL */}
            <InputField icon={<Mail />} value={email} setValue={setEmail} placeholder="Email" type="email" />

            {/* PASSWORD */}
            <InputField icon={<Lock />} value={password} setValue={setPassword} placeholder="Password" type="password" />

            {/* BUTTON */}
            <button
              type="submit"
              disabled={isLoading}
              className="gradient-primary w-full py-2.5 rounded-lg font-semibold text-primary-foreground flex justify-center items-center gap-2"
            >
              {isLoading ? "Please wait..." : isSignup ? "Create Account" : "Sign In"}
              {!isLoading && <ArrowRight className="h-4 w-4" />}
            </button>
          </form>

          {/* GOOGLE */}
          {!isSignup && (
            <>
              <div className="my-4 flex items-center gap-3">
                <div className="h-px flex-1 bg-border" />
                <span className="text-xs text-muted-foreground">or</span>
                <div className="h-px flex-1 bg-border" />
              </div>

              <div className="flex justify-center">
                <GoogleLogin
                  onSuccess={async (cred) => {
                    if (!cred.credential) return toast.error("Google failed");

                    const { error } = await signInWithGoogle(cred.credential);
                    if (error) toast.error(error.message);
                    else navigate("/dashboard");
                  }}
                  onError={() => toast.error("Google login failed")}
                />
              </div>
            </>
          )}

          {/* TOGGLE */}
          <div className="mt-6 text-center text-sm text-muted-foreground">
            {isSignup ? "Already have an account?" : "Don't have an account?"}
            <button
              onClick={() => setIsSignup(!isSignup)}
              className="ml-1 text-primary font-medium"
            >
              {isSignup ? "Sign in" : "Sign up"}
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}

// ---------------- INPUT COMPONENT ----------------
function InputField({ icon, value, setValue, placeholder, type = "text" }: any) {
  return (
    <div className="relative">
      <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
        {icon}
      </div>
      <input
        type={type}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-lg border border-border bg-secondary py-2.5 pl-10 pr-4 text-sm"
        required
      />
    </div>
  );
}