import { createFileRoute, Link } from "@tanstack/react-router";
import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import PageHero from "@/components/site/PageHero";
import { SCHOOL, waLink } from "@/lib/school";

export const Route = createFileRoute("/_site/contact")({
  head: () => ({ meta: [{ title: "Contact Us | ILEYS Academy, Akiba 2 Estate, South C Nairobi" }, { name: "description", content: "Visit ILEYS Academy at Akiba 2 Estate, South C, near Masjid Noor. Call +254 716 888 115 or email ileysacademy.office@gmail.com." }] }),
  component: Contact,
});

function Contact() {
  return (
    <>
      <PageHero eyebrow="Contact" title="We would be glad to hear from you" />
      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-16 lg:grid-cols-2">
        <div className="space-y-6">
          <p className="flex gap-3"><MapPin className="mt-1 h-5 w-5 text-accent" /><span>{SCHOOL.address}<br /><span className="text-muted-foreground">{SCHOOL.landmark}. Ask for directions to Masjid Noor; the school is nearby in Akiba 2 Estate.</span></span></p>
          {SCHOOL.phones.map((p) => <a key={p.tel} href={`tel:${p.tel}`} className="flex gap-3 hover:underline"><Phone className="h-5 w-5 text-accent" />{p.display} <span className="text-muted-foreground">({p.label})</span></a>)}
          <a href={`mailto:${SCHOOL.email}`} className="flex gap-3 hover:underline"><Mail className="h-5 w-5 text-accent" />{SCHOOL.email}</a>
          <p className="flex gap-3"><Clock className="h-5 w-5 text-accent" /><span>Office: {SCHOOL.officeHours}<br /><span className="text-muted-foreground">School day: {SCHOOL.schoolHours}</span></span></p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Button asChild className="rounded-full"><a href={waLink()} target="_blank" rel="noreferrer"><MessageCircle className="mr-2 h-4 w-4" />WhatsApp Us</a></Button>
            <Button asChild variant="outline" className="rounded-full"><Link to="/enquire">Send an Enquiry</Link></Button>
          </div>
        </div>
        <iframe title="Map to ILEYS Academy" className="h-96 w-full rounded-2xl border border-border" loading="lazy"
          src={`https://www.google.com/maps?q=${encodeURIComponent(SCHOOL.mapQuery)}&output=embed`} />
      </section>
    </>
  );
}