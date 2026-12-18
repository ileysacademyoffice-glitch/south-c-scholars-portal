import { Link } from "@tanstack/react-router";
import { Lock } from "lucide-react";
import BrandStripe from "@/components/site/BrandStripe";
import FooterContact from "@/components/site/FooterContact";
import { ASSETS, NAV, SCHOOL } from "@/lib/school";

const LINK = "block py-1.5 transition-colors hover:text-navy";

export default function SiteFooter() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-6xl px-5 py-16 md:px-8">
        <div className="grid gap-10 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-4">
            <div className="flex items-center gap-3">
              <img src={ASSETS.logo} alt="ILEYS Academy crest" className="h-14 w-14 rounded-full object-cover ring-1 ring-border" />
              <div>
                <p className="font-heading text-lg font-semibold leading-tight text-navy">{SCHOOL.name}</p>
                <p className="mt-0.5 text-sm text-muted-foreground">South C, Nairobi</p>
              </div>
            </div>
            <p className="mt-6 font-display text-2xl italic leading-snug text-primary">“{SCHOOL.motto}”</p>
          </div>

          <div className="md:col-span-2">
            <p className="font-heading text-base font-semibold text-navy">School</p>
            <ul className="mt-3 space-y-0.5 text-sm text-muted-foreground">
              {NAV.map((n) => (
                <li key={n.to}><Link to={n.to} className={LINK}>{n.label}</Link></li>
              ))}
              <li><Link to="/uniform" className={LINK}>School Uniform</Link></li>
              <li><Link to="/enquire" className={LINK}>Enquire</Link></li>
              <li><Link to="/privacy" className={LINK}>Privacy Policy</Link></li>
            </ul>
          </div>

          <FooterContact />
        </div>
      </div>
      <div className="border-t border-border py-5 text-center text-xs text-muted-foreground">
        © {new Date().getUTCFullYear()} {SCHOOL.name}, South C, Nairobi
        <span aria-hidden="true" className="mx-2">·</span>
        <Link to="/login" className="inline-flex items-center gap-1 font-medium text-navy hover:underline">
          <Lock className="h-3 w-3" aria-hidden="true" />
          Admin Login
        </Link>
      </div>
      <BrandStripe />
    </footer>
  );
}