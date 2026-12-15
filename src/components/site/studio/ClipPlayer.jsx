import { useState } from "react";
import { Download, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ClipPlayer({ clip, onReset }) {
  const [saving, setSaving] = useState(false);
  const vertical = clip.aspect === "9:16";

  const save = async () => {
    setSaving(true);
    try {
      const response = await fetch(clip.url);
      if (!response.ok) throw new Error("download failed");
      const blob = await response.blob();
      const href = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = href;
      link.download = "ileys-clip.mp4";
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(href), 5000);
    } catch {
      window.open(clip.url, "_blank", "noopener");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="rounded-[1.75rem] border border-border bg-card p-6 md:p-8">
      <div className="flex items-center justify-between gap-3">
        <h2 className="font-heading text-xl font-semibold text-navy">Your clip is ready</h2>
        {clip.mode === "demo" && (
          <span className="rounded-full bg-secondary px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
            Demo sample
          </span>
        )}
      </div>

      <div className="mt-4 flex justify-center">
        <video
          src={clip.url}
          controls
          autoPlay
          muted
          playsInline
          className={`w-full rounded-2xl bg-navy ${vertical ? "aspect-[9/16] max-w-[320px]" : "aspect-video"}`}
        />
      </div>

      <p className="mt-4 line-clamp-3 text-sm text-muted-foreground">{clip.prompt}</p>

      <div className="mt-5 flex flex-wrap gap-3">
        <Button
          onClick={save}
          disabled={saving}
          className="h-11 rounded-full bg-primary px-5 text-primary-foreground hover:bg-primary/90"
        >
          <Download className="mr-2 h-4 w-4" />
          {saving ? "Preparing…" : "Download MP4"}
        </Button>
        <Button onClick={onReset} variant="outline" className="h-11 rounded-full border-border px-5">
          <RotateCcw className="mr-2 h-4 w-4" />
          Generate another
        </Button>
      </div>
    </div>
  );
}