import SlideHeader from "@/components/site/uniform/SlideHeader";
import UniformGroup from "@/components/site/uniform/UniformGroup";
import Swatches from "@/components/site/uniform/Swatches";
import { CATEGORIES } from "@/lib/uniform";

// One class slide: the boys' and girls' uniforms garment by garment, then the colour swatches.
export default function GradeSlide({ grade }) {
  const category = CATEGORIES[grade.category];
  return (
    <article className="space-y-4 rounded-[2rem] bg-secondary p-3 md:p-4">
      <SlideHeader grade={grade} category={category} />
      <UniformGroup title="Boys' uniform" boards={category.boys} looks={category.looks} age={grade.age} />
      <UniformGroup title="Girls' uniform" boards={category.girls} age={grade.age} />
      <Swatches items={category.swatches} />
    </article>
  );
}