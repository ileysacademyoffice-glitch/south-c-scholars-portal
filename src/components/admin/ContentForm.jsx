import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";
import { supabase, MEDIA_BUCKET } from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { consentUsable } from "@/components/admin/publishRules";
import { SLOTS } from "@/lib/imagery";

const EMPTY = { kind: "news", title: "", subtitle: "", body: "", image_url: "", alt_text: "", slot: "", identifies_learner: false, consent_id: "", wording_approved: false };

// preset: { slot } opens the form ready to add a photo for that slot (the parent remounts it with a new key).
export default function ContentForm({ onSaved, preset }) {
  const [f, setF] = useState(() => (preset ? { ...EMPTY, kind: "photo", slot: preset.slot, identifies_learner: true } : EMPTY));
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.type === "checkbox" ? e.target.checked : e.target.value });
  // Photos are assumed to show a child until the admin says otherwise, so consent is the default path.
  const setKind = (e) => setF({ ...f, kind: e.target.value, slot: e.target.value === "photo" ? f.slot : "", identifies_learner: e.target.value === "photo" ? true : f.identifies_learner });

  // The signed consent records a learner item can be linked to.
  const { data: consents } = useQuery({
    queryKey: ["consent-options"],
    queryFn: async () => {
      const { data, error } = await supabase.from("MediaConsent").select("id, learner_name, grade, website, withdrawn, written_form_received").order("learner_name");
      if (error) throw error;
      return data;
    },
  });
  const usable = (consents ?? []).filter(consentUsable);

  const upload = async (e) => {
    const file = e.target.files?.[0]; if (!file) return;
    setBusy(true);
    const ext = (file.name.split(".").pop() || "jpg").toLowerCase().replace(/[^a-z0-9]/g, "");
    const path = `content/${crypto.randomUUID()}.${ext}`;
    const { error } = await supabase.storage.from(MEDIA_BUCKET).upload(path, file, { contentType: file.type });
    if (error) { setBusy(false); alert(error.message); return; }
    const { data } = supabase.storage.from(MEDIA_BUCKET).getPublicUrl(path);
    setF((p) => ({ ...p, image_url: data.publicUrl })); setBusy(false);
  };
  const save = async (e) => {
    e.preventDefault();
    if (f.identifies_learner && !f.consent_id) { alert("Choose the learner's consent record, or untick \"Identifies a learner\"."); return; }
    setBusy(true);
    const { error } = await supabase.from("Content").insert({
      ...f,
      consent_id: f.identifies_learner ? f.consent_id : null,
      slot: f.kind === "photo" && f.slot ? f.slot : null,
      consent_confirmed: f.identifies_learner && Boolean(f.consent_id),
      status: "draft",
    });
    if (error) { setBusy(false); alert(error.message); return; }
    setF(EMPTY); setBusy(false); onSaved();
  };

  return (
    <form onSubmit={save} className="mt-6 grid gap-3 rounded-xl border border-border bg-background p-5 md:grid-cols-2">
      <select value={f.kind} onChange={setKind} className="h-10 rounded-md border border-input bg-background px-3 text-sm">
        {["news", "staff", "achievement", "testimonial", "photo"].map((k) => <option key={k}>{k}</option>)}
      </select>
      <Input required placeholder="Title / name / caption" value={f.title} onChange={set("title")} />
      <Input placeholder="Role, attribution or summary (e.g. 'Parent, Grade 3' or anonymous)" value={f.subtitle} onChange={set("subtitle")} className="md:col-span-2" />
      <Textarea placeholder="Body text" value={f.body} onChange={set("body")} className="md:col-span-2" />
      <div className="flex items-center gap-3 md:col-span-2"><Input type="file" accept="image/*" onChange={upload} />{f.image_url && <span className="text-xs text-primary">Photo attached</span>}</div>
      {f.image_url && (
        <Input placeholder="Alt text: describe the photo for screen readers and Google (e.g. 'Grade 3 pupils reading in the library')" value={f.alt_text} onChange={set("alt_text")} className="md:col-span-2" />
      )}
      {f.kind === "photo" && (
        <select value={f.slot} onChange={set("slot")} className="h-10 rounded-md border border-input bg-background px-3 text-sm md:col-span-2">
          <option value="">Photo slot: gallery only (not placed on a page)</option>
          {SLOTS.map(([id, label]) => <option key={id} value={id}>{label}</option>)}
        </select>
      )}
      <div className="flex flex-wrap gap-5 text-sm md:col-span-2">
        <label className="flex gap-2"><input type="checkbox" checked={f.identifies_learner} onChange={set("identifies_learner")} />Identifies a learner (any child's face, name or story)</label>
        <label className="flex gap-2"><input type="checkbox" checked={f.wording_approved} onChange={set("wording_approved")} />Exact wording approved</label>
      </div>
      {f.identifies_learner && (
        <div className="md:col-span-2">
          <select required value={f.consent_id} onChange={set("consent_id")} className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm">
            <option value="">Select the learner's signed consent record…</option>
            {usable.map((r) => <option key={r.id} value={r.id}>{r.learner_name}{r.grade ? ` (${r.grade})` : ""}</option>)}
          </select>
          {consents && !usable.length && <p className="mt-2 text-xs text-destructive">No usable consent records yet. Add one under Media consents first (signed form received and website consent given).</p>}
        </div>
      )}
      <Button type="submit" disabled={busy} className="md:col-span-2">{busy && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}Save as draft</Button>
    </form>
  );
}
