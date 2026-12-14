import CImg from "@/components/concepts/CImg";
import { AI } from "@/lib/concepts";

const h = "font-c-head font-extrabold uppercase leading-[0.95] c-condensed";

export default function ProgrammesB() {
  return (
    <section className="bg-c-paper py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <h2 className={`${h} text-[clamp(2.6rem,6vw,5rem)] text-c-navy`}>
            Two curricula.<br /><span className="text-c-red">One school day.</span>
          </h2>
          <p className="max-w-sm leading-relaxed text-c-muted">The Kenyan CBC and a full Islamic studies programme, taught side by side at every level.</p>
        </div>
        <div className="mt-12 grid gap-3 md:grid-cols-4">
          <div className="bg-c-navy p-7 text-c-paper md:col-span-2 md:p-9">
            <span className={`${h} text-5xl text-c-gold`}>01</span>
            <h3 className={`${h} mt-6 text-3xl`}>Competency-Based Curriculum</h3>
            <p className="mt-3 text-sm leading-relaxed text-c-paper/75">
              English, Kiswahili, Mathematics, Science and Technology, Social Studies, Creative Arts and more, from Play Group to Grade 8.
            </p>
          </div>
          <div className="relative min-h-[320px] md:col-span-2 md:row-span-2">
            <CImg src={AI.classroom} alt="Illustration of pupils learning together with their teacher" ai fill />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-c-navy/90 to-transparent p-7 pt-20">
              <p className={`${h} text-3xl text-c-paper`}>Learning by doing</p>
            </div>
          </div>
          <div className="bg-c-red p-7 text-c-paper">
            <span className={`${h} text-4xl`}>02</span>
            <h3 className={`${h} mt-5 text-2xl`}>Islamic Education</h3>
            <p className="mt-2 text-sm text-c-paper/85">Qur'an, Tajweed, Arabic, Fiqh, Seerah and Tarbiyah.</p>
          </div>
          <div className="bg-c-surface p-7">
            <span className={`${h} text-4xl text-c-navy`}>03</span>
            <h3 className={`${h} mt-5 text-2xl text-c-navy`}>Character & leadership</h3>
            <p className="mt-2 text-sm text-c-muted">Discipline, good manners and elected student roles.</p>
          </div>
        </div>
      </div>
    </section>
  );
}