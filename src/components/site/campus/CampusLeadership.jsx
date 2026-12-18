import Eyebrow from "@/components/site/Eyebrow";
import Photo from "@/components/site/Photo";

const ROLES = ["School President", "Student Senators", "Class Captains", "Class Secretaries", "Islamic Department Representatives"];
const DOTS = ["bg-navy", "bg-primary", "bg-accent"];

export default function CampusLeadership({ photo }) {
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 md:grid-cols-12 md:gap-8 md:px-8 md:py-24">
      <div className={photo ? "md:col-span-6" : "md:col-span-12"}>
        <Eyebrow>Student leadership</Eyebrow>
        <h2 className="mt-2 font-heading text-[clamp(1.8rem,3.5vw,2.75rem)] font-semibold leading-[1.08] text-navy">Learners who lead learners</h2>
        <p className="mt-4 leading-relaxed text-muted-foreground">
          Learners build confidence, communication and responsibility through elected roles across the school.
        </p>
        <ul className="mt-6 flex flex-wrap gap-2.5">
          {ROLES.map((r, i) => (
            <li key={r} className="flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-medium">
              <span className={`h-2 w-2 rounded-full ${DOTS[i % 3]}`} />
              {r}
            </li>
          ))}
        </ul>
      </div>
      {photo && (
        <figure className="md:col-span-6">
          <Photo src={photo.image_url} alt={photo.alt_text || photo.title} className="aspect-[4/5] rounded-[2rem]" />
          <figcaption className="mt-3 text-sm text-muted-foreground">{photo.title}</figcaption>
        </figure>
      )}
    </section>
  );
}