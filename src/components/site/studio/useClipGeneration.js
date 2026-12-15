import { useCallback, useEffect, useRef, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { generateVideoClip, getVideoStudio } from "@/lib/video-studio-fns";
import { sampleFor } from "@/lib/video-studio";

const DEMO_MS = 6000;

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
  const render = useServerFn(generateVideoClip);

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
    async ({ prompt, style, aspect }) => {
      const run = ++runRef.current;
      setStatus("working");
      setProgress(3);
      setError("");
      setClip(null);

      try {
        if (mode !== "live") {
          await sleep(DEMO_MS);
          if (run !== runRef.current) return;
          setProgress(100);
          setClip({ url: sampleFor(aspect).src, mode: "demo", aspect, prompt });
          setStatus("ready");
          return;
        }

        const result = await render({ data: { prompt, style, aspect } });
        if (run !== runRef.current) return;
        setProgress(100);
        setClip({ url: result.url, mode: "live", aspect, prompt });
        setStatus("ready");
      } catch (err) {
        if (run !== runRef.current) return;
        setError(
          err?.status === 401
            ? "Sign in again to render a clip."
            : err?.message || "Something went wrong. Please try again."
        );
        setStatus("error");
      }
    },
    [mode, render]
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