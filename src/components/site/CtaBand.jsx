import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { waLink } from "@/lib/school";

export default function CtaBand() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-20">
      <div className="rounded-3xl bg-primary px-8 py-14 text-center text-primary-foreground md:px-16">
        <h2 className="text-3xl md:text-4xl">Begin your child's journey with us</h2>
        <p className="mx-auto mt-4 max-w-xl opacity-85">Admission is open throughout the year, subject to available vacancies. We would be glad to welcome you.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button asChild size="lg" className="rounded-full bg-accent text-accent-foreground hover:bg-accent/90"><Link to="/enquire">Enquire About Admission</Link></Button>
          <Button asChild size="lg" variant="outline" className="rounded-full border-primary-foreground/40 bg-transparent text-primary-foreground hover:bg-primary-foreground/10"><Link to="/enquire" search={{ type: "visit" }}>Book a School Visit</Link></Button>
          <Button asChild size="lg" variant="ghost" className="rounded-full text-primary-foreground hover:bg-primary-foreground/10"><a href={waLink()} target="_blank" rel="noreferrer">WhatsApp Us</a></Button>
        </div>
      </div>
    </section>
  );
}