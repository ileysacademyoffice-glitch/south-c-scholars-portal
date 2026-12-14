import { Link } from "@tanstack/react-router";
import { MapPin, Phone, Mail, Clock, Music2, Instagram } from "lucide-react";
import { NAV, SCHOOL } from "@/lib/school";

export default function SiteFooter() {
  return (
    <footer className="bg-navy text-navy-foreground">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-3">
        <div>
          <p className="font-heading text-xl">{SCHOOL.name}</p>
          <p className="mt-3 text-sm italic opacity-80">“{SCHOOL.motto}”</p>
        </div>
        <div className="space-y-3 text-sm opacity-90">
          <p className="flex gap-2"><MapPin className="h-4 w-4 shrink-0" />{SCHOOL.address}<br />{SCHOOL.landmark}</p>
          {SCHOOL.phones.map((p) => (
            <a key={p.tel} href={`tel:${p.tel}`} className="flex gap-2 hover:underline"><Phone className="h-4 w-4" />{p.display}</a>
          ))}
          <a href={`mailto:${SCHOOL.email}`} className="flex gap-2 hover:underline"><Mail className="h-4 w-4" />{SCHOOL.email}</a>
          <p className="flex gap-2"><Clock className="h-4 w-4" />Office: {SCHOOL.officeHours}</p>
          <a href="https://vm.tiktok.com/ZMDrffKob/" target="_blank" rel="noreferrer" className="flex gap-2 hover:underline"><Music2 className="h-4 w-4" />Follow us on TikTok</a>
          <a href="https://www.instagram.com/ileysacademy.office" target="_blank" rel="noreferrer" className="flex gap-2 hover:underline"><Instagram className="h-4 w-4" />Follow us on Instagram</a>
        </div>
        <div className="grid grid-cols-2 gap-2 text-sm">
          {NAV.map((n) => <Link key={n.to} to={n.to} className="opacity-80 hover:opacity-100">{n.label}</Link>)}
          <Link to="/fees" className="opacity-80 hover:opacity-100">School Fees</Link>
          <Link to="/privacy" className="opacity-80 hover:opacity-100">Privacy Policy</Link>
        </div>
      </div>
      <div className="border-t border-navy-foreground/15 py-5 text-center text-xs opacity-70">
        © {new Date().getUTCFullYear()} {SCHOOL.name}, South C, Nairobi
      </div>
    </footer>
  );
}