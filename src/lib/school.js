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
  whatsapp: "254110666412",
  email: "ileysacademy.office@gmail.com",
  officeHours: "Monday to Friday, 8:00 AM – 4:00 PM",
  schoolHours: "Monday to Friday, reporting 6:30 AM, dismissal 4:00 PM",
  mapQuery: "Masjid Noor, South C, Nairobi",
  established: 2024,
};

const F = "https://base44.app/api/apps/6b1f9ca238d4f4f060edd905/files/mp/public/6b1f9ca238d4f4f060edd905/";
export const ASSETS = {
  logo: F + "be0b3b1081128202de3615db35363782_logo.jpeg",
  campus: F + "6c27b597ed9322d28ce6f0984ac38353_campus.jpeg",
  bus: F + "190cc70d97752f35b4905fe3bc3d1d87_bus.jpeg",
  corridor: F + "d51159d43879bbe60498f628bc340572_corridor.jpeg",
  director: F + "340b9c03e5a0acb4e097a1af6b1fb0c8_director.jpeg",
  principal: F + "9bbe2435d2c2000380c07b56614f78a8_principal.jpeg",
  brochure: F + "5836cb8b2f5bacc1503045a72ec36ac2_ILEYS_Academy_Brochure_2026.pdf",
};

export const LEADERS = [
  { name: "Dr Ilyas Sheikh", role: "Director", photo: ASSETS.director },
  { name: "Mr Evans Mwembe", role: "Principal", photo: ASSETS.principal },
];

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