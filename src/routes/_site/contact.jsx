import { createFileRoute, Link } from "@tanstack/react-router";
import { MapPin, Phone, Mail, Clock, MessageCircle, Navigation } from "lucide-react";
import { Button } from "@/components/ui/button";
import PageHero from "@/components/site/PageHero";
import { ASSETS, SCHOOL, directionsUrl, waLink } from "@/lib/school";

export const Route = createFileRoute("/_site/contact")({
  head: () => ({ meta: [{ title: "Contact Us | ILEYS Academy, Akiba 2 Estate, South C Nairobi" }, { name: "description", content: "Visit ILEYS Academy at Akiba 2 Estate, South C, near Masjid Noor. Call +254 110 666 412 or email ileysacademy.office@gmail.com." }] }),
  component: Contact,
});

const LABEL = "text-sm font-semibold text-primary";
const ROW = "border-b border-border py-5 last:border-0";

function Contact() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="We would be glad to hear from you"
        intro="Call, message or visit us during office hours. Our office will help with admissions, fees and anything else you need."
        image={ASSETS.campus}
        imageAlt="ILEYS Academy campus in Akiba 2 Estate, South C"
      />

      <section className="mx-auto grid max-w-6xl gap-12 px-5 py-20 md:grid-cols-12 md:gap-8 md:px-8 md:py-24">
        <div className="md:col-span-5">
          <div className={ROW}>
            <p className={LABEL}>Visit us</p>
            <p className="mt-2 flex gap-2.5 text-[0.9375rem] leading-relaxed">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <span>{SCHOOL.address}<br /><span className="text-muted-foreground">{SCHOOL.landmark}.</span></span>
            </p>
            <a href={directionsUrl()} target="_blank" rel="noreferrer" className="mt-2 inline-flex items-center gap-2 py-2 text-sm font-medium text-primary underline-offset-4 hover:underline">
              <Navigation className="h-4 w-4" aria-hidden="true" /> Get directions in Google Maps
            </a>
          </div>

          <div className={ROW}>
            <p className={LABEL}>Call us</p>
            <ul className="mt-2 space-y-1.5">
              {SCHOOL.phones.map((p) => (
                <li key={p.tel}>
                  <a href={`tel:${p.tel}`} className="flex gap-2.5 py-1.5 text-[0.9375rem] font-medium hover:text-primary">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    {p.display} <span className="font-normal text-muted-foreground">({p.label})</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className={ROW}>
            <p className={LABEL}>Email us</p>
            <a href={`mailto:${SCHOOL.email}`} className="mt-1 flex gap-2.5 break-all py-1.5 text-[0.9375rem] font-medium hover:text-primary">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              {SCHOOL.email}
            </a>
          </div>

          <div className={ROW}>
            <p className={LABEL}>Hours</p>
            <p className="mt-2 flex gap-2.5 text-[0.9375rem]">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <span>Office: {SCHOOL.officeHours}<br /><span className="text-muted-foreground">School day: {SCHOOL.schoolHours}</span></span>
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg" className="h-12 rounded-full px-7">
              <Link to="/enquire">Send an enquiry</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="h-12 rounded-full px-6 text-navy hover:bg-secondary hover:text-navy">
              <a href={waLink()} target="_blank" rel="noreferrer">
                <MessageCircle className="h-4 w-4" /> WhatsApp us
              </a>
            </Button>
          </div>
        </div>

        <div className="md:col-span-7">
          <iframe
            title="Map to ILEYS Academy"
            className="aspect-[4/3] w-full rounded-3xl border border-border"
            loading="lazy"
            src={SCHOOL.mapEmbedUrl || `https://www.google.com/maps?q=${encodeURIComponent(SCHOOL.mapQuery)}&output=embed`}
          />
        </div>
      </section>
    </>
  );
}