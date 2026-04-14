import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { GoogleLogin } from "@react-oauth/google";
import { toast } from "sonner";

export default function Login() {
  const { signIn, signUp, signInWithGoogle } = useAuth();

  const [isSignup, setIsSignup] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [role, setRole] = useState("job_seeker");

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    try {
      if (isSignup) {
        await signUp(email, password, name, role);
      } else {
        await signIn(email, password);
      }
    } catch (e: any) {
      toast.error(e.message);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-black text-white">
      <div className="w-full max-w-md p-6 bg-gray-900 rounded-xl">

        <h1 className="text-xl font-bold mb-4">
          {isSignup ? "Sign Up" : "Login"}
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">

          {isSignup && (
            <>
              <input
                placeholder="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full p-2 rounded bg-gray-800"
              />

              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full p-2 rounded bg-gray-800"
              >
                <option value="job_seeker">Job Seeker</option>
                <option value="recruiter">Recruiter</option>
              </select>
            </>
          )}

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-2 rounded bg-gray-800"
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-2 rounded bg-gray-800"
          />

          <button className="w-full bg-blue-500 py-2 rounded">
            {isSignup ? "Sign Up" : "Login"}
          </button>
        </form>

        {/* GOOGLE */}
        {!isSignup && (
          <div className="mt-4">
            <GoogleLogin
              onSuccess={async (cred) => {
                if (!cred.credential) return;
                await signInWithGoogle(cred.credential);
              }}
              onError={() => toast.error("Google failed")}
            />
          </div>
        )}

        <p className="mt-4 text-sm">
          {isSignup ? "Already have an account?" : "No account?"}
          <button
            onClick={() => setIsSignup(!isSignup)}
            className="ml-2 text-blue-400"
          >
            {isSignup ? "Login" : "Sign Up"}
          </button>
        </p>
      </div>
    </div>
  );
}