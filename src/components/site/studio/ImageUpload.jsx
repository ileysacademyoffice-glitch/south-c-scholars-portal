import { useEffect, useRef, useState } from "react";
import { ImagePlus, X } from "lucide-react";
import { Image } from "@/components/ui/image";
import { Label } from "@/components/ui/label";

export default function ImageUpload({ file, onFile }) {
  const inputRef = useRef(null);
  const [preview, setPreview] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!file) {
      setPreview("");
      return undefined;
    }
    const url = URL.createObjectURL(file);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  const pick = (event) => {
    const next = event.target.files?.[0];
    event.target.value = "";
    if (!next) return;
    if (!/^image\/(png|jpe?g|webp)$/.test(next.type)) {
      setError("Choose a PNG, JPG or WebP image.");
      return;
    }
    if (next.size > 10 * 1024 * 1024) {
      setError("That image is larger than 10 MB.");
      return;
    }
    setError("");
    onFile(next);
  };

  return (
    <div>
      <Label htmlFor="clip-reference">
        Reference image <span className="font-normal text-muted-foreground">(optional)</span>
      </Label>
      <input
        id="clip-reference"
        ref={inputRef}
        type="file"
        accept="image/png,image/jpeg,image/webp"
        className="sr-only"
        onChange={pick}
      />
      {file ? (
        <div className="mt-2 flex items-center gap-3 rounded-xl border border-border bg-secondary/60 p-2">
          <Image src={preview} alt="Reference" className="h-14 w-14 rounded-lg object-cover" />
          <span className="min-w-0 flex-1 truncate text-sm text-foreground">{file.name}</span>
          <button
            type="button"
            onClick={() => onFile(null)}
            className="rounded-full p-2 text-muted-foreground transition-colors hover:bg-background hover:text-primary"
            aria-label="Remove image"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-input bg-background px-4 py-3 text-sm font-medium text-muted-foreground transition-colors hover:border-navy/40 hover:text-navy"
        >
          <ImagePlus className="h-4 w-4" />
          Add an image to animate
        </button>
      )}
      {error && <p className="mt-2 text-sm text-primary">{error}</p>}
    </div>
  );
}