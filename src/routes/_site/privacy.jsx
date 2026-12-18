import { createFileRoute } from "@tanstack/react-router";
import PageHero from "@/components/site/PageHero";
import { SCHOOL } from "@/lib/school";

export const Route = createFileRoute("/_site/privacy")({
  head: () => ({ meta: [{ title: "Privacy Policy | ILEYS Academy Integrated School" }, { name: "description", content: "How ILEYS Academy collects, uses, protects and retains personal information under the Kenya Data Protection Act, 2019, and our consent-first approach to learner photographs." }] }),
  component: Privacy,
});

const CONTACT = `${SCHOOL.email} or ${SCHOOL.phones[0].display}`;

const SECTIONS = [
  ["Who we are", `${SCHOOL.name}, ${SCHOOL.address}, is the data controller for personal information collected through this website and by the school office. For anything in this policy, contact the school office at ${CONTACT}. We handle personal data in line with the Data Protection Act, 2019 of Kenya.`],
  ["What we collect", "Through this website we collect the details you choose to send in an enquiry: your name, phone number, email address, the class you are interested in, a preferred visit date and your message. For enrolled learners, the school keeps the records needed for education and welfare, and the separate media-consent choices made by parents or guardians."],
  ["Why we use it", "To respond to enquiries and school-visit requests, to manage admissions, and to publish school content only where permission has been given. Our lawful bases are your consent (for example publicity permissions and enquiries you send us), steps taken at your request before admission, and our legal and educational duties to enrolled learners."],
  ["Children's information", "Personal information about children is handled with particular care. We process a child's data only with the consent of a parent or guardian, or where the law or the child's education requires it, and we collect only what we need."],
  ["Learner photographs, names and testimonials", "We follow a consent-first approach. Identifiable photographs, videos, names, achievements or testimonials are published only after verified written consent from a parent or guardian. Consent is given separately for: (1) the school website, (2) social media, (3) printed brochures and promotional materials, and (4) learner names, achievements and testimonials. Testimonials are genuine, and their exact wording is approved before publication. Where consent is not given, we use only photographs that do not identify individual children. If consent is withdrawn, the related content is taken off the website."],
  ["Participation is optional", "Taking part in school publicity is entirely optional. Parents who decline will never be disadvantaged in any way."],
  ["Who can access it, and services we use", "Only authorised school administration staff can see enquiries and consent records. We do not sell personal information or share it for marketing. To run this website we use trusted service providers: Supabase (database and file storage hosting), our website hosting platform (which may record basic technical and traffic information such as pages visited and device type), Google Maps (the embedded map on the Contact page), and Google Fonts (page typography). If you choose to message us on WhatsApp, your message is handled by WhatsApp under its own terms. Links to our TikTok and Instagram accounts take you to those services."],
  ["Where it is stored and how it is protected", "Information is held in access-controlled systems and only authorised administrators can read enquiries. Our cloud providers may store data on servers outside Kenya. Where that happens we rely on providers that apply appropriate security safeguards, as the Data Protection Act requires. We never publish personal telephone numbers, home addresses, medical information or confidential academic records."],
  ["Cookies and sign-in", "We do not use advertising cookies or tracking for advertising. Staff who sign in to the administration area have a sign-in session stored in their browser; visitors browsing the public site are not asked to sign in."],
  ["How long we keep it", "Enquiries are kept only as long as needed to respond and follow up on admission. Media-consent records are kept while the learner is enrolled, and for as long as any approved material remains published."],
  ["Your rights", `Under the Data Protection Act, 2019 you may ask to know what personal data we hold about you or your child, ask us to correct or delete it, object to certain uses, and withdraw any optional publicity consent at any time. Contact the school office at ${CONTACT}. We will act on withdrawal requests promptly. If you are not satisfied with how we have handled your data, you may complain to the Office of the Data Protection Commissioner of Kenya (www.odpc.go.ke).`],
  ["Changes to this policy", "We may update this policy from time to time. The date below shows when it was last changed."],
];

function Privacy() {
  return (
    <>
      <PageHero eyebrow="Privacy" title="Privacy Policy" intro="Protect the child first: we seek permission before publication, and respect every parent's decision." />
      <section className="mx-auto max-w-3xl space-y-10 px-5 py-16">
        {SECTIONS.map(([t, d]) => <div key={t}><h2 className="font-heading text-2xl font-semibold text-navy">{t}</h2><p className="mt-3 leading-relaxed text-muted-foreground">{d}</p></div>)}
        <p className="border-t border-border pt-6 text-sm text-muted-foreground">Last updated: 18 December 2026.</p>
      </section>
    </>
  );
}
