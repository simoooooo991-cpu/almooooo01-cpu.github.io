import { motion } from "framer-motion";
import { Compass, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export const FindRoutine = () => {
  return (
    <section id="routine" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
      <motion.div
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6 }}
        className="relative overflow-hidden rounded-[2rem] border border-border bg-gradient-cream px-7 py-14 text-center shadow-card sm:px-12 lg:py-20"
      >
        <div className="pointer-events-none absolute -left-16 top-0 h-60 w-60 rounded-full bg-sage/15 blur-3xl" />
        <div className="pointer-events-none absolute -right-16 bottom-0 h-60 w-60 rounded-full bg-gold/15 blur-3xl" />

        <span className="relative mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-sage/15 text-sage-deep">
          <Compass className="h-6 w-6" strokeWidth={2} />
        </span>
        <h2 className="relative mx-auto mt-6 max-w-2xl font-display text-3xl font-600 leading-tight text-navy sm:text-4xl">
          Not sure which box fits your dog?
        </h2>
        <p className="relative mx-auto mt-4 max-w-xl text-base leading-relaxed text-navy/70">
          Answer a few simple questions and find the care routine that matches
          your dog’s lifestyle.
        </p>
        <Button variant="hero" size="xl" className="relative mt-8">
          Find Your Dog’s Routine <ArrowRight className="h-4 w-4" />
        </Button>
      </motion.div>
    </section>
  );
};
