import { useState } from "react";
import { LogOut, UserRound } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { isValidEmail } from "@/lib/passwordRecovery";
import { captureSignupEvent } from "@/lib/trafficAnalytics";
import { Link } from "wouter";

export function AuthControl({ compact = false }: { compact?: boolean } = {}) {
  const { user, configured, requestPasswordReset, signIn, signInWithGoogle, signOut, signUp } = useAuth();
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<"signin" | "signup" | "forgot">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (mode === "forgot" && !isValidEmail(email)) {
      setError("Enter a valid email address.");
      return;
    }
    setBusy(true);
    const result = mode === "signin" ? await signIn(email, password) : mode === "signup" ? await signUp(email, password) : await requestPasswordReset(email);
    setBusy(false);
    setError(result);
    if (!result && mode === "signin") setOpen(false);
    if (!result && mode === "forgot") setSuccess("If an account exists for that email, a password reset link is on its way.");
  };

  const changeMode = (nextMode: "signin" | "signup" | "forgot") => {
    if (nextMode === "signup") void captureSignupEvent("signup_started", "email");
    setMode(nextMode);
    setError(null);
    setSuccess(null);
  };

  if (user) {
    return (
      <div className="inline-flex items-center gap-2 border border-white/15 px-2 py-1.5 text-xs text-white/75">
        <Link href="/account" className="inline-flex items-center gap-2 transition-colors hover:text-lime">
          <UserRound className="h-3.5 w-3.5" />
          <span className="max-w-24 truncate">{user.email?.split("@")[0] ?? "Account"}</span>
        </Link>
        <button type="button" aria-label="Sign out" onClick={() => signOut()} className="text-white/45 transition-colors hover:text-lime"><LogOut className="h-3.5 w-3.5" /></button>
      </div>
    );
  }

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={compact ? "inline-flex min-h-11 shrink-0 items-center whitespace-nowrap border border-white/20 px-2 text-xs font-semibold text-white transition-colors hover:border-lime hover:text-lime sm:px-3" : "inline-flex border border-lime/50 px-3 py-2 text-xs font-semibold text-lime transition-colors hover:bg-lime hover:text-black"}>
        {compact ? <>Sign In<span className="hidden sm:inline">&nbsp;/ Sign Up</span></> : "Sign In / Sign Up"}
      </button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="border-lime/35 bg-[#0b0b0b] text-white sm:max-w-sm">
          <DialogHeader className="text-left">
            <DialogTitle className="display text-2xl text-white">{mode === "signin" ? "Welcome back." : mode === "signup" ? "Build your account." : "Reset your password."}</DialogTitle>
            <DialogDescription className="text-white/60">{mode === "forgot" ? "Enter your email and we will send a password reset link." : "Save blueprints, routines, and training history to your profile."}</DialogDescription>
          </DialogHeader>
          {!configured ? (
            <p className="border border-lime/30 bg-lime/[0.06] p-3 text-sm leading-relaxed text-white/75">Authentication is awaiting Supabase configuration.</p>
          ) : (
            <form onSubmit={submit} className="space-y-3">
              <input type="email" required value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Email address" className="h-11 w-full border border-white/20 bg-black px-3 text-sm outline-none focus:border-lime" />
              {mode !== "forgot" && <input type="password" required minLength={6} value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Password" className="h-11 w-full border border-white/20 bg-black px-3 text-sm outline-none focus:border-lime" />}
              {error && <p className="text-xs text-red-300">{error}</p>}
              {success && <p role="status" className="text-xs text-lime">{success}</p>}
              <button disabled={busy} className="h-11 w-full bg-lime text-sm font-bold text-black disabled:opacity-60">{busy ? "Working..." : mode === "signin" ? "Sign In" : mode === "signup" ? "Create Account" : "Send reset link"}</button>
              {mode !== "forgot" && <button type="button" onClick={async () => { if (mode === "signup") void captureSignupEvent("signup_started", "google"); setError(await signInWithGoogle()); }} className="h-10 w-full border border-white/20 text-sm font-semibold hover:border-lime hover:text-lime">Continue with Google</button>}
              {mode === "signin" && <button type="button" onClick={() => changeMode("forgot")} className="w-full text-xs text-white/60 hover:text-lime">Forgot password?</button>}
              <button type="button" onClick={() => changeMode(mode === "signin" ? "signup" : "signin")} className="w-full text-xs text-white/60 hover:text-lime">{mode === "signin" ? "Need an account? Sign up" : "Already registered? Sign in"}</button>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
