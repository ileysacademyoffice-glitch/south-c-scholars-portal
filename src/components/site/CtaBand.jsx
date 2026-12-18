import { Link } from "@tanstack/react-router";
import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import Photo from "@/components/site/Photo";
import { ASSETS, waLink } from "@/lib/school";

export default function CtaBand() {
  return (
    <section className="bg-secondary py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="grid overflow-hidden rounded-[2rem] bg-navy md:grid-cols-2">
          <div className="p-8 text-navy-foreground md:p-14">
            <div className="flex gap-1.5">
              <span className="h-1.5 w-8 rounded-full bg-primary" />
              <span className="h-1.5 w-8 rounded-full bg-accent" />
            </div>
            <h2 className="mt-6 font-heading text-[clamp(2rem,4vw,3rem)] font-semibold leading-[1.08]">
              Your child's first day starts with a <span className="font-display font-normal italic text-accent">conversation.</span>
            </h2>
            <p className="mt-4 max-w-md leading-relaxed text-navy-foreground/75">
              Admission is open throughout the year, subject to available vacancies. We would be glad to welcome you.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg" className="h-12 rounded-full px-7">
                <Link to="/enquire">Enquire about admission</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="h-12 rounded-full border-navy-foreground/30 bg-transparent px-6 text-navy-foreground hover:bg-navy-foreground/10 hover:text-navy-foreground">
                <Link to="/enquire" search={{ type: "visit" }}>Book a school visit</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="h-12 rounded-full border-navy-foreground/30 bg-transparent px-6 text-navy-foreground hover:bg-navy-foreground/10 hover:text-navy-foreground">
                <a href={waLink()} target="_blank" rel="noreferrer">
                  <MessageCircle className="h-4 w-4" /> WhatsApp us
                </a>
              </Button>
            </div>
          </div>
          <div className="relative min-h-[280px]">
            <Photo src={ASSETS.campus} alt="The ILEYS Academy campus in Akiba 2 Estate, South C" fill />
          </div>
        </div>
      </div>
    </section>
  );
}