import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { submitEnquiry } from "@/lib/server-fns";

const TYPES = [["admission", "Admission enquiry"], ["visit", "Book a school visit"], ["general", "General question"]];
const GRADES = ["Play Group", "PP1", "PP2", "Grade 1", "Grade 2", "Grade 3", "Grade 4", "Grade 5", "Grade 6", "Grade 7", "Grade 8"];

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
    <div className="rounded-2xl border border-border bg-card p-10 text-center">
      <CheckCircle2 className="mx-auto h-10 w-10 text-primary" />
      <h2 className="mt-4 text-2xl">Thank you, we have received your enquiry</h2>
      <p className="mt-2 text-muted-foreground">Our office will contact you soon.</p>
      <Button asChild variant="outline" className="mt-6 rounded-full"><Link to="/">Back to home</Link></Button>
    </div>
  );

  return (
    <form onSubmit={submit} className="space-y-5 rounded-2xl border border-border bg-card p-6 md:p-8">
      <div className="grid grid-cols-3 gap-2">
        {TYPES.map(([v, l]) => (
          <button type="button" key={v} onClick={() => setF({ ...f, type: v })} className={`rounded-xl border px-3 py-3 text-sm transition-colors ${f.type === v ? "border-primary bg-primary text-primary-foreground" : "border-border hover:bg-muted"}`}>{l}</button>
        ))}
      </div>
      <div><Label htmlFor="pn">Parent / guardian name *</Label><Input id="pn" required value={f.parent_name} onChange={set("parent_name")} className="mt-1.5" /></div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div><Label htmlFor="ph">Phone number *</Label><Input id="ph" type="tel" required value={f.phone} onChange={set("phone")} className="mt-1.5" /></div>
        <div><Label htmlFor="em">Email</Label><Input id="em" type="email" value={f.email} onChange={set("email")} className="mt-1.5" /></div>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div><Label htmlFor="gr">Class of interest</Label>
          <select id="gr" value={f.child_grade} onChange={set("child_grade")} className="mt-1.5 h-10 w-full rounded-md border border-input bg-background px-3 text-sm">
            <option value="">Select</option>{GRADES.map((g) => <option key={g}>{g}</option>)}
          </select>
        </div>
        {f.type === "visit" && <div><Label htmlFor="dt">Preferred visit date</Label><Input id="dt" type="date" value={f.preferred_date} onChange={set("preferred_date")} className="mt-1.5" /></div>}
      </div>
      <div><Label htmlFor="ms">Message</Label><Textarea id="ms" rows={4} value={f.message} onChange={set("message")} className="mt-1.5" /></div>
      {error && <p className="text-sm text-destructive">{error}</p>}
      <p className="text-xs text-muted-foreground">We use these details only to respond to your enquiry. See our <Link to="/privacy" className="underline">Privacy Policy</Link>.</p>
      <Button type="submit" size="lg" disabled={state === "sending"} className="w-full rounded-full">
        {state === "sending" && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}Send Enquiry
      </Button>
    </form>
  );
}