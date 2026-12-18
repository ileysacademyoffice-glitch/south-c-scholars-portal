import { queryOptions, useQuery, useQueryClient } from "@tanstack/react-query";
import { createContext, useContext, useEffect, useMemo } from "react";
import { supabase } from "@/lib/supabase";

// Admin rights live in the user's `app_metadata.role` (only settable from the Supabase
// dashboard / SQL, never by the user). The same claim drives the RLS policies.
const withRole = (user) => (user ? { ...user, role: user.app_metadata?.role ?? "user" } : null);

/**
 * The visitor, resolved once per page load and cached in the router's QueryClient.
 * Resolves to `{ user, error }`; an anonymous visitor is `{ user: null, error: null }`.
 * A real outage rejects, so it is never cached as "signed out".
 */
export const authQuery = queryOptions({
  queryKey: ["auth", "me"],
  queryFn: async () => {
    const { data: sessionData } = await supabase.auth.getSession();
    if (!sessionData.session) return { user: null, error: null };
    const { data, error } = await supabase.auth.getUser();
    if (error) {
      if (error.status === 401 || error.status === 403) return { user: null, error: null };
      throw error;
    }
    return { user: withRole(data.user), error: null };
  },
  staleTime: Infinity,
  retry: false,
});

// Turns Supabase's auth errors into messages a parent or teacher can act on.
export function friendlyAuthError(err) {
  const msg = String(err?.message ?? "").toLowerCase();
  if (err?.code === "invalid_credentials" || msg.includes("invalid login credentials")) return "Incorrect email or password. Please check and try again.";
  if (err?.code === "email_not_confirmed" || msg.includes("email not confirmed")) return "Your email address has not been confirmed yet. Check your inbox for the confirmation link.";
  if (err?.status === 429 || msg.includes("rate limit") || msg.includes("too many")) return "Too many attempts. Please wait a few minutes and try again.";
  if (msg.includes("fetch") || msg.includes("network")) return "We couldn't reach the server. Check your internet connection and try again.";
  if (msg.includes("banned") || msg.includes("disabled")) return "This account has been disabled. Please contact the school office.";
  return err?.message || "Something went wrong. Please try again.";
}

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const queryClient = useQueryClient();
  const { data, error, isPending } = useQuery(authQuery);

  useEffect(() => {
    const { data: sub } = supabase.auth.onAuthStateChange((event) => {
      if (event === "SIGNED_IN" || event === "SIGNED_OUT" || event === "USER_UPDATED") {
        queryClient.invalidateQueries({ queryKey: authQuery.queryKey });
      }
    });
    return () => sub.subscription.unsubscribe();
  }, [queryClient]);

  const value = useMemo(
    () => ({
      user: data?.user ?? null,
      isAuthenticated: !!data?.user,
      isLoadingAuth: isPending,
      authError: data?.error ?? (error ? { type: "unknown", message: error.message ?? "Failed to load session" } : null),
      // Email/password sign-in. Resolves to the signed-in user (with .role); throws a friendly Error.
      signIn: async (email, password) => {
        const { data: result, error: signInError } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
        if (signInError) throw new Error(friendlyAuthError(signInError));
        const signedIn = withRole(result.user);
        queryClient.setQueryData(authQuery.queryKey, { user: signedIn, error: null });
        return signedIn;
      },
      refresh: () => queryClient.fetchQuery({ ...authQuery, staleTime: 0 }),
      logout: async () => {
        await supabase.auth.signOut();
        queryClient.setQueryData(authQuery.queryKey, { user: null, error: null });
        window.location.href = "/login";
      },
      navigateToLogin: () => {
        window.location.href = `/login?returnTo=${encodeURIComponent(window.location.pathname + window.location.search)}`;
      },
    }),
    [data, error, isPending, queryClient],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within <AuthProvider>");
  return ctx;
}
