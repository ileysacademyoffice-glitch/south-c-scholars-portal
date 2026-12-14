import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { NAV, SCHOOL } from "@/lib/school";

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <Link to="/" className="flex items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-primary font-heading text-primary-foreground">I</span>
          <span className="leading-tight">
            <span className="block font-heading text-base font-semibold">{SCHOOL.short}</span>
            <span className="block text-[11px] uppercase tracking-[0.18em] text-muted-foreground">Integrated School</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-6 lg:flex">
          {NAV.map((n) => (
            <Link key={n.to} to={n.to} className="text-sm text-muted-foreground transition-colors hover:text-foreground" activeProps={{ className: "text-foreground font-medium" }}>
              {n.label}
            </Link>
          ))}
          <Button asChild size="sm" className="rounded-full px-5"><Link to="/enquire">Enquire</Link></Button>
        </nav>
        <button className="lg:hidden" onClick={() => setOpen(!open)} aria-label="Menu">{open ? <X /> : <Menu />}</button>
      </div>
      {open && (
        <nav className="border-t border-border bg-background px-5 py-4 lg:hidden">
          {NAV.map((n) => (
            <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="block py-2.5 text-base">{n.label}</Link>
          ))}
          <Button asChild className="mt-3 w-full rounded-full"><Link to="/enquire" onClick={() => setOpen(false)}>Enquire About Admission</Link></Button>
        </nav>
      )}
    </header>
  );
}