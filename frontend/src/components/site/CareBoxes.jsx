import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "./SectionHeading";
import { CARE_BOXES } from "@/data/content";

export const CareBoxes = () => {
  return (
    <section id="care-boxes" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
      <SectionHeading
        eyebrow="Our 5 Care Boxes"
        title="Choose Your Dog’s Care Routine"
        subtitle="Five simple care boxes built for clean paws, fresh homes, gentle grooming, and everyday dog care."
      />

      <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {CARE_BOXES.map((box, i) => {
          const Icon = box.icon;
          const isGold = box.accent === "gold";
          return (
            <motion.article
              key={box.name}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-soft"
            >
              <div className={`flex items-center gap-4 px-7 pt-7 ${isGold ? "" : ""}`}>
                <span
                  className={`flex h-12 w-12 items-center justify-center rounded-full ${
                    isGold ? "bg-gold/20 text-navy" : "bg-sage/15 text-sage-deep"
                  }`}
                >
                  <Icon className="h-5 w-5" strokeWidth={2} />
                </span>
                <h3 className="font-display text-xl text-navy">{box.name}</h3>
              </div>

              <div className="flex flex-1 flex-col px-7 pb-7 pt-5">
                <p className="text-sm leading-relaxed text-navy/70">{box.desc}</p>

                <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-navy/45">
                  Best for
                </p>
                <p className="mt-1 text-sm text-navy/70">{box.bestFor}</p>

                <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-navy/45">
                  What’s inside
                </p>
                <ul className="mt-2 space-y-1.5">
                  {box.inside.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-navy/70">
                      <Check className={`h-4 w-4 ${isGold ? "text-gold" : "text-sage"}`} strokeWidth={2.5} />
                      {item}
                    </li>
                  ))}
                </ul>

                <Button variant="outlineNavy" size="lg" className="mt-7 w-full">
                  Buy Once
                </Button>
              </div>
            </motion.article>
          );
        })}

        {/* Helper card filling the 6th grid cell */}
        <div className="flex h-full flex-col justify-center rounded-2xl border border-dashed border-navy/20 bg-gradient-sage p-8 text-cream shadow-card">
          <h3 className="font-display text-2xl leading-tight">Not sure which box?</h3>
          <p className="mt-3 text-sm leading-relaxed text-cream/85">
            Tell us about your dog’s lifestyle and we’ll match you to the
            right everyday care routine.
          </p>
          <Button asChild variant="outlineCream" size="lg" className="mt-auto w-full">
            <a href="#routine">Find Your Dog’s Routine</a>
          </Button>
        </div>
      </div>
    </section>
  );
};
