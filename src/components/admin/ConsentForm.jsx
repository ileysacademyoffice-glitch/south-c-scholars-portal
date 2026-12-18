import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const EMPTY = { learner_name: "", grade: "", guardian_name: "", date_signed: "", written_form_received: false, website: false, social_media: false, print: false, names_achievements_testimonials: false };
const BOXES = [["written_form_received", "Signed written form received"], ["website", "School website"], ["social_media", "Social media"], ["print", "Printed materials"], ["names_achievements_testimonials", "Names, achievements & testimonials"]];

export default function ConsentForm({ onSaved }) {
  const [f, setF] = useState(EMPTY);
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.type === "checkbox" ? e.target.checked : e.target.value });
  const save = async (e) => {
    e.preventDefault(); setBusy(true);
    const data = { ...f }; if (!data.date_signed) delete data.date_signed;
    const { error } = await supabase.from("MediaConsent").insert(data);
    if (error) { setBusy(false); alert(error.message); return; }
    setF(EMPTY); setBusy(false); onSaved();
  };
  return (
    <form onSubmit={save} className="mt-6 grid gap-3 rounded-xl border border-border bg-background p-5 md:grid-cols-4">
      <Input required placeholder="Learner name" value={f.learner_name} onChange={set("learner_name")} />
      <Input placeholder="Class" value={f.grade} onChange={set("grade")} />
      <Input required placeholder="Parent / guardian" value={f.guardian_name} onChange={set("guardian_name")} />
      <Input type="date" value={f.date_signed} onChange={set("date_signed")} />
      <div className="flex flex-wrap gap-5 text-sm md:col-span-4">
        {BOXES.map(([k, l]) => <label key={k} className="flex gap-2"><input type="checkbox" checked={f[k]} onChange={set(k)} />{l}</label>)}
      </div>
      <Button type="submit" disabled={busy} className="md:col-span-4">Save consent record</Button>
    </form>
  );
}