import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { STYLES, styleById } from "@/lib/video-studio";

export default function StylePicker({ value, onChange }) {
  return (
    <>
      <Label htmlFor="clip-style">Style and lighting</Label>
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger id="clip-style" className="h-11 rounded-xl">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {STYLES.map((style) => (
            <SelectItem key={style.id} value={style.id}>
              {style.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <p className="text-xs text-muted-foreground">{styleById(value).note}</p>
    </>
  );
}