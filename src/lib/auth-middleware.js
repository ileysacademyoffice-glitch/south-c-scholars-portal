import { createMiddleware } from "@tanstack/react-start";
import { getRequest, setResponseStatus } from "@tanstack/react-start/server";
import { createServerSupabase, supabase } from "@/lib/supabase";

// Gives every handler a lazy `context.getSupabase()`: a Supabase client that acts as the
// visitor (their Bearer token, if any), so Row Level Security applies to every query.
const withGetSupabase = (next, request = getRequest()) => {
  let client;
  const header = request.headers.get("authorization") ?? "";
  const token = header.toLowerCase().startsWith("bearer ") ? header.slice(7).trim() : null;
  return next({ context: { getSupabase: () => (client ??= createServerSupabase(token)) } });
};

// Applied to every server function by src/start.js: sends the visitor's Supabase
// access token with the call. Anonymous visitors send nothing.
export const authMiddleware = createMiddleware({ type: "function" })
  .client(async ({ next }) => {
    let token = null;
    if (typeof window !== "undefined") {
      const { data } = await supabase.auth.getSession();
      token = data.session?.access_token ?? null;
    }
    return next({ headers: token ? { Authorization: `Bearer ${token}` } : {} });
  })
  .server(({ next }) => withGetSupabase(next));

// Applied to every request by src/start.js, so a server route handler gets the same `context.getSupabase()`.
export const supabaseRequestMiddleware = createMiddleware({ type: "request" }).server(({ next, request }) =>
  withGetSupabase(next, request),
);

// Validates the token with Supabase Auth (not just decoding it). Null when signed out.
const currentUser = async (context) => {
  const { data, error } = await context.getSupabase().auth.getUser();
  if (error || !data?.user) return null;
  return data.user;
};

// Add to a server function that needs a signed-in caller; sets `context.user`.
export const requireUser = createMiddleware({ type: "function" }).server(async ({ next, context }) => {
  const user = await currentUser(context);
  if (!user) {
    setResponseStatus(401);
    throw Object.assign(new Error("Unauthorized"), { status: 401, code: "UNAUTHORIZED" });
  }
  return next({ context: { user } });
});

// The same for a server route (src/routes/api/* only).
export const requireUserRoute = createMiddleware({ type: "request" }).server(async ({ next, context }) => {
  const user = await currentUser(context);
  if (!user) return Response.json({ error: "Unauthorized" }, { status: 401 });
  return next({ context: { user } });
});

// For routes under src/routes/api/public-routes/ whose caller proves itself (signature, secret, token).
export const verifyCaller = (verify) =>
  createMiddleware({ type: "request" }).server(async ({ next, request, context }) => {
    const caller = await verify({ request: request.clone(), context });
    if (!caller) return Response.json({ error: "Unauthorized" }, { status: 401 });
    return next({ context: { caller } });
  });
