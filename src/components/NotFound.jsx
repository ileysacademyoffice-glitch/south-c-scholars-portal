import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import BrandStripe from "@/components/site/BrandStripe";
import { ASSETS, SCHOOL } from "@/lib/school";

export function NotFound({ children }) {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <BrandStripe />
      <div className="flex flex-1 flex-col items-center justify-center px-5 py-20 text-center">
        <img src={ASSETS.logo} alt="ILEYS Academy crest" className="h-20 w-20 rounded-full object-cover ring-1 ring-border" />
        <p className="mt-8 font-display text-2xl italic text-primary">Page not found</p>
        <h1 className="mt-2 max-w-xl font-heading text-[clamp(2.25rem,5vw,3.5rem)] font-semibold leading-[1.05] text-navy">
          This page has stepped out of class
        </h1>
        <p className="mt-4 max-w-md leading-relaxed text-muted-foreground">
          {children ?? `The page you are looking for does not exist or has moved. Let us take you back to ${SCHOOL.short}.`}
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Button asChild size="lg" className="h-12 rounded-full px-7">
            <Link to="/">Back to home</Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="h-12 rounded-full px-7 text-navy hover:bg-secondary hover:text-navy">
            <Link to="/enquire">Enquire about admission</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}