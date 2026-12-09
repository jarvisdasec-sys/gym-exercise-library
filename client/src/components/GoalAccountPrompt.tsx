import { useOptionalAuth } from "@/contexts/AuthContext";
import { AuthControl } from "@/components/AuthControl";

/** Lazy-loaded so the auth/supabase module graph is not evaluated during static prerendering. */
export default function GoalAccountPrompt() {
  const auth = useOptionalAuth();
  if (!auth || auth.user || !auth.configured) return null;
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-lime/[0.04] px-5 py-4 text-sm text-white/70 sm:px-7">
      <p>Nice, that is your first step. Create a free account to keep this checklist and your training history across devices.</p>
      <AuthControl />
    </div>
  );
}
