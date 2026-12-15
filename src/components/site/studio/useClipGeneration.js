import { useCallback, useEffect, useRef, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { base44 } from "@/api/base44Client";
import { getVideoStudio, startVideoClip, checkVideoClip } from "@/lib/video-studio-fns";

const DEMO_MS = 6000;
const POLL_MS = 5000;
const MAX_POLLS = 36;

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export default function useClipGeneration() {
  const [mode, setMode] = useState("demo");
  const [needsSignIn, setNeedsSignIn] = useState(false);
  const [status, setStatus] = useState("idle"); // idle | working | ready | error
  const [progress, setProgress] = useState(0);
  const [clip, setClip] = useState(null);
  const [error, setError] = useState("");
  const runRef = useRef(0);

  const studio = useServerFn(getVideoStudio);
  const start = useServerFn(startVideoClip);
  const check = useServerFn(checkVideoClip);

  useEffect(() => {
    let alive = true;
    studio()
      .then((result) => {
        if (!alive) return;
        setMode(result.mode);
        setNeedsSignIn(result.needsSignIn);
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, [studio]);

  // Progress creeps toward the ceiling while a render runs.
  useEffect(() => {
    if (status !== "working") return undefined;
    const rate = mode === "live" ? 0.015 : 0.09;
    const id = setInterval(() => {
      setProgress((value) => (value >= 95 ? value : value + Math.max(0.6, (95 - value) * rate)));
    }, 220);
    return () => clearInterval(id);
  }, [status, mode]);

  const generate = useCallback(
    async ({ prompt, style, aspect, file }) => {
      const run = ++runRef.current;
      setStatus("working");
      setProgress(3);
      setError("");
      setClip(null);

      try {
        let image_uri = "";
        if (file && mode === "live") {
          const uploaded = await base44.integrations.Core.UploadPrivateFile({ file });
          image_uri = uploaded.file_uri;
        }

        const started = await start({ data: { prompt, style, aspect, image_uri } });
        if (run !== runRef.current) return;

        if (started.mode === "demo") {
          await sleep(DEMO_MS);
          if (run !== runRef.current) return;
          setProgress(100);
          setClip({ url: started.url, mode: "demo", aspect, prompt });
          setStatus("ready");
          return;
        }

        for (let i = 0; i < MAX_POLLS; i++) {
          await sleep(POLL_MS);
          if (run !== runRef.current) return;
          const result = await check({ data: { requestId: started.requestId, model: started.model } });
          if (run !== runRef.current) return;
          if (result.status === "ready") {
            setProgress(100);
            setClip({ url: result.url, mode: "live", aspect, prompt });
            setStatus("ready");
            return;
          }
          if (result.status === "failed") throw new Error(result.message || "The render failed.");
        }
        throw new Error("The render is taking longer than expected. Please try again.");
      } catch (err) {
        if (run !== runRef.current) return;
        setError(err?.message || "Something went wrong. Please try again.");
        setStatus("error");
      }
    },
    [mode, start, check]
  );

  const reset = useCallback(() => {
    runRef.current += 1;
    setStatus("idle");
    setProgress(0);
    setClip(null);
    setError("");
  }, []);

  return { mode, needsSignIn, status, progress, clip, error, generate, reset };
}