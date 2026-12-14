import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import GradeNav from "@/components/site/uniform/GradeNav";
import GradeSlide from "@/components/site/uniform/GradeSlide";
import SlideArrows from "@/components/site/uniform/SlideArrows";
import { GRADES } from "@/lib/uniform";

const N = GRADES.length;
const SLIDE = {
  enter: (dir) => ({ opacity: 0, x: 48 * dir }),
  center: { opacity: 1, x: 0 },
  exit: (dir) => ({ opacity: 0, x: -48 * dir }),
};

// Class-by-class carousel: pick a class, use the arrows or swipe. Only the open slide renders.
export default function GradeCarousel() {
  const [[index, dir], setSlide] = useState([0, 1]);
  const top = useRef(null);
  const go = (to) => setSlide(([i]) => [(to + N) % N, to > i ? 1 : -1]);
  const goFromBottom = (to) => {
    go(to);
    top.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  const grade = GRADES[index];
  const prev = GRADES[(index - 1 + N) % N];
  const next = GRADES[(index + 1) % N];

  return (
    <div ref={top} className="scroll-mt-28 space-y-4">
      <GradeNav index={index} onSelect={go} />
      <div className="overflow-hidden [&_img]:pointer-events-none">
        <AnimatePresence mode="wait" initial={false} custom={dir}>
          <motion.div
            key={grade.id}
            custom={dir}
            variants={SLIDE}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.28, ease: "easeOut" }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.12}
            onDragEnd={(_, info) => {
              if (info.offset.x < -90) go(index + 1);
              else if (info.offset.x > 90) go(index - 1);
            }}
          >
            <GradeSlide grade={grade} />
          </motion.div>
        </AnimatePresence>
      </div>
      <SlideArrows labelled prev={prev} next={next} onPrev={() => goFromBottom(index - 1)} onNext={() => goFromBottom(index + 1)} />
    </div>
  );
}