import { useState } from "react";
import { Menu, X } from "lucide-react";
import { NAV_ANCHORS } from "@/lib/concepts";

export default function MobileMenu({ buttonClass, panelClass, linkClass }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        className={buttonClass}
      >
        {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>
      {open && (
        <nav className={`absolute inset-x-0 top-full z-40 ${panelClass}`}>
          {NAV_ANCHORS.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)} className={`block ${linkClass}`}>
              {label}
            </a>
          ))}
        </nav>
      )}
    </div>
  );
}