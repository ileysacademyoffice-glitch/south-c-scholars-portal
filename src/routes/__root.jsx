import { HeadContent, Outlet, Scripts, createRootRoute } from "@tanstack/react-router";
import { DefaultCatchBoundary } from "@/components/DefaultCatchBoundary";
import { NotFound } from "@/components/NotFound";
import { Toaster } from "@/components/ui/sonner";
import { AuthProvider } from "@/lib/AuthContext";
import { Base44Scripts } from "base44:document";
import appCss from "@/index.css?url";
import { ASSETS, SCHOOL } from "@/lib/school";

const FONTS = "https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400..700&family=Instrument+Serif:ital@0;1&family=Outfit:wght@400..700&display=swap";

// schema.org "School" data: what Google uses for the school's knowledge panel and local results.
const schoolJsonLd = () => ({
  "@context": "https://schema.org",
  "@type": "School",
  name: SCHOOL.name,
  alternateName: SCHOOL.short,
  slogan: SCHOOL.motto,
  description: "Integrated CBE and Islamic school in South C, Nairobi, from Play Group to Grade 8.",
  foundingDate: String(SCHOOL.established),
  logo: ASSETS.logo,
  image: ASSETS.campus,
  ...(SCHOOL.siteUrl ? { url: SCHOOL.siteUrl } : {}),
  telephone: SCHOOL.phones[0].tel,
  email: SCHOOL.email,
  address: { "@type": "PostalAddress", streetAddress: "Akiba 2 Estate", addressLocality: "South C, Nairobi", addressCountry: "KE" },
  openingHoursSpecification: [{ "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "08:00", closes: "16:00" }],
  sameAs: SCHOOL.social,
});

export const Route = createRootRoute({
  // Per-page <title>/meta come from each route's head(); this is the shared base.
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "ILEYS Academy Integrated School | South C, Nairobi" },
      { name: "description", content: "CBE and Islamic integrated school in South C, Nairobi. Excellence through Islam and Discipline." },
      { name: "theme-color", content: "#1C2A5F" },
      { property: "og:site_name", content: SCHOOL.name },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "en_KE" },
      { property: "og:image", content: ASSETS.logo },
      { name: "twitter:card", content: "summary" },
    ],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(schoolJsonLd()) }],
    // No icon link: the platform adds the app's logo when serving.
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: FONTS },
      { rel: "stylesheet", href: appCss },
    ],
  }),
  errorComponent: DefaultCatchBoundary,
  notFoundComponent: () => <NotFound />,
  shellComponent: RootDocument,
  component: RootComponent,
});

function RootComponent() {
  return (
    <AuthProvider>
      <Outlet />
      <Toaster />
    </AuthProvider>
  );
}

// The document. There is no index.html: the server renders <html> from here.
function RootDocument({ children }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      {/* data-react-root: the builder's preview bridge looks for #root and falls back to this. */}
      <body data-react-root="true">
        {children}
        <Base44Scripts />
        <Scripts />
      </body>
    </html>
  );
}