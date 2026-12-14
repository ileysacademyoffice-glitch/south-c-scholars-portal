import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { submitEnquiry } from "@/lib/server-fns";

const TYPES = [["admission", "Admission enquiry", "Joining the school"], ["visit", "Book a school visit", "Come and see us"], ["general", "General question", "Anything else"]];
const GRADES = ["Play Group", "PP1", "PP2", "Grade 1", "Grade 2", "Grade 3", "Grade 4", "Grade 5", "Grade 6", "Grade 7", "Grade 8"];

const FIELD = "mt-2 w-full border-0 border-b border-border bg-transparent px-0 py-3 text-[0.9375rem] text-foreground outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-primary";
const LABEL = "text-[0.8125rem] font-semibold uppercase tracking-[0.14em] text-muted-foreground";

export default function EnquiryForm({ initialType }) {
  const send = useServerFn(submitEnquiry);
  const [f, setF] = useState({ type: initialType, parent_name: "", phone: "", email: "", child_grade: "", preferred_date: "", message: "" });
  const [state, setState] = useState("idle");
  const [error, setError] = useState("");
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setState("sending"); setError("");
    try { await send({ data: f }); setState("done"); }
    catch { setError("Please check your name and phone number, then try again."); setState("idle"); }
  };

  if (state === "done") return (
    <div className="rounded border border-border bg-card p-10 text-center md:p-14">
      <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border-2 border-accent/60">
        <CheckCircle2 className="h-7 w-7 text-primary" />
      </span>
      <h2 className="mt-6 font-heading text-[clamp(1.6rem,3vw,2.25rem)] font-medium leading-tight">Thank you, we have received your enquiry</h2>
      <p className="mt-3 text-muted-foreground">Our office will contact you soon, in shaa Allah.</p>
      <Button asChild variant="outline" className="mt-8 h-12 rounded-full border-primary/30 px-6 text-primary hover:bg-primary/5 hover:text-primary">
        <Link to="/">Back to home</Link>
      </Button>
    </div>
  );

  return (
    <form onSubmit={submit} className="rounded border border-border bg-card p-6 md:p-10">
      <p className={LABEL}>What is this about?</p>
      <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
        {TYPES.map(([v, l, hint]) => (
          <button
            type="button"
            key={v}
            onClick={() => setF({ ...f, type: v })}
            className={`rounded border px-4 py-4 text-left transition-colors ${f.type === v ? "border-primary bg-primary text-primary-foreground" : "border-border bg-background hover:border-primary/40"}`}
          >
            <span className="block text-[0.9375rem] font-medium">{l}</span>
            <span className={`mt-1 block text-xs ${f.type === v ? "text-primary-foreground/75" : "text-muted-foreground"}`}>{hint}</span>
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        <div>
          <Label htmlFor="pn" className={LABEL}>Parent / guardian name *</Label>
          <input id="pn" required value={f.parent_name} onChange={set("parent_name")} className={FIELD} placeholder="Full name" />
        </div>
        <div>
          <Label htmlFor="ph" className={LABEL}>Phone number *</Label>
          <input id="ph" type="tel" required value={f.phone} onChange={set("phone")} className={FIELD} placeholder="07xx xxx xxx" />
        </div>
        <div>
          <Label htmlFor="em" className={LABEL}>Email</Label>
          <input id="em" type="email" value={f.email} onChange={set("email")} className={FIELD} placeholder="you@example.com" />
        </div>
        <div>
          <Label htmlFor="gr" className={LABEL}>Class of interest</Label>
          <select id="gr" value={f.child_grade} onChange={set("child_grade")} className={FIELD}>
            <option value="">Select a class</option>
            {GRADES.map((g) => <option key={g}>{g}</option>)}
          </select>
        </div>
        {f.type === "visit" && (
          <div className="sm:col-span-2">
            <Label htmlFor="dt" className={LABEL}>Preferred visit date</Label>
            <input id="dt" type="date" value={f.preferred_date} onChange={set("preferred_date")} className={FIELD} />
          </div>
        )}
        <div className="sm:col-span-2">
          <Label htmlFor="ms" className={LABEL}>Message</Label>
          <textarea id="ms" rows={4} value={f.message} onChange={set("message")} className={FIELD} placeholder="Tell us anything that would help us respond well." />
        </div>
      </div>

      {error && <p className="mt-5 text-sm text-destructive">{error}</p>}

      <p className="mt-6 text-[0.875rem] leading-relaxed text-muted-foreground">
        We use these details only to respond to your enquiry. See our <Link to="/privacy" className="text-primary underline underline-offset-4">Privacy Policy</Link>.
      </p>

      <Button type="submit" size="lg" disabled={state === "sending"} className="mt-6 h-12 w-full rounded-full px-8 sm:w-auto">
        {state === "sending" && <Loader2 className="h-4 w-4 animate-spin" />}Send enquiry
      </Button>
    </form>
  );
}