import { Link } from "@tanstack/react-router";
import { Lock, MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { NAV, SCHOOL, waLink } from "@/lib/school";

export default function MobileNav({ onClose }) {
  return (
    <div id="mobile-nav" className="fixed inset-x-0 bottom-0 top-[85px] z-50 overflow-y-auto overscroll-contain bg-background px-5 pb-10 pt-4 lg:hidden">
      <nav className="space-y-1">
        {NAV.map((n) => (
          <Link
            key={n.to}
            to={n.to}
            onClick={onClose}
            className="block rounded-2xl px-4 py-3.5 font-heading text-xl font-medium"
            activeProps={{ className: "bg-secondary text-navy" }}
            inactiveProps={{ className: "text-foreground" }}
          >
            {n.label}
          </Link>
        ))}
      </nav>
      <div className="mt-8 space-y-3">
        <Button asChild size="lg" className="h-12 w-full rounded-full">
          <Link to="/enquire" onClick={onClose}>Enquire about admission</Link>
        </Button>
        <Button asChild size="lg" variant="outline" className="h-12 w-full rounded-full text-navy hover:bg-secondary hover:text-navy">
          <a href={waLink()} target="_blank" rel="noreferrer">
            <MessageCircle className="h-4 w-4" /> WhatsApp us
          </a>
        </Button>
        <Button asChild size="lg" variant="outline" className="h-12 w-full rounded-full text-navy hover:bg-secondary hover:text-navy">
          <Link to="/login" onClick={onClose}>
            <Lock className="h-4 w-4" /> Admin Login
          </Link>
        </Button>
        <a href={`tel:${SCHOOL.phones[0].tel}`} className="flex items-center justify-center gap-2 pt-2 text-sm text-muted-foreground">
          <Phone className="h-4 w-4" /> {SCHOOL.phones[0].display}
        </a>
      </div>
    </div>
  );
}