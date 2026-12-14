import { createFileRoute } from "@tanstack/react-router";
import { Phone, MessageCircle } from "lucide-react";
import PageHero from "@/components/site/PageHero";
import EnquiryForm from "@/components/site/EnquiryForm";
import Eyebrow from "@/components/site/Eyebrow";
import { Image } from "@/components/ui/image";
import { ASSETS, SCHOOL, waLink } from "@/lib/school";

export const Route = createFileRoute("/_site/enquire")({
  validateSearch: (s) => ({ type: ["admission", "visit", "general"].includes(s.type) ? s.type : undefined }),
  head: () => ({ meta: [{ title: "Enquire About Admission or Book a Visit | ILEYS Academy" }, { name: "description", content: "Send an admission enquiry or book a school visit at ILEYS Academy Integrated School, South C, Nairobi." }] }),
  component: Enquire,
});

function Enquire() {
  const { type } = Route.useSearch();
  return (
    <>
      <PageHero
        eyebrow="Enquire"
        title="Enquire about admission or book a visit"
        intro="Share a few details and our office will contact you, in shaa Allah, during office hours."
        compact
      />

      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-12 md:gap-8 md:px-8 md:py-20">
        <div className="md:col-span-8">
          <EnquiryForm initialType={type ?? "admission"} />
        </div>

        <aside className="md:col-span-4">
          <div className="md:sticky md:top-28">
            <Eyebrow>Prefer to talk?</Eyebrow>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Our office is open {SCHOOL.officeHours}. Call or message us and we will help directly.
            </p>
            <div className="mt-6 space-y-3">
              <a href={waLink()} target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded border border-border bg-card px-4 py-3.5 text-[0.9375rem] font-medium transition-colors hover:border-primary/40">
                <MessageCircle className="h-4 w-4 text-primary" /> WhatsApp us
              </a>
              <a href={`tel:${SCHOOL.phones[0].tel}`} className="flex items-center gap-3 rounded border border-border bg-card px-4 py-3.5 text-[0.9375rem] font-medium transition-colors hover:border-primary/40">
                <Phone className="h-4 w-4 text-primary" /> {SCHOOL.phones[0].display}
              </a>
            </div>
            <Image
              src={ASSETS.corridor}
              alt="Learners at work in an ILEYS Academy classroom"
              className="mt-8 aspect-[4/5] w-full rounded object-cover"
            />
          </div>
        </aside>
      </section>
    </>
  );
}