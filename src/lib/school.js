export const SCHOOL = {
  name: "ILEYS Academy Integrated School",
  short: "ILEYS Academy",
  motto: "Excellence through Islam and Discipline",
  vision: "To transform the society through holistic quality education.",
  mission: "To develop responsible and engaged learners.",
  values: ["Love", "Responsibility", "Respect", "Unity", "Peace", "Dignity", "Patriotism", "Social Justice"],
  address: "Akiba 2 Estate, South C, Nairobi, Kenya",
  landmark: "Near Masjid Noor, South C",
  phones: [
    { label: "Primary", display: "+254 716 888 115", tel: "+254716888115" },
    { label: "Alternative", display: "+254 110 666 412", tel: "+254110666412" },
  ],
  whatsapp: "254716888115",
  email: "ileysacademy.office@gmail.com",
  officeHours: "Monday to Friday, 8:00 AM – 4:00 PM",
  schoolHours: "Monday to Friday, reporting 6:30 AM, dismissal 4:00 PM",
  mapQuery: "Masjid Noor, South C, Nairobi",
};

export const waLink = (text = "Assalamu alaikum, I would like to enquire about admission at ILEYS Academy.") =>
  `https://wa.me/${SCHOOL.whatsapp}?text=${encodeURIComponent(text)}`;

export const NAV = [
  { to: "/about", label: "About" },
  { to: "/academics", label: "Academics" },
  { to: "/admissions", label: "Admissions" },
  { to: "/campus-life", label: "Campus Life" },
  { to: "/news", label: "News" },
  { to: "/contact", label: "Contact" },
];