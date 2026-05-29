import { PawPrint } from "lucide-react";

export const AnnouncementBar = () => {
  return (
    <div className="w-full bg-navy text-cream">
      <div className="mx-auto flex max-w-7xl items-center justify-center gap-2 px-5 py-2.5 text-center">
        <PawPrint className="hidden h-3.5 w-3.5 text-gold sm:block" strokeWidth={2.2} />
        <p className="text-xs font-medium tracking-wide sm:text-sm">
          Gentle care routines for dogs and cleaner homes.
        </p>
        <PawPrint className="hidden h-3.5 w-3.5 text-gold sm:block" strokeWidth={2.2} />
      </div>
    </div>
  );
};
