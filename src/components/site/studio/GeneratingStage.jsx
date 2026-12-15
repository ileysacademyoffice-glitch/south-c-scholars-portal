import { Progress } from "@/components/ui/progress";
import SampleCard from "@/components/site/studio/SampleCard";
import { SAMPLES } from "@/lib/video-studio";

const STEPS = ["Reading your scene", "Composing the shot", "Rendering frames", "Finishing the clip"];

const stepFor = (progress) => STEPS[Math.min(STEPS.length - 1, Math.floor((progress / 100) * STEPS.length))];

export default function GeneratingStage({ progress, mode }) {
  return (
    <div className="rounded-[1.75rem] border border-border bg-card p-6 md:p-8">
      <div className="flex items-baseline justify-between gap-4">
        <p className="font-heading text-lg font-semibold text-navy">{stepFor(progress)}</p>
        <span className="font-heading text-2xl font-semibold text-primary">{Math.round(progress)}%</span>
      </div>
      <Progress value={progress} className="mt-3 h-2" />
      <p className="mt-3 text-sm text-muted-foreground">
        {mode === "live"
          ? "A live render usually takes one to three minutes. Keep this page open."
          : "Demo mode: your sample clip appears in a few seconds."}
      </p>

      <div className="mt-8">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
          While you wait · example clips
        </p>
        <div className="mt-3 grid gap-4 sm:grid-cols-2">
          {SAMPLES.map((sample) => (
            <SampleCard key={sample.id} sample={sample} />
          ))}
        </div>
      </div>
    </div>
  );
}