import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireUser } from "@/lib/auth-middleware";
import { STYLE_IDS } from "@/lib/video-studio";

// Supabase has no video-generation service, so the studio always shows its example clips.
export const getVideoStudio = createServerFn({ method: "GET" }).handler(async () => ({ mode: "demo", needsSignIn: false }));

export const generateVideoClip = createServerFn({ method: "POST" })
  .middleware([requireUser])
  .validator(
    z.object({
      prompt: z.string().min(8).max(1200),
      style: z.enum(STYLE_IDS),
      aspect: z.enum(["16:9", "9:16"]),
    })
  )
  .handler(async () => {
    throw new Error("Video generation is not available.");
  });
