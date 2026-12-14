import { MessageCircle } from "lucide-react";
import { waLink } from "@/lib/school";

export default function WhatsAppFab() {
  return (
    <a href={waLink()} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-accent text-accent-foreground shadow-lg transition-transform hover:scale-105">
      <MessageCircle className="h-6 w-6" />
    </a>
  );
}