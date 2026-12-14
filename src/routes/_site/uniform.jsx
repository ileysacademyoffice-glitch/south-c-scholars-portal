import { createFileRoute } from "@tanstack/react-router";
import PageHero from "@/components/site/PageHero";
import GradeCarousel from "@/components/site/uniform/GradeCarousel";
import BrandingFeature from "@/components/site/uniform/BrandingFeature";
import ColourSystem from "@/components/site/uniform/ColourSystem";
import { CATEGORIES } from "@/lib/uniform";
import { SCHOOL } from "@/lib/school";

export const Route = createFileRoute("/_site/uniform")({
  head: () => ({
    meta: [
      { title: "School Uniform Catalogue | ILEYS Academy, South C Nairobi" },
      {
        name: "description",
        content:
          "The official ILEYS Academy uniform, class by class: formal and sports uniforms for Playgroup to Grade 6 and the Grade 7 and above uniform, with sizes by age.",
      },
    ],
  }),
  component: Uniform,
});

function Uniform() {
  return (
    <>
      <PageHero
        eyebrow="School uniform"
        title="Official uniform catalogue"
        intro="Two uniform designs: one for Playgroup to Grade 6 and one for Grade 7 and above. Choose a class to see every garment in that class's sizes. Garment images are illustrative product renders of the official designs."
        compact
      >
        <div className="mt-8 grid gap-3 border-t border-border pt-6 sm:grid-cols-2">
          {Object.values(CATEGORIES).map((category) => (
            <div key={category.label} className="rounded-2xl bg-background p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">{category.label}</p>
              <p className="mt-1 font-heading text-xl font-semibold text-navy">{category.name}</p>
              <p className="mt-1 text-sm text-muted-foreground">{category.summary}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 font-display text-xl italic text-navy">{SCHOOL.motto}.</p>
      </PageHero>

      <section className="site-container py-12 md:py-16">
        <GradeCarousel />
      </section>

      <BrandingFeature />
      <ColourSystem />
    </>
  );
}