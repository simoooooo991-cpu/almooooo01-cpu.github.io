import { motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";
import { STEPS } from "@/data/content";

export const HowItWorks = () => {
  return (
    <section className="bg-muted/60 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="How It Works"
          title="A simple care routine in four steps"
          subtitle="From choosing your box to a calm delivery at your door."
        />

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="relative flex h-full flex-col rounded-2xl border border-border bg-card p-7 shadow-card"
            >
              <span className="font-display text-4xl text-gold">{step.num}</span>
              <h3 className="mt-3 font-display text-lg text-navy">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-navy/65">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
