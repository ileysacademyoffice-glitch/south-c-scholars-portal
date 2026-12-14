import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { ASSETS, SCHOOL } from "@/lib/school";

export function NotFound({ children }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-5 py-20 text-center">
      <img src={ASSETS.logo} alt="ILEYS Academy crest" className="h-20 w-20 rounded-full object-cover ring-1 ring-border" />
      <p className="mt-8 text-xs font-semibold uppercase tracking-[0.18em] text-accent">Page not found</p>
      <h1 className="mt-4 max-w-xl font-heading text-[clamp(2.25rem,5vw,3.5rem)] font-medium leading-[1.05]">
        This page has stepped out of class
      </h1>
      <p className="mt-4 max-w-md leading-relaxed text-muted-foreground">
        {children ?? `The page you are looking for does not exist or has moved. Let us take you back to ${SCHOOL.short}.`}
      </p>
      <div className="mt-9 flex flex-wrap justify-center gap-3">
        <Button asChild size="lg" className="h-12 rounded-full px-7">
          <Link to="/">Back to home</Link>
        </Button>
        <Button asChild size="lg" variant="outline" className="h-12 rounded-full border-primary/30 px-7 text-primary hover:bg-primary/5 hover:text-primary">
          <Link to="/enquire">Enquire about admission</Link>
        </Button>
      </div>
    </div>
  );
}