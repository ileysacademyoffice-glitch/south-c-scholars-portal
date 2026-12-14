import { BookOpen, FlaskConical, Library, Monitor, Trophy } from "lucide-react";
import Eyebrow from "@/components/site/Eyebrow";
import Photo from "@/components/site/Photo";
import { ASSETS } from "@/lib/school";

const FACILITIES = [
  [BookOpen, "Classrooms", "Learning spaces supported by teaching and learning materials."],
  [Monitor, "ICT Laboratory", "Computer and information technology learning."],
  [FlaskConical, "Science Laboratory", "A dedicated space for practical science and experiments."],
  [Library, "Library & Reading Resources", "Supporting reading, independent learning and research."],
  [Trophy, "Playground & Sports", "Space for physical education, sports and recreation."],
];
const ICON = ["bg-navy text-navy-foreground", "bg-accent text-accent-foreground", "bg-primary text-primary-foreground"];

export default function CampusFacilities() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-24">
      <Eyebrow>Facilities</Eyebrow>
      <h2 className="mt-2 font-heading text-[clamp(1.9rem,4vw,3.25rem)] font-semibold leading-[1.08] text-navy">Where learning happens</h2>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {FACILITIES.map(([Icon, t, d], i) => (
          <div key={t} className="rounded-3xl bg-secondary p-6">
            <span className={`flex h-11 w-11 items-center justify-center rounded-2xl ${ICON[i % 3]}`}>
              <Icon className="h-5 w-5" />
            </span>
            <h3 className="mt-5 font-heading text-lg font-semibold text-navy">{t}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{d}</p>
          </div>
        ))}
        <figure className="relative min-h-[220px] overflow-hidden rounded-3xl">
          <Photo src={ASSETS.bus} alt="ILEYS Academy school bus" fill />
          <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/90 to-transparent p-5 pt-12 text-sm font-medium text-navy-foreground">
            School transport, charged separately
          </figcaption>
        </figure>
      </div>
    </section>
  );
}