import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { STYLE_IDS, sampleFor, styleById } from "@/lib/video-studio";

const signedIn = async (context) => {
  try {
    return await context.getBase44().auth.me();
  } catch {
    return null;
  }
};

// Live rendering needs an API key and a signed-in caller, so a public visitor
// can never spend the school's video credits.
const liveCaller = async (context) => {
  const { videoApiKey } = await import("@/lib/video-studio.server");
  if (!videoApiKey()) return null;
  const user = await signedIn(context);
  return user ? user : null;
};

export const getVideoStudio = createServerFn({ method: "GET" }).handler(async ({ context }) => {
  const { videoApiKey } = await import("@/lib/video-studio.server");
  const hasKey = Boolean(videoApiKey());
  const user = hasKey ? await signedIn(context) : null;
  return { mode: user ? "live" : "demo", needsSignIn: hasKey && !user };
});

export const startVideoClip = createServerFn({ method: "POST" })
  .validator(
    z.object({
      prompt: z.string().min(8).max(1200),
      style: z.enum(STYLE_IDS),
      aspect: z.enum(["16:9", "9:16"]),
      image_uri: z.string().max(400).optional().default(""),
    })
  )
  .handler(async ({ data, context }) => {
    const user = await liveCaller(context);
    if (!user) {
      return { mode: "demo", status: "ready", url: sampleFor(data.aspect).src };
    }

    const { submitClip } = await import("@/lib/video-studio.server");
    let imageUrl = null;
    if (data.image_uri) {
      const { signed_url } = await context
        .getBase44()
        .integrations.Core.CreateFileSignedUrl({ file_uri: data.image_uri, expires_in: 3600 });
      imageUrl = signed_url;
    }

    const prompt = `${data.prompt.trim().replace(/\.$/, "")}. ${styleById(data.style).prompt}.`;
    const job = await submitClip({ prompt, aspect: data.aspect, imageUrl });
    return { mode: "live", status: "pending", ...job };
  });

export const checkVideoClip = createServerFn({ method: "POST" })
  .validator(
    z.object({
      requestId: z.string().min(1).max(120),
      model: z.string().max(120).regex(/^fal-ai\/[a-z0-9\-\/]+$/),
    })
  )
  .handler(async ({ data, context }) => {
    const user = await liveCaller(context);
    if (!user) throw new Error("Sign in to check a live render.");
    const { pollClip } = await import("@/lib/video-studio.server");
    return pollClip(data);
  });