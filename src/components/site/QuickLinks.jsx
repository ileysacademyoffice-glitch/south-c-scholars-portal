import { Link } from "@tanstack/react-router";
import { Banknote, CalendarDays, FileText, ArrowUpRight } from "lucide-react";
import Eyebrow from "@/components/site/Eyebrow";
import { waLink } from "@/lib/school";

const ITEMS = [
  { icon: Banknote, color: "bg-navy text-navy-foreground", title: "School fees", text: "The 2026 fee structure, optional meals and transport.", to: "/fees" },
  {
    icon: CalendarDays,
    color: "bg-accent text-accent-foreground",
    title: "Term dates",
    text: "Opening and closing dates are confirmed by the office each term.",
    href: waLink("Assalamu alaikum, please share the opening and closing dates for this term at ILEYS Academy."),
  },
  { icon: FileText, color: "bg-primary text-primary-foreground", title: "Forms & documents", text: "What to bring when you apply, and the 2026 brochure.", to: "/admissions" },
];
const CARD = "group flex items-start gap-4 rounded-3xl bg-background p-6 transition-shadow hover:shadow-md";

export default function QuickLinks() {
  return (
    <section className="bg-secondary">
      <div className="mx-auto max-w-6xl px-5 py-12 md:px-8 md:py-14">
        <Eyebrow>For parents</Eyebrow>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {ITEMS.map((item) => {
            const inner = (
              <>
                <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${item.color}`}>
                  <item.icon className="h-5 w-5" />
                </span>
                <span className="flex-1">
                  <span className="block font-heading text-xl font-semibold text-navy">{item.title}</span>
                  <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">{item.text}</span>
                </span>
                <ArrowUpRight className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </>
            );
            return item.to ? (
              <Link key={item.title} to={item.to} className={CARD}>{inner}</Link>
            ) : (
              <a key={item.title} href={item.href} target="_blank" rel="noreferrer" className={CARD}>{inner}</a>
            );
          })}
        </div>
      </div>
    </section>
  );
}