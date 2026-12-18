import { Link } from "@tanstack/react-router";
import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import HeroMosaic from "@/components/site/home/HeroMosaic";
import { SCHOOL } from "@/lib/school";

const CHIPS = [
  { label: "Academics", to: "/academics", cls: "bg-navy text-navy-foreground" },
  { label: "Islamic Education", to: "/academics", hash: "islamic", cls: "bg-accent text-accent-foreground" },
  { label: "Student Life", to: "/campus-life", cls: "bg-primary text-primary-foreground" },
  { label: "Admissions", to: "/admissions", cls: "border border-navy text-navy" },
];

export default function HomeHero({ photo, secondPhoto }) {
  return (
    <section className="bg-background pb-14 pt-8 md:pb-20 md:pt-12">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 md:px-8 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-5">
          <p className="inline-flex items-center gap-2 rounded-full bg-secondary px-3.5 py-1.5 text-xs font-medium">
            <span className="h-2 w-2 rounded-full bg-accent" />
            Play Group to Grade 8 · Est. {SCHOOL.established}
          </p>
          <h1 className="mt-6 font-heading text-[clamp(2.6rem,5.5vw,4.25rem)] font-semibold leading-[1.02] text-navy">
            Excellence through <span className="font-display font-normal italic text-primary">Islam and Discipline.</span>
          </h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-muted-foreground">
            An integrated school in South C, Nairobi, uniting the Kenyan Competency-Based Education (CBE) curriculum with a structured Islamic education, from Play Group to Grade 8.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg" className="h-12 rounded-full px-7">
              <Link to="/enquire">Enquire about admission</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="h-12 rounded-full px-7 text-navy hover:bg-secondary hover:text-navy">
              <Link to="/enquire" search={{ type: "visit" }}>Book a school visit</Link>
            </Button>
          </div>
          <a href={`tel:${SCHOOL.phones[0].tel}`} className="mt-3 inline-flex items-center gap-2 py-2.5 text-sm font-medium text-navy hover:text-primary">
            <Phone className="h-4 w-4 text-primary" aria-hidden="true" />
            Call the office: {SCHOOL.phones[0].display}
          </a>
        </div>
        <HeroMosaic photo={photo} secondPhoto={secondPhoto} />
      </div>
      <nav aria-label="Explore the school" className="mx-auto mt-12 flex max-w-6xl flex-wrap gap-2.5 px-5 md:px-8">
        {CHIPS.map((c) => (
          <Link key={c.label} to={c.to} hash={c.hash} className={`rounded-full px-4 py-2 text-sm font-medium transition-opacity hover:opacity-90 ${c.cls}`}>
            {c.label}
          </Link>
        ))}
      </nav>
    </section>
  );
}