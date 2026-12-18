import { Lock, LogIn, Mail } from "lucide-react";
import { useEffect, useState } from "react";
import { AuthLayout } from "@/components/auth/AuthLayout";
import { AuthError, AuthLink, SubmitButton } from "@/components/auth/parts";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/lib/AuthContext";
import { safeReturnTo } from "@/lib/authReturnTo";

// The /login page. ?returnTo= (or the platform's ?from_url=) is where the visitor
// goes after signing in — the login gate and the MCP consent page send people here with it.
export function LoginPage() {
  const returnTo = safeReturnTo();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const { user, isLoadingAuth, signIn } = useAuth();
  const notice = typeof window !== "undefined" && new URLSearchParams(window.location.search).get("reset") === "1" ? "Password updated. Please sign in with your new password." : "";

  // Admins land on the dashboard unless they were sent here from a specific page.
  const destination = (u) => (u?.role === "admin" && returnTo === "/" ? "/admin" : returnTo);

  // Already signed in: skip the form.
  useEffect(() => {
    if (!isLoadingAuth && user) window.location.replace(destination(user));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isLoadingAuth, user]);

  async function submit(e) {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      const signedIn = await signIn(email, password);
      // A hard redirect: the app re-initializes with the new session.
      window.location.href = destination(signedIn);
    } catch (err) {
      setError(err.message || "Incorrect email or password.");
      setPassword("");
      setBusy(false);
    }
  }

  return (
    <AuthLayout icon={LogIn} title="Staff sign in" subtitle="ILEYS Academy school portal">
      {notice && !error && <div role="status" className="mb-4 rounded-lg bg-primary/10 p-3 text-sm text-primary">{notice}</div>}
      <AuthError>{error}</AuthError>
      <form onSubmit={submit} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="login-email">Email</Label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
            <Input id="login-email" type="email" autoComplete="email" autoFocus placeholder="you@example.com" value={email} disabled={busy} onChange={(e) => setEmail(e.target.value)} className="h-12 pl-10" required />
          </div>
        </div>
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label htmlFor="login-password">Password</Label>
            <AuthLink to="/forgot-password" returnTo={returnTo} className="text-xs text-primary hover:underline">
              Forgot password?
            </AuthLink>
          </div>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
            <Input id="login-password" type="password" autoComplete="current-password" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} className="h-12 pl-10" required />
          </div>
        </div>
        <SubmitButton busy={busy} busyLabel="Logging in...">
          Log in
        </SubmitButton>
      </form>
    </AuthLayout>
  );
}
