import { createFileRoute, Outlet } from "@tanstack/react-router";
import { AuthGateError, requireSignedIn } from "@/components/auth/AuthGate";
import AdminShell from "@/components/admin/AdminShell";

export const Route = createFileRoute("/_authed")({ ssr: false, head: () => ({ meta: [{ name: "robots", content: "noindex, nofollow" }] }), beforeLoad: requireSignedIn, errorComponent: AuthGateError, component: Authed });

function Authed() {
  const { user } = Route.useRouteContext();
  if (user?.role !== "admin") return <div className="grid min-h-screen place-items-center p-6 text-center"><p>This area is for authorised school administrators only.</p></div>;
  return <AdminShell><Outlet /></AdminShell>;
}