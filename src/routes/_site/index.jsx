import { createFileRoute, Link } from "@tanstack/react-router";
import { BookOpen, Moon, ShieldCheck, Users, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Image } from "@/components/ui/image";
import CtaBand from "@/components/site/CtaBand";
import DayStory from "@/components/site/DayStory";
import Eyebrow from "@/components/site/Eyebrow";
import QuickLinks from "@/components/site/QuickLinks";
import Reveal from "@/components/site/Reveal";
import SectionHead from "@/components/site/SectionHead";
import { listPublished } from "@/lib/server-fns";
import { ASSETS, SCHOOL } from "@/lib/school";

export const Route = createFileRoute("/_site/")({
  loader: () => listPublished({ data: { kinds: ["photo"] } }),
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

const FACTS = ["CBC + Islamic education", "Play Group to Grade 8", "Admission open all year"];

const FALLBACK = [
  { id: "campus", title: "Our campus in Akiba 2 Estate, South C", image_url: ASSETS.campus },
  { id: "corridor", title: "Learners at work during assessments", image_url: ASSETS.corridor },
  { id: "bus", title: "School transport available", image_url: ASSETS.bus },
];

function pickPhotos(photos) {
  const seen = new Set();
  const unique = photos.filter((p) => {
    if (!p.image_url || seen.has(p.image_url)) return false;
    seen.add(p.image_url);
    return true;
  });
  return unique.length ? unique.slice(0, 3) : FALLBACK;
}

function Home() {
  const photos = Route.useLoaderData();
  const strip = pickPhotos(photos);

  return (
    <>
      <section className="bg-background pb-14 md:pb-20">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 pt-12 md:grid-cols-12 md:items-start md:gap-8 md:px-8 md:pt-20">
          <div className="md:col-span-5 md:pt-4">
            <Eyebrow>South C, Nairobi · Established {SCHOOL.established}</Eyebrow>
            <h1 className="mt-6 font-heading text-[clamp(2.75rem,6vw,4.75rem)] font-medium leading-[1.02] tracking-[-0.01em]">
              {SCHOOL.motto}
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground">
              An integrated school combining the Kenyan Competency-Based Curriculum with a structured Islamic education, nurturing learners who are knowledgeable, disciplined and of good character.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button asChild size="lg" className="h-12 rounded-full px-7">
                <Link to="/enquire">Enquire about admission</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="h-12 rounded-full border-primary/30 px-7 text-primary hover:bg-primary/5 hover:text-primary">
                <Link to="/admissions">Explore admissions</Link>
              </Button>
            </div>
          </div>

          <div className="relative md:col-span-7">
            <Image
              src={ASSETS.campus}
              alt="ILEYS Academy campus in Akiba 2 Estate, South C"
              className="aspect-[4/3] w-full rounded object-cover"
            />
            <div className="mt-6 rounded border-t-[3px] border-accent bg-card p-7 shadow-sm md:absolute md:-bottom-14 md:left-0 md:mt-0 md:w-[320px] md:shadow-lg">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">Our vision</p>
              <p className="mt-3 font-heading text-xl leading-snug">{SCHOOL.vision}</p>
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <ul className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-border pt-6 md:mt-28">
            {FACTS.map((f) => (
              <li key={f} className="flex items-center gap-2.5 text-sm text-muted-foreground">
                <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                {f}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <QuickLinks />

      <section className="bg-secondary/70">
        <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
          <div className="grid gap-12 md:grid-cols-12 md:gap-8">
            <div className="md:col-span-4">
              <SectionHead
                eyebrow="Why ILEYS"
                title="One school day, two strong foundations"
                intro="Faith and learning are not separate here. They shape the same school day, from the first lesson to the last."
              />
              <Image
                src={ASSETS.corridor}
                alt="Learners at work in an ILEYS Academy classroom"
                className="mt-8 hidden aspect-[4/5] w-full rounded object-cover md:block"
              />
            </div>

            <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 md:col-span-8">
              {PILLARS.map((p, i) => (
                <Reveal key={p.title} delay={i * 0.08}>
                  <div className="border-t border-border pt-6">
                    <div className="flex items-baseline justify-between">
                      <span className="font-heading text-4xl text-primary/80">0{i + 1}</span>
                      <p.icon className="h-5 w-5 text-accent" />
                    </div>
                    <h3 className="mt-4 font-heading text-2xl">{p.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.text}</p>
                  </div>
                </Reveal>
              ))}
              <Button asChild variant="link" className="px-0 text-primary sm:col-span-2">
                <Link to="/academics">
                  See our academic programmes <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-background">
        <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-24">
          <div className="flex flex-col gap-6 border-b border-border pb-8 md:flex-row md:items-end md:justify-between">
            <SectionHead eyebrow="Our values" title="What we raise our learners to be" />
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              Eight values sit behind every lesson, every assembly and every conversation with a learner.
            </p>
          </div>
          <ul className="mt-8 flex flex-wrap gap-3">
            {SCHOOL.values.map((v) => (
              <li key={v} className="flex items-center gap-2.5 rounded-full border border-border bg-card px-5 py-2.5 text-[0.9375rem] font-medium">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                {v}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <DayStory />

      <section className="bg-secondary/70">
        <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-24">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHead eyebrow="Life at ILEYS" title="A school that looks like this" />
            <Button asChild variant="link" className="px-0 text-primary">
              <Link to="/campus-life">
                Campus life and gallery <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-12">
            {strip.map((p, i) => (
              <figure key={p.id ?? p.image_url} className={`${i === 0 ? "sm:col-span-5" : i === 1 ? "sm:col-span-4 sm:mt-10" : "sm:col-span-3"} sm:col-start-auto`}>
                <Image src={p.image_url} alt={p.title} className="aspect-[4/5] w-full rounded object-cover" />
                <figcaption className="mt-3 text-sm text-muted-foreground">{p.title}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}