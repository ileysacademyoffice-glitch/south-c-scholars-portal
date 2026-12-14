import { Link } from "@tanstack/react-router";
import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import Eyebrow from "@/components/site/Eyebrow";
import { waLink } from "@/lib/school";

export default function CtaBand() {
  return (
    <section className="bg-navy">
      <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr] md:items-end">
          <div>
            <Eyebrow tone="light">Admissions</Eyebrow>
            <h2 className="mt-5 font-heading text-[clamp(1.9rem,4vw,3.25rem)] font-medium leading-[1.08] text-navy-foreground">
              Begin your child's journey with us
            </h2>
            <p className="mt-4 max-w-xl leading-relaxed text-navy-foreground/80">
              Admission is open throughout the year, subject to available vacancies. We would be glad to welcome you.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 md:justify-end">
            <Button asChild size="lg" className="h-12 rounded-full bg-background px-7 text-primary hover:bg-background/90">
              <Link to="/enquire">Enquire about admission</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="h-12 rounded-full border-navy-foreground/40 px-6 text-navy-foreground hover:bg-navy-foreground/10 hover:text-navy-foreground">
              <a href={waLink()} target="_blank" rel="noreferrer">
                <MessageCircle className="h-4 w-4" /> WhatsApp us
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}