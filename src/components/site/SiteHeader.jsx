import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Lock, Menu, X } from "lucide-react";
import BrandStripe from "@/components/site/BrandStripe";
import MobileNav from "@/components/site/MobileNav";
import { ASSETS, NAV, SCHOOL } from "@/lib/school";

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-40 bg-background/95 backdrop-blur">
      <BrandStripe />
      <div className="border-b border-border">
        <div className="mx-auto flex h-[78px] max-w-6xl items-center justify-between gap-6 px-5 md:px-8">
          <Link to="/" className="flex items-center gap-3" onClick={close}>
            <img src={ASSETS.logo} alt="ILEYS Academy crest" className="h-12 w-12 rounded-full object-cover ring-1 ring-border" />
            <span className="leading-tight">
              <span className="block font-heading text-xl font-semibold text-navy">{SCHOOL.short}</span>
              <span className="block text-xs text-muted-foreground">Integrated School · South C</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-0.5 rounded-full border border-border bg-secondary p-1 lg:flex xl:gap-1">
            {NAV.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                className="rounded-full px-2.5 py-2 text-sm font-medium transition-colors xl:px-3.5"
                activeProps={{ className: "bg-background text-navy shadow-sm" }}
                inactiveProps={{ className: "text-foreground/75 hover:bg-background/70 hover:text-navy" }}
              >
                {n.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link to="/login" className="hidden h-11 items-center gap-2 rounded-full border border-navy/30 px-4 text-sm font-medium text-navy transition-colors hover:bg-secondary md:inline-flex">
              <Lock className="h-4 w-4" aria-hidden="true" />
              Admin Login
            </Link>
            <Link to="/enquire" className="hidden h-11 items-center gap-2 rounded-full bg-navy px-5 text-sm font-medium text-navy-foreground transition-colors hover:bg-navy/90 md:inline-flex">
              <span className="h-2 w-2 rounded-full bg-primary" />
              Enquire
            </Link>
            <button
              className="flex h-11 w-11 items-center justify-center rounded-full border border-border text-navy lg:hidden"
              onClick={() => setOpen(!open)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>
      {open && <MobileNav onClose={close} />}
    </header>
  );
}