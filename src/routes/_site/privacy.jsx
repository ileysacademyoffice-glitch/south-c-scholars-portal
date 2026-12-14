import { createFileRoute } from "@tanstack/react-router";
import PageHero from "@/components/site/PageHero";
import { SCHOOL } from "@/lib/school";

export const Route = createFileRoute("/_site/privacy")({
  head: () => ({ meta: [{ title: "Privacy Policy | ILEYS Academy Integrated School" }, { name: "description", content: "How ILEYS Academy collects, uses, protects and retains personal information, and our consent-first approach to learner photographs." }] }),
  component: Privacy,
});

const SECTIONS = [
  ["What we collect", "Through this website we collect details you choose to send in an enquiry: your name, phone number, email, the class you are interested in and your message. For enrolled learners, the school keeps records needed for education and welfare, and separate media-consent choices made by parents or guardians."],
  ["Why we collect it", "To respond to enquiries and school visit requests, to manage admissions, and to publish school content only where permission has been given."],
  ["How it is stored and protected", "Information is stored in secure systems that only authorised school administrators can access. We never publish personal telephone numbers, home addresses, medical information or confidential academic records."],
  ["Who can access it", "Only authorised school administration staff. We do not sell or share personal information with third parties for marketing."],
  ["How long we keep it", "Enquiries are kept only as long as needed to respond and follow up on admission. Media-consent records are kept while the learner is enrolled, and for as long as any approved material remains published."],
  ["Learner photographs, names and testimonials", "We follow a consent-first approach. Identifiable photographs, videos, names, achievements or testimonials are published only after verified written consent from a parent or guardian. Consent is given separately for: (1) the school website, (2) social media, (3) printed brochures and promotional materials, and (4) learner names, achievements and testimonials. Testimonials are genuine, and their exact wording is approved before publication. Where consent is not given, we use only photographs that do not identify individual children."],
  ["Participation is optional", "Taking part in school publicity is entirely optional. Parents who decline will never be disadvantaged in any way."],
  ["Your rights", `You may ask us to correct or delete your information, or withdraw any optional publicity consent at any time. Contact the school office at ${SCHOOL.email} or ${SCHOOL.phones[0].display}. We will act on withdrawal requests promptly and remove affected material from the website.`],
];

function Privacy() {
  return (
    <>
      <PageHero eyebrow="Privacy Policy" title="Protect the child first" intro="Seek permission before publication, and respect every parent's decision." />
      <section className="mx-auto max-w-3xl space-y-10 px-5 py-16">
        {SECTIONS.map(([t, d]) => <div key={t}><h2 className="font-heading text-2xl font-semibold text-navy">{t}</h2><p className="mt-3 leading-relaxed text-muted-foreground">{d}</p></div>)}
      </section>
    </>
  );
}