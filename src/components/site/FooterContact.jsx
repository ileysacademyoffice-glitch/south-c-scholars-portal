import { MapPin, Phone, Mail, Clock, Music2, Instagram } from "lucide-react";
import { SCHOOL } from "@/lib/school";

const HEADING = "font-heading text-base font-semibold text-navy";
const ICON = "mt-0.5 h-4 w-4 shrink-0 text-primary";
const SOCIAL = "flex h-10 w-10 items-center justify-center rounded-full border border-border text-navy transition-colors hover:bg-secondary";

export default function FooterContact() {
  return (
    <>
      <div className="md:col-span-3">
        <p className={HEADING}>Visit us</p>
        <p className="mt-4 flex gap-2.5 text-sm text-muted-foreground">
          <MapPin className={ICON} />
          <span>{SCHOOL.address}<br />{SCHOOL.landmark}</span>
        </p>
        <p className="mt-4 flex gap-2.5 text-sm text-muted-foreground">
          <Clock className={ICON} />
          <span>Office: {SCHOOL.officeHours}</span>
        </p>
        <div className="mt-5 flex gap-2.5">
          <a href="https://vm.tiktok.com/ZMDrffKob/" target="_blank" rel="noreferrer" aria-label="ILEYS Academy on TikTok" className={SOCIAL}>
            <Music2 className="h-4 w-4" />
          </a>
          <a href="https://www.instagram.com/ileysacademy.office" target="_blank" rel="noreferrer" aria-label="ILEYS Academy on Instagram" className={SOCIAL}>
            <Instagram className="h-4 w-4" />
          </a>
        </div>
      </div>

      <div className="md:col-span-3">
        <p className={HEADING}>Talk to us</p>
        <ul className="mt-3 space-y-0.5 text-sm text-muted-foreground">
          {SCHOOL.phones.map((p) => (
            <li key={p.tel}>
              <a href={`tel:${p.tel}`} className="flex gap-2.5 py-1.5 transition-colors hover:text-navy">
                <Phone className={ICON} />
                <span>{p.display} <span className="text-muted-foreground/70">({p.label})</span></span>
              </a>
            </li>
          ))}
          <li>
            <a href={`mailto:${SCHOOL.email}`} className="flex gap-2.5 break-all py-1.5 transition-colors hover:text-navy">
              <Mail className={ICON} />
              {SCHOOL.email}
            </a>
          </li>
        </ul>
      </div>
    </>
  );
}