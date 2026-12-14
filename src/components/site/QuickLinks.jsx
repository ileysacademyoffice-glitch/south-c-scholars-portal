import { Link } from "@tanstack/react-router";
import { Banknote, CalendarDays, FileText, ArrowUpRight } from "lucide-react";
import { waLink } from "@/lib/school";

const ITEMS = [
  { icon: Banknote, title: "School fees", text: "The 2026 fee structure, optional meals and transport.", to: "/fees" },
  {
    icon: CalendarDays,
    title: "Term dates",
    text: "Opening and closing dates are confirmed by the office each term.",
    href: waLink("Assalamu alaikum, please share the opening and closing dates for this term at ILEYS Academy."),
  },
  { icon: FileText, title: "Forms & documents", text: "What to bring when you apply, and the 2026 brochure.", to: "/admissions" },
];

export default function QuickLinks() {
  return (
    <section className="border-y border-border bg-card">
      <div className="mx-auto max-w-6xl px-5 py-10 md:px-8 md:py-12">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">For parents</p>
        <div className="mt-6 grid gap-px overflow-hidden rounded border border-border bg-border md:grid-cols-3">
          {ITEMS.map((item) => {
            const inner = (
              <>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-secondary text-primary">
                  <item.icon className="h-5 w-5" />
                </span>
                <span className="flex-1">
                  <span className="block font-heading text-xl leading-snug">{item.title}</span>
                  <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">{item.text}</span>
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-accent transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </>
            );
            const cls = "group flex items-start gap-4 bg-card p-6 transition-colors hover:bg-secondary/60";
            return item.to ? (
              <Link key={item.title} to={item.to} className={cls}>
                {inner}
              </Link>
            ) : (
              <a key={item.title} href={item.href} target="_blank" rel="noreferrer" className={cls}>
                {inner}
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}