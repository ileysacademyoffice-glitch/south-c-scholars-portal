import { secrets } from "base44:runtime";

// Fal.ai queue API. Swap these slugs for any other Fal video model (Kling, Luma,
// Veo 3 and so on) without touching the rest of the app.
const QUEUE = "https://queue.fal.run";
const MODEL = {
  text: "fal-ai/veo3/fast",
  image: "fal-ai/veo3/fast/image-to-video",
};

export const videoApiKey = () => secrets.get("VIDEO_API_KEY") || null;

const auth = (key) => ({ Authorization: `Key ${key}` });

export async function submitClip({ prompt, aspect, imageUrl }) {
  const key = videoApiKey();
  if (!key) throw new Error("No video API key is set.");

  const model = imageUrl ? MODEL.image : MODEL.text;
  const body = imageUrl
    ? { prompt, image_url: imageUrl, aspect_ratio: aspect }
    : { prompt, aspect_ratio: aspect };

  const res = await fetch(`${QUEUE}/${model}`, {
    method: "POST",
    headers: { ...auth(key), "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error(`The video service refused the request (${res.status}).`);

  const data = await res.json();
  if (!data?.request_id) throw new Error("The video service returned no job id.");
  return { requestId: data.request_id, model };
}

export async function pollClip({ model, requestId }) {
  const key = videoApiKey();
  if (!key) throw new Error("No video API key is set.");

  // Fal's request status lives under the model's base path.
  const base = model.split("/").slice(0, 2).join("/");

  const statusRes = await fetch(`${QUEUE}/${base}/requests/${requestId}/status`, { headers: auth(key) });
  if (!statusRes.ok) throw new Error(`Could not check the render (${statusRes.status}).`);
  const state = await statusRes.json();

  if (state?.status === "FAILED" || state?.status === "ERROR" || state?.error) {
    return { status: "failed", message: "The video service could not render this scene." };
  }
  if (state?.status !== "COMPLETED") return { status: "pending" };

  const res = await fetch(`${QUEUE}/${base}/requests/${requestId}`, { headers: auth(key) });
  if (!res.ok) throw new Error(`Could not fetch the clip (${res.status}).`);
  const data = await res.json();
  const url = data?.video?.url;
  if (!url) throw new Error("The video service returned no clip.");
  return { status: "ready", url };
}