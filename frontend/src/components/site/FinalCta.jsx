import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export const FinalCta = () => {
  return (
    <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
      <motion.div
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6 }}
        className="relative overflow-hidden rounded-[2rem] bg-gradient-navy px-7 py-16 text-center shadow-soft sm:px-12 lg:py-20"
      >
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gold/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-sage/20 blur-3xl" />

        <h2 className="relative mx-auto max-w-2xl font-display text-3xl font-600 leading-tight text-cream sm:text-4xl lg:text-5xl">
          Start with one simple care routine.
        </h2>
        <p className="relative mx-auto mt-5 max-w-xl text-base leading-relaxed text-cream/80">
          Explore care boxes, choose your plan, and build a cleaner everyday
          routine for your dog and home.
        </p>
        <Button asChild variant="gold" size="xl" className="relative mt-8">
          <a href="#care-boxes">
            Shop Care Boxes <ArrowRight className="h-4 w-4" />
          </a>
        </Button>
      </motion.div>
    </section>
  );
};
