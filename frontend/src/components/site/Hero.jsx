import { motion } from "framer-motion";
import { PawPrint, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { HeroScene } from "./HeroScene";

export const Hero = () => {
  return (
    <section id="top" className="relative overflow-hidden bg-gradient-cream">
      {/* soft decorative glows */}
      <div className="pointer-events-none absolute -right-32 -top-24 h-96 w-96 rounded-full bg-gold/20 blur-3xl" />
      <div className="pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-sage/15 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 pt-14 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:pb-28 lg:pt-24">
        {/* Copy */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-center lg:text-left"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-navy/10 bg-card px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-navy/70 shadow-card">
            <PawPrint className="h-3.5 w-3.5 text-sage" strokeWidth={2.4} />
            Premium Dog Care Boxes
          </span>

          <h1 className="mt-6 font-display text-4xl font-600 leading-[1.08] text-navy sm:text-5xl lg:text-6xl">
            Care That Fits
            <br className="hidden sm:block" /> Your Dog’s Life.
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-navy/70 sm:text-lg lg:mx-0">
            Premium dog care boxes for clean paws, fresh homes, gentle grooming,
            and simple everyday routines.
          </p>

          <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row lg:justify-start">
            <Button asChild variant="hero" size="xl">
              <a href="#care-boxes">
                Shop Care Boxes <ArrowRight className="h-4 w-4" />
              </a>
            </Button>
            <Button asChild variant="outlineNavy" size="xl">
              <a href="#routine">Find Your Dog’s Routine</a>
            </Button>
          </div>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-x-7 gap-y-3 text-sm text-navy/60 lg:justify-start">
            <span className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-sage" /> Thoughtfully curated</span>
            <span className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-gold" /> Gentle everyday care</span>
            <span className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-navy" /> Cleaner homes</span>
          </div>
        </motion.div>

        {/* Cinematic 3D brand scene */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <HeroScene />
        </motion.div>
      </div>
    </section>
  );
};
