import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X, MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ASSETS, NAV, SCHOOL, waLink } from "@/lib/school";

export default function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
      <div className="mx-auto flex h-[84px] max-w-6xl items-center justify-between gap-6 px-5 md:px-8">
        <Link to="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <img src={ASSETS.logo} alt="ILEYS Academy crest" className="h-[52px] w-[52px] rounded-full object-cover ring-1 ring-border" />
          <span className="leading-tight">
            <span className="block font-heading text-[1.25rem] font-semibold">{SCHOOL.short}</span>
            <span className="mt-1 block text-[10.5px] uppercase tracking-[0.16em] text-accent">Excellence through Islam and Discipline</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {NAV.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="relative py-2 text-[0.9375rem] text-muted-foreground transition-colors hover:text-foreground"
              activeProps={{ className: "text-primary font-medium after:absolute after:-bottom-0.5 after:left-0 after:h-0.5 after:w-full after:bg-accent" }}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button asChild size="lg" className="hidden h-11 rounded-full px-6 md:inline-flex">
            <Link to="/enquire">Enquire</Link>
          </Button>
          <button
            className="flex h-11 w-11 items-center justify-center rounded-full border border-border text-foreground lg:hidden"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="fixed inset-x-0 bottom-0 top-[84px] z-50 overflow-y-auto bg-background px-5 pb-10 pt-6 lg:hidden">
          <nav>
            {NAV.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                className="block border-b border-border py-4 font-heading text-2xl"
                activeProps={{ className: "text-primary" }}
              >
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="mt-8 space-y-3">
            <Button asChild size="lg" className="w-full rounded-full">
              <Link to="/enquire" onClick={() => setOpen(false)}>Enquire about admission</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="w-full rounded-full border-primary/30 text-primary">
              <a href={waLink()} target="_blank" rel="noreferrer">
                <MessageCircle className="h-4 w-4" /> WhatsApp us
              </a>
            </Button>
            <a href={`tel:${SCHOOL.phones[0].tel}`} className="flex items-center justify-center gap-2 pt-2 text-sm text-muted-foreground">
              <Phone className="h-4 w-4" /> {SCHOOL.phones[0].display}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}