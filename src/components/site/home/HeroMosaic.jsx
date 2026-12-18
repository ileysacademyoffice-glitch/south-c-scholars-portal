import { BookOpen, Moon, ShieldCheck } from "lucide-react";
import Photo from "@/components/site/Photo";

const TILE = "flex min-w-0 flex-col justify-between break-words rounded-3xl p-3.5 sm:p-5";

// photo / secondPhoto: { src, alt, illustrative } from realOr() / the campus photo.
export default function HeroMosaic({ photo, secondPhoto }) {
  return (
    <div className="grid h-[420px] grid-cols-6 grid-rows-4 gap-3 sm:h-[520px] lg:col-span-7">
      <Photo
        src={photo.src}
        alt={photo.alt}
        illustrative={photo.illustrative}
        className="col-span-4 row-span-3 rounded-3xl"
      />
      <div className={`${TILE} col-span-2 row-span-2 bg-navy text-navy-foreground`}>
        <BookOpen className="h-6 w-6 text-accent" />
        <div>
          <p className="font-heading text-base font-semibold sm:text-2xl">Knowledge</p>
          <p className="mt-1 hidden text-sm text-navy-foreground/70 sm:block">The Kenyan CBE, Play Group to Grade 8</p>
        </div>
      </div>
      <div className={`${TILE} col-span-2 row-span-2 bg-accent text-accent-foreground`}>
        <Moon className="h-6 w-6" />
        <div>
          <p className="font-heading text-base font-semibold sm:text-2xl">Faith</p>
          <p className="mt-1 hidden text-sm text-accent-foreground/80 sm:block">Qur'an, Arabic and Islamic studies</p>
        </div>
      </div>
      <div className={`${TILE} col-span-2 bg-primary text-primary-foreground`}>
        <ShieldCheck className="h-5 w-5" />
        <p className="font-heading text-base font-semibold sm:text-lg">Discipline</p>
      </div>
      <Photo src={secondPhoto.src} alt={secondPhoto.alt} illustrative={secondPhoto.illustrative} className="col-span-2 rounded-3xl" />
    </div>
  );
}