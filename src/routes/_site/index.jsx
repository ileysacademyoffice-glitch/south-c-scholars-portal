import { createFileRoute, Link } from "@tanstack/react-router";
import { BookOpen, Moon, ShieldCheck, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import CtaBand from "@/components/site/CtaBand";
import { Image } from "@/components/ui/image";
import { ASSETS, SCHOOL } from "@/lib/school";

export const Route = createFileRoute("/_site/")({
  head: () => ({
    meta: [
      { title: "ILEYS Academy Integrated School | CBC & Islamic School in South C, Nairobi" },
      { name: "description", content: "ILEYS Academy Integrated School in South C, Nairobi offers the Kenyan CBC curriculum alongside a structured Islamic education programme, from Play Group to Grade 8." },
    ],
  }),
  component: Home,
});

const PILLARS = [
  { icon: BookOpen, title: "Competency-Based Curriculum", text: "The full Kenyan CBC, from Play Group to Grade 8, taught through learner-centred, practical methods." },
  { icon: Moon, title: "Structured Islamic Education", text: "Qur'an, Tajweed, Arabic, Fiqh, Seerah and Tarbiyah (Islamic upbringing) as a dedicated programme." },
  { icon: ShieldCheck, title: "Discipline & Character", text: "Good manners, responsibility and respect are part of every school day." },
  { icon: Users, title: "Student Leadership", text: "Learners grow confidence as class captains, senators and Islamic department representatives." },
];

function Home() {
  return (
    <>
      <section className="pattern-geo relative overflow-hidden">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 md:grid-cols-[1.2fr_1fr] md:py-28">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-accent">South C, Nairobi · Established 2024 · Play Group to Grade 8</p>
            <h1 className="mt-5 text-5xl font-medium leading-[1.05] md:text-6xl">{SCHOOL.motto}</h1>
            <p className="mt-6 max-w-lg text-lg text-muted-foreground">An integrated school combining the Kenyan Competency-Based Curriculum with a structured Islamic education, nurturing learners who are knowledgeable, disciplined and of good character.</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button asChild size="lg" className="rounded-full px-7"><Link to="/enquire">Enquire About Admission</Link></Button>
              <Button asChild size="lg" variant="outline" className="rounded-full px-7"><Link to="/enquire" search={{ type: "visit" }}>Book a School Visit</Link></Button>
            </div>
          </div>
          <div className="relative">
            <Image src={ASSETS.campus} alt="ILEYS Academy campus in Akiba 2 Estate, South C" className="aspect-[4/3] w-full rounded-[2rem] shadow-xl" />
            <div className="absolute -bottom-8 left-6 right-6 rounded-2xl bg-navy p-6 text-navy-foreground shadow-lg">
              <p className="text-xs uppercase tracking-[0.2em] opacity-70">Our Vision</p>
              <p className="mt-2 font-heading text-lg leading-snug">{SCHOOL.vision}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="max-w-xl text-3xl md:text-4xl">One school day, two strong foundations</h2>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((p) => (
            <div key={p.title} className="rounded-2xl border border-border bg-card p-7 transition-shadow hover:shadow-md">
              <p.icon className="h-6 w-6 text-accent" />
              <h3 className="mt-5 text-lg">{p.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{p.text}</p>
            </div>
          ))}
        </div>
        <Button asChild variant="link" className="mt-6 px-0"><Link to="/academics">Discover Our Academic Programmes →</Link></Button>
      </section>

      <section className="bg-secondary/60">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <h2 className="text-3xl md:text-4xl">Our core values</h2>
          <div className="mt-10 flex flex-wrap gap-3">
            {SCHOOL.values.map((v) => (
              <span key={v} className="rounded-full border border-primary/20 bg-background px-5 py-2.5 font-heading text-lg">{v}</span>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}