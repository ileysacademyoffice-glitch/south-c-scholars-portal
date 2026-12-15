import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireUser } from "@/lib/auth-middleware";
import { CLIP_SECONDS, STYLE_IDS, styleById } from "@/lib/video-studio";

const signedIn = (context) =>
  context
    .getBase44()
    .auth.me()
    .catch((error) => {
      if (error?.status === 401 || error?.status === 403) return null;
      throw error;
    });

// A signed-in visitor renders a fresh clip; everyone else is shown an example clip,
// so a public visitor can never spend the school's integration credits.
export const getVideoStudio = createServerFn({ method: "GET" }).handler(async ({ context }) => {
  const user = await signedIn(context);
  return { mode: user ? "live" : "demo", needsSignIn: !user };
});

export const generateVideoClip = createServerFn({ method: "POST" })
  .middleware([requireUser])
  .validator(
    z.object({
      prompt: z.string().min(8).max(1200),
      style: z.enum(STYLE_IDS),
      aspect: z.enum(["16:9", "9:16"]),
    })
  )
  .handler(async ({ data, context }) => {
    const prompt = `${data.prompt.trim().replace(/\.$/, "")}. ${styleById(data.style).prompt}.`;
    const result = await context.getBase44().asServiceRole.integrations.Core.GenerateVideo({
      prompt,
      aspect_ratio: data.aspect,
      duration: CLIP_SECONDS,
      generate_audio: false,
    });
    return { url: result.url };
  });