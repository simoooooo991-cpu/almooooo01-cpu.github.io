import { PawPrint } from "lucide-react";
import { FOOTER_LINKS } from "@/data/content";

export const Footer = () => {
  return (
    <footer id="footer" className="bg-navy-deep text-cream">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_2fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-cream/10 text-gold">
                <PawPrint className="h-4.5 w-4.5" strokeWidth={2.2} />
              </span>
              <span className="font-display text-xl text-cream">
                Paws <span className="text-sage">&amp;</span> Miles
              </span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-cream/65">
              Premium dog care boxes for clean paws, fresh homes, gentle
              grooming, and simple everyday routines.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {Object.entries(FOOTER_LINKS).map(([group, links]) => (
              <div key={group}>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold/90">
                  {group}
                </p>
                <ul className="mt-4 space-y-2.5">
                  {links.map((link) => (
                    <li key={link}>
                      <a
                        href="#top"
                        className="text-sm text-cream/70 transition-colors hover:text-cream"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-cream/10 pt-7 text-xs text-cream/55 sm:flex-row">
          <p>© {new Date().getFullYear()} Paws &amp; Miles. All rights reserved.</p>
          <p>Gentle care routines for dogs and cleaner homes.</p>
        </div>
      </div>
    </footer>
  );
};
