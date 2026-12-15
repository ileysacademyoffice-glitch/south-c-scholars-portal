import { useState } from "react";
import PromptForm from "@/components/site/studio/PromptForm";
import Stage from "@/components/site/studio/Stage";
import useClipGeneration from "@/components/site/studio/useClipGeneration";
import { STYLES } from "@/lib/video-studio";

export default function VideoStudio() {
  const [prompt, setPrompt] = useState("");
  const [style, setStyle] = useState(STYLES[0].id);
  const [aspect, setAspect] = useState("16:9");
  const [file, setFile] = useState(null);
  const generation = useClipGeneration();

  const generate = () => generation.generate({ prompt, style, aspect, file });

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <PromptForm
          prompt={prompt}
          onPrompt={setPrompt}
          style={style}
          onStyle={setStyle}
          aspect={aspect}
          onAspect={setAspect}
          file={file}
          onFile={setFile}
          mode={generation.mode}
          needsSignIn={generation.needsSignIn}
          busy={generation.status === "working"}
          onGenerate={generate}
        />
      </div>
      <div className="lg:col-span-7">
        <Stage
          status={generation.status}
          progress={generation.progress}
          clip={generation.clip}
          error={generation.error}
          mode={generation.mode}
          onRetry={generate}
          onReset={generation.reset}
        />
      </div>
    </div>
  );
}