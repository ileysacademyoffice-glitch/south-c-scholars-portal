import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import AspectToggle from "@/components/site/studio/AspectToggle";
import StylePicker from "@/components/site/studio/StylePicker";
import { PROMPT_MIN } from "@/lib/video-studio";

export default function PromptForm({
  prompt,
  onPrompt,
  style,
  onStyle,
  aspect,
  onAspect,
  mode,
  needsSignIn,
  busy,
  onGenerate,
}) {
  const [error, setError] = useState("");

  const submit = (event) => {
    event.preventDefault();
    if (prompt.trim().length < PROMPT_MIN) {
      setError("Describe the scene in a few more words.");
      return;
    }
    setError("");
    onGenerate();
  };

  return (
    <form onSubmit={submit} className="rounded-[1.75rem] border border-border bg-card p-6 md:p-8">
      <div className="flex items-center justify-between gap-3">
        <h2 className="font-heading text-xl font-semibold text-navy">Your scene</h2>
        <span
          className={`rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] ${
            mode === "live" ? "bg-accent/15 text-accent" : "bg-secondary text-muted-foreground"
          }`}
        >
          {mode === "live" ? "Live" : "Demo"}
        </span>
      </div>
      <p className="mt-1 text-sm text-muted-foreground">
        {mode === "live"
          ? "Your scene is rendered as a new clip, about 30 integration credits each."
          : "You will get one of the example clips. Sign in to render your own."}
      </p>
      {needsSignIn && (
        <p className="mt-2 text-sm text-primary">
          <Link to="/login" className="underline underline-offset-2">Sign in</Link> to render a new clip of your own.
        </p>
      )}

      <div className="mt-6 space-y-2">
        <Label htmlFor="clip-scene">Describe the scene</Label>
        <Textarea
          id="clip-scene"
          rows={5}
          maxLength={1200}
          value={prompt}
          onChange={(event) => onPrompt(event.target.value)}
          placeholder="A slow push in on pupils reading in the school library, warm afternoon light, focus on hands and books."
          className="resize-none"
        />
        <p className="text-right text-xs text-muted-foreground">{prompt.length}/1200</p>
      </div>

      <div className="mt-6 space-y-2">
        <StylePicker value={style} onChange={onStyle} />
      </div>

      <div className="mt-6">
        <AspectToggle value={aspect} onChange={onAspect} />
      </div>

      {error && <p className="mt-4 text-sm text-primary">{error}</p>}

      <Button
        type="submit"
        disabled={busy}
        className="mt-6 h-12 w-full rounded-full bg-primary text-primary-foreground hover:bg-primary/90"
      >
        <Sparkles className="mr-2 h-4 w-4" />
        {busy ? "Rendering…" : "Generate video"}
      </Button>
      <p className="mt-3 text-center text-xs text-muted-foreground">
        A six-second clip, about a minute to render.
      </p>
    </form>
  );
}