import { useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { submitEnquiry } from "@/lib/server-fns";
import { SCHOOL } from "@/lib/school";

const TYPES = [["admission", "Admission enquiry", "Joining the school"], ["visit", "Book a school visit", "Come and see us"], ["general", "General question", "Anything else"]];
const GRADES = ["Play Group", "PP1", "PP2", "Grade 1", "Grade 2", "Grade 3", "Grade 4", "Grade 5", "Grade 6", "Grade 7", "Grade 8"];

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const digits = (v) => v.replace(/\D/g, "");

// Returns the first problem as a plain sentence, or "" when the form is fine.
function problem(f) {
  if (f.parent_name.trim().length < 2) return "Please enter the parent or guardian's full name.";
  if (digits(f.phone).length < 7) return "Please enter a phone number we can reach you on (at least 7 digits).";
  if (f.email && !EMAIL.test(f.email.trim())) return "That email address doesn't look right. Please check it, or leave it blank.";
  return "";
}

const FIELD = "mt-2 w-full rounded-xl border border-input bg-background px-4 py-3 text-[0.9375rem] text-foreground outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-navy focus:ring-2 focus:ring-navy/15";
const LABEL = "text-sm font-medium text-navy";

export default function EnquiryForm({ initialType }) {
  const send = useServerFn(submitEnquiry);
  const [f, setF] = useState({ type: initialType, parent_name: "", phone: "", email: "", child_grade: "", preferred_date: "", message: "" });
  const [state, setState] = useState("idle");
  const [error, setError] = useState("");
  const openedAt = useRef(Date.now());
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    const issue = problem(f);
    if (issue) { setError(issue); return; }
    setState("sending"); setError("");
    try {
      await send({ data: { ...f, parent_name: f.parent_name.trim(), phone: f.phone.trim(), email: f.email.trim(), elapsed_ms: Date.now() - openedAt.current } });
      setState("done");
    } catch (err) {
      const reach = `call or WhatsApp us on ${SCHOOL.phones[0].display}`;
      setError(String(err?.message ?? "").includes("TOO_MANY")
        ? `We have already received several enquiries from this number. Please ${reach}.`
        : `We couldn't send your enquiry just now. Please try again in a moment, or ${reach}.`);
      setState("idle");
    }
  };

  if (state === "done") return (
    <div className="rounded-3xl border border-border bg-card p-10 text-center md:p-14">
      <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-accent/20">
        <CheckCircle2 className="h-7 w-7 text-navy" />
      </span>
      <h2 className="mt-6 font-heading text-[clamp(1.6rem,3vw,2.25rem)] font-semibold leading-tight text-navy">Thank you, we have received your enquiry</h2>
      <p className="mt-3 text-muted-foreground">Our office will contact you soon, in shaa Allah.</p>
      <Button asChild variant="outline" className="mt-8 h-12 rounded-full px-6 text-navy hover:bg-secondary hover:text-navy">
        <Link to="/">Back to home</Link>
      </Button>
    </div>
  );

  return (
    <form onSubmit={submit} noValidate className="relative rounded-3xl border border-border bg-card p-6 md:p-10">
      <p className={LABEL}>What is this about?</p>
      <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
        {TYPES.map(([v, l, hint]) => (
          <button
            type="button"
            key={v}
            onClick={() => setF({ ...f, type: v })}
            className={`rounded-2xl border px-4 py-4 text-left transition-colors ${f.type === v ? "border-navy bg-navy text-navy-foreground" : "border-border bg-secondary/60 hover:border-navy/40"}`}
          >
            <span className="block text-[0.9375rem] font-medium">{l}</span>
            <span className={`mt-1 block text-xs ${f.type === v ? "text-navy-foreground/75" : "text-muted-foreground"}`}>{hint}</span>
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

      {/* Spam trap: invisible to people, tempting to bots. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>Company<input tabIndex={-1} autoComplete="off" value={f.company ?? ""} onChange={set("company")} /></label>
      </div>

      {error && <p role="alert" className="mt-5 rounded-xl bg-destructive/10 p-3 text-sm text-destructive">{error}</p>}

      <p className="mt-6 text-[0.875rem] leading-relaxed text-muted-foreground">
        We use these details only to respond to your enquiry. See our <Link to="/privacy" className="text-primary underline underline-offset-4">Privacy Policy</Link>.
      </p>

      <Button type="submit" size="lg" disabled={state === "sending"} className="mt-6 h-12 w-full rounded-full px-8 sm:w-auto">
        {state === "sending" && <Loader2 className="h-4 w-4 animate-spin" />}Send enquiry
      </Button>
    </form>
  );
}