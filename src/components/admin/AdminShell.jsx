import { Link } from "@tanstack/react-router";
import { LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/AuthContext";

const LINKS = [["/admin", "Enquiries"], ["/admin/content", "Website content"], ["/admin/consents", "Media consents"], ["/admin/launch", "Launch checklist"]];

export default function AdminShell({ children }) {
  const { logout, user } = useAuth();
  return (
    <div className="min-h-screen bg-muted/40">
      <header className="border-b border-border bg-background">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-2 px-5 py-4">
          <Link to="/" className="font-heading text-lg">ILEYS Admin</Link>
          {LINKS.map(([to, l]) => <Link key={to} to={to} activeOptions={{ exact: true }} className="text-sm text-muted-foreground" activeProps={{ className: "text-foreground font-medium" }}>{l}</Link>)}
          <div className="ml-auto flex items-center gap-3">
            {user?.email && <span className="hidden text-xs text-muted-foreground sm:inline">{user.email}</span>}
            <Button type="button" variant="outline" size="sm" onClick={() => logout()}><LogOut className="mr-2 h-4 w-4" aria-hidden="true" />Sign out</Button>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-5 py-10">{children}</main>
    </div>
  );
}