import { BookOpen, FlaskConical, Library, Monitor, Trophy } from "lucide-react";
import Eyebrow from "@/components/site/Eyebrow";
import Photo from "@/components/site/Photo";
import FacilityCard from "@/components/site/campus/FacilityCard";
import { ILLUSTRATIVE, realOr } from "@/lib/imagery";
import { ASSETS, MEDIA_CONSENT } from "@/lib/school";

// A published photo in the "ICT laboratory" / "Science laboratory" slot replaces the labelled illustration.
const facilities = (photos) => {
  const ict = realOr(photos, ["ict-lab"], { src: ILLUSTRATIVE.ict, alt: "Illustration of pupils learning on computers in an ICT lab" });
  const lab = realOr(photos, ["science-lab"], { src: ILLUSTRATIVE.lab, alt: "Illustration of pupils using a microscope in a science lab" });
  return [
    { icon: BookOpen, title: "Classrooms", text: "Learning spaces supported by teaching and learning materials." },
    { icon: Monitor, title: "ICT Laboratory", text: "Computer and information technology learning.", photo: ict.src, alt: ict.alt, illustrative: ict.illustrative },
    { icon: FlaskConical, title: "Science Laboratory", text: "A dedicated space for practical science and experiments.", photo: lab.src, alt: lab.alt, illustrative: lab.illustrative },
    { icon: Library, title: "Library & Reading Resources", text: "Supporting reading, independent learning and research." },
    { icon: Trophy, title: "Playground & Sports", text: "Space for physical education, sports and recreation." },
  ];
};
const ICON = ["bg-navy text-navy-foreground", "bg-accent text-accent-foreground", "bg-primary text-primary-foreground"];

export default function CampusFacilities({ photos = [] }) {
  return (
    <section className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-24">
      <Eyebrow>Facilities</Eyebrow>
      <h2 className="mt-2 font-heading text-[clamp(1.9rem,4vw,3.25rem)] font-semibold leading-[1.08] text-navy">Where learning happens</h2>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {facilities(photos).map((f, i) => (
          <FacilityCard key={f.title} {...f} iconClass={ICON[i % 3]} />
        ))}
        {MEDIA_CONSENT.schoolBus ? (
          <figure className="relative min-h-[220px] overflow-hidden rounded-3xl">
            <Photo src={ASSETS.bus} alt="ILEYS Academy school bus" fill />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/90 to-transparent p-5 pt-12 text-sm font-medium text-navy-foreground">
              School transport, charged separately
            </figcaption>
          </figure>
        ) : (
          <div className="flex min-h-[220px] flex-col justify-end rounded-3xl bg-navy p-6 text-navy-foreground">
            <h3 className="font-heading text-lg font-semibold">School transport</h3>
            <p className="mt-2 text-sm text-navy-foreground/75">A school bus serves South C. Transport is charged separately; ask the office for routes.</p>
          </div>
        )}
      </div>
    </section>
  );
}