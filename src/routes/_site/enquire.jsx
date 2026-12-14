import { createFileRoute } from "@tanstack/react-router";
import PageHero from "@/components/site/PageHero";
import EnquiryForm from "@/components/site/EnquiryForm";

export const Route = createFileRoute("/_site/enquire")({
  validateSearch: (s) => ({ type: ["admission", "visit", "general"].includes(s.type) ? s.type : undefined }),
  head: () => ({ meta: [{ title: "Enquire About Admission or Book a Visit | ILEYS Academy" }, { name: "description", content: "Send an admission enquiry or book a school visit at ILEYS Academy Integrated School, South C, Nairobi." }] }),
  component: Enquire,
});

function Enquire() {
  const { type } = Route.useSearch();
  return (
    <>
      <PageHero eyebrow="Enquire" title="Enquire about admission or book a visit" intro="Share a few details and our office will contact you, in shaa Allah, during office hours." />
      <section className="mx-auto max-w-2xl px-5 py-16"><EnquiryForm initialType={type ?? "admission"} /></section>
    </>
  );
}