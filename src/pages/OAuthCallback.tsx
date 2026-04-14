import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const OAuthCallback = () => {
  const navigate = useNavigate();
  useEffect(() => {
    navigate("/login", { replace: true });
  }, [navigate]);

  return (
    <div className="flex min-h-screen items-center justify-center gradient-hero p-4">
      <div className="rounded-2xl border border-border bg-card p-8 shadow-card max-w-md w-full text-center">
        <h1 className="font-display text-xl font-bold">Signing you in…</h1>
        <p className="mt-3 text-sm text-muted-foreground">You can close this tab if it doesn’t redirect.</p>
      </div>
    </div>
  );
};

export default OAuthCallback;

