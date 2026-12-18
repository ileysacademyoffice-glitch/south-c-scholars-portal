import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Lock, Menu, X } from "lucide-react";
import BrandStripe from "@/components/site/BrandStripe";
import MobileNav from "@/components/site/MobileNav";
import { ASSETS, NAV, SCHOOL } from "@/lib/school";

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  const toggleRef = useRef(null);
  // Any change of address (link, Back/Forward, a #hash) closes the menu.
  const href = useRouterState({ select: (s) => s.location.href });
  useEffect(() => { setOpen(false); }, [href]);

  // While open: Escape closes (focus returns to the button), the page behind does not scroll,
  // and growing the window to desktop width closes it.
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => { if (e.key === "Escape") { setOpen(false); toggleRef.current?.focus(); } };
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onSize = () => { if (desktop.matches) setOpen(false); };
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onSize);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onSize);
    };
  }, [open]);

  return (
    <>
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
                className="whitespace-nowrap rounded-full px-2.5 py-2 text-sm font-medium transition-colors xl:px-3.5"
                activeProps={{ className: "bg-background text-navy shadow-sm" }}
                inactiveProps={{ className: "text-foreground/75 hover:bg-background/70 hover:text-navy" }}
              >
                {n.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            {/* Icon only from xl (so the nav never gets squeezed), with the words from 2xl. */}
            <Link to="/login" title="Admin Login" onClick={close} className="hidden h-10 items-center gap-1.5 rounded-full px-2.5 text-sm text-muted-foreground transition-colors hover:text-navy xl:inline-flex">
              <Lock className="h-4 w-4" aria-hidden="true" />
              <span className="sr-only 2xl:not-sr-only">Admin Login</span>
            </Link>
            <Link to="/enquire" onClick={close} className="hidden h-11 items-center gap-2 rounded-full bg-navy px-5 text-sm font-medium text-navy-foreground transition-colors hover:bg-navy/90 md:inline-flex">
              <span className="h-2 w-2 rounded-full bg-primary" />
              Enquire
            </Link>
            <button
              ref={toggleRef}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-border text-navy lg:hidden"
              onClick={() => setOpen(!open)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-nav"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>
    </header>
    {/* Outside the header on purpose: the header's backdrop blur would otherwise trap this fixed panel inside the header's own height. */}
    {open && <MobileNav onClose={close} />}
    </>
  );
}