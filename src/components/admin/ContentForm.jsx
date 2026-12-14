import { useState } from "react";
import { Loader2 } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const EMPTY = { kind: "news", title: "", subtitle: "", body: "", image_url: "", identifies_learner: false, consent_confirmed: false, wording_approved: false };

export default function ContentForm({ onSaved }) {
  const [f, setF] = useState(EMPTY);
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.type === "checkbox" ? e.target.checked : e.target.value });

  const upload = async (e) => {
    const file = e.target.files?.[0]; if (!file) return;
    setBusy(true);
    const { file_url } = await base44.integrations.Core.UploadPublicFile({ file });
    setF((p) => ({ ...p, image_url: file_url })); setBusy(false);
  };
  const save = async (e) => {
    e.preventDefault(); setBusy(true);
    await base44.entities.Content.create({ ...f, status: "draft" });
    setF(EMPTY); setBusy(false); onSaved();
  };

  return (
    <form onSubmit={save} className="mt-6 grid gap-3 rounded-xl border border-border bg-background p-5 md:grid-cols-2">
      <select value={f.kind} onChange={set("kind")} className="h-10 rounded-md border border-input bg-background px-3 text-sm">
        {["news", "staff", "achievement", "testimonial", "photo"].map((k) => <option key={k}>{k}</option>)}
      </select>
      <Input required placeholder="Title / name / caption" value={f.title} onChange={set("title")} />
      <Input placeholder="Role, attribution or summary (e.g. 'Parent, Grade 3' or anonymous)" value={f.subtitle} onChange={set("subtitle")} className="md:col-span-2" />
      <Textarea placeholder="Body text" value={f.body} onChange={set("body")} className="md:col-span-2" />
      <div className="flex items-center gap-3 md:col-span-2"><Input type="file" accept="image/*" onChange={upload} />{f.image_url && <span className="text-xs text-primary">Photo attached</span>}</div>
      <div className="flex flex-wrap gap-5 text-sm md:col-span-2">
        <label className="flex gap-2"><input type="checkbox" checked={f.identifies_learner} onChange={set("identifies_learner")} />Identifies a learner (face, name or story)</label>
        <label className="flex gap-2"><input type="checkbox" checked={f.consent_confirmed} onChange={set("consent_confirmed")} />Written website consent confirmed</label>
        <label className="flex gap-2"><input type="checkbox" checked={f.wording_approved} onChange={set("wording_approved")} />Exact wording approved</label>
      </div>
      <Button type="submit" disabled={busy} className="md:col-span-2">{busy && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}Save as draft</Button>
    </form>
  );
}