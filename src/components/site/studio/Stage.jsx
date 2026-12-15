import { Clapperboard, TriangleAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import ClipPlayer from "@/components/site/studio/ClipPlayer";
import GeneratingStage from "@/components/site/studio/GeneratingStage";

export default function Stage({ status, progress, clip, error, mode, onRetry, onReset }) {
  if (status === "working") return <GeneratingStage progress={progress} mode={mode} />;
  if (status === "ready" && clip) return <ClipPlayer clip={clip} onReset={onReset} />;

  if (status === "error") {
    return (
      <div className="flex min-h-[420px] flex-col items-center justify-center rounded-[1.75rem] border border-border bg-card p-8 text-center">
        <TriangleAlert className="h-9 w-9 text-primary" />
        <p className="mt-4 font-heading text-lg font-semibold text-navy">The clip did not finish</p>
        <p className="mt-2 max-w-sm text-sm text-muted-foreground">{error}</p>
        <Button onClick={onRetry} className="mt-5 h-11 rounded-full bg-navy px-5 text-navy-foreground hover:bg-navy/90">
          Try again
        </Button>
      </div>
    );
  }

  return (
    <div className="flex min-h-[420px] flex-col items-center justify-center rounded-[1.75rem] border border-dashed border-input bg-secondary/40 p-8 text-center">
      <Clapperboard className="h-10 w-10 text-navy/40" />
      <p className="mt-4 font-heading text-lg font-semibold text-navy">Your clip appears here</p>
      <p className="mt-2 max-w-sm text-sm text-muted-foreground">
        Describe a scene, choose a look, then generate. The finished clip plays here with a download button.
      </p>
    </div>
  );
}