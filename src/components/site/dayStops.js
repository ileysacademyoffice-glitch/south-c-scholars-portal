import { ILLUSTRATIVE, featured } from "@/lib/imagery";
import { ASSETS } from "@/lib/school";

// One school day, told in stops. Photos of learners come from the published photos,
// so a stop whose photo is unpublished falls back or drops out.
export function buildDay(photos) {
  const quran = featured(photos, "quranClass");
  const trip = featured(photos, "trip");

  const stops = [
    {
      time: "6:30 AM",
      title: "The gate opens, and the Qur'an begins",
      text: "Learners arrive as the gate opens. Bags down, scarves straightened, and the first lesson is always the Qur'an: a teacher at the board, Tajweed rules on the wall, every voice following the same ayah. Islamic education here is not an add-on. It starts the day.",
      image: quran?.image_url ?? ILLUSTRATIVE.madrasa,
      alt: quran ? "An ILEYS Academy teacher leading a Qur'an lesson at the whiteboard" : "Illustration of children reading at wooden stands in a madrasa",
      illustrative: !quran,
    },
    {
      time: "9:00 AM",
      title: "Then the CBC takes over",
      text: "By nine the room turns to the Kenyan curriculum: mathematics, English, Kiswahili, science. Practical work builds real competencies, and learners are assessed on what they can do, not only on what they can repeat.",
      image: ILLUSTRATIVE.lab,
      alt: "Illustration of pupils using a microscope in a science lab",
      illustrative: true,
    },
    trip && {
      time: "1:00 PM",
      title: "Learning that leaves the compound",
      text: "Some afternoons the classroom travels. On this one, learners stood on the steps of the National Assembly in Nairobi: the country they read about in Social Studies, in front of them, in stone.",
      image: trip.image_url,
      alt: "ILEYS Academy learners and teachers on the steps of the National Assembly",
    },
    {
      time: "4:00 PM",
      title: "The yellow bus home",
      text: "At four the yellow bus fills with bags and laughter and drops learners across South C. Same faces tomorrow morning, one lesson further along.",
      image: ASSETS.bus,
      alt: "Learners boarding the yellow ILEYS Academy school bus",
    },
  ].filter(Boolean);

  const finale = featured(photos, "gradRed") ?? featured(photos, "kgCake");
  return { stops, finale };
}