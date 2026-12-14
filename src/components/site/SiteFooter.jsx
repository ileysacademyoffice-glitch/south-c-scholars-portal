import { Link } from "@tanstack/react-router";
import { MapPin, Phone, Mail, Clock, Music2, Instagram } from "lucide-react";
import { ASSETS, NAV, SCHOOL } from "@/lib/school";

const HEADING = "text-[11px] font-semibold uppercase tracking-[0.18em] text-accent";

export default function SiteFooter() {
  return (
    <footer className="bg-navy text-navy-foreground">
      <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-20">
        <div className="grid gap-10 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-4">
            <div className="flex items-center gap-3">
              <img src={ASSETS.logo} alt="ILEYS Academy crest" className="h-14 w-14 rounded-full object-cover ring-1 ring-navy-foreground/20" />
              <div>
                <p className="font-heading text-xl leading-tight">{SCHOOL.name}</p>
                <p className="mt-1 text-[10.5px] uppercase tracking-[0.16em] text-accent">South C, Nairobi</p>
              </div>
            </div>
            <p className="mt-6 font-heading text-2xl leading-snug text-navy-foreground/90">“{SCHOOL.motto}”</p>
          </div>

          <div className="md:col-span-2">
            <p className={HEADING}>School</p>
            <ul className="mt-4 space-y-2.5 text-sm text-navy-foreground/80">
              {NAV.map((n) => (
                <li key={n.to}><Link to={n.to} className="transition-opacity hover:opacity-100 hover:text-navy-foreground">{n.label}</Link></li>
              ))}
              <li><Link to="/fees" className="hover:text-navy-foreground">School Fees</Link></li>
              <li><Link to="/privacy" className="hover:text-navy-foreground">Privacy Policy</Link></li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className={HEADING}>Visit us</p>
            <p className="mt-4 flex gap-2.5 text-sm text-navy-foreground/80">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              <span>{SCHOOL.address}<br />{SCHOOL.landmark}</span>
            </p>
            <p className="mt-4 flex gap-2.5 text-sm text-navy-foreground/80">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              <span>Office: {SCHOOL.officeHours}</span>
            </p>
            <div className="mt-5 flex gap-2.5">
              <a href="https://vm.tiktok.com/ZMDrffKob/" target="_blank" rel="noreferrer" aria-label="ILEYS Academy on TikTok" className="flex h-9 w-9 items-center justify-center rounded-full border border-navy-foreground/25 transition-colors hover:border-navy-foreground/60">
                <Music2 className="h-4 w-4" />
              </a>
              <a href="https://www.instagram.com/ileysacademy.office" target="_blank" rel="noreferrer" aria-label="ILEYS Academy on Instagram" className="flex h-9 w-9 items-center justify-center rounded-full border border-navy-foreground/25 transition-colors hover:border-navy-foreground/60">
                <Instagram className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="md:col-span-3">
            <p className={HEADING}>Talk to us</p>
            <ul className="mt-4 space-y-2.5 text-sm text-navy-foreground/80">
              {SCHOOL.phones.map((p) => (
                <li key={p.tel}>
                  <a href={`tel:${p.tel}`} className="flex gap-2.5 hover:text-navy-foreground">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                    <span>{p.display} <span className="text-navy-foreground/55">({p.label})</span></span>
                  </a>
                </li>
              ))}
              <li>
                <a href={`mailto:${SCHOOL.email}`} className="flex gap-2.5 break-all hover:text-navy-foreground">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  {SCHOOL.email}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t border-navy-foreground/15 py-5 text-center text-xs text-navy-foreground/60">
        © {new Date().getUTCFullYear()} {SCHOOL.name}, South C, Nairobi
      </div>
    </footer>
  );
}