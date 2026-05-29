import { PawPrint } from "lucide-react";

export const Logo = ({ tone = "navy", className = "" }) => {
  const text = tone === "cream" ? "text-cream" : "text-navy";
  const mark = tone === "cream" ? "bg-cream/10 text-gold" : "bg-navy text-gold";
  return (
    <a href="#top" className={`group flex items-center gap-2.5 ${className}`}>
      <span className={`flex h-9 w-9 items-center justify-center rounded-full ${mark} transition-transform duration-300 group-hover:scale-105`}>
        <PawPrint className="h-4.5 w-4.5" strokeWidth={2.2} />
      </span>
      <span className={`font-display text-xl font-600 leading-none ${text}`}>
        Paws <span className="text-sage">&amp;</span> Miles
      </span>
    </a>
  );
};
