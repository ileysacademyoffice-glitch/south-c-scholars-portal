import { Link } from "@tanstack/react-router";
import { useAuth } from "@/lib/AuthContext";

const LINKS = [["/admin", "Enquiries"], ["/admin/content", "Website content"], ["/admin/consents", "Media consents"], ["/admin/launch", "Launch checklist"]];

export default function AdminShell({ children }) {
  const { logout } = useAuth();
  return (
    <div className="min-h-screen bg-muted/40">
      <header className="border-b border-border bg-background">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-2 px-5 py-4">
          <Link to="/" className="font-heading text-lg">ILEYS Admin</Link>
          {LINKS.map(([to, l]) => <Link key={to} to={to} activeOptions={{ exact: true }} className="text-sm text-muted-foreground" activeProps={{ className: "text-foreground font-medium" }}>{l}</Link>)}
          <button onClick={() => logout()} className="ml-auto text-sm text-muted-foreground">Sign out</button>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-5 py-10">{children}</main>
    </div>
  );
}