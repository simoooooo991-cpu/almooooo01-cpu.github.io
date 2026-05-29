import { motion } from "framer-motion";
import { BENEFITS } from "@/data/content";

export const TrustBar = () => {
  return (
    <section className="relative z-10 mx-auto -mt-6 max-w-7xl px-5 sm:px-8 lg:-mt-12">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {BENEFITS.map((b, i) => {
          const Icon = b.icon;
          return (
            <motion.div
              key={b.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="flex h-full flex-col rounded-2xl border border-border bg-card p-6 shadow-card transition-shadow duration-300 hover:shadow-soft"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-sage/15 text-sage-deep">
                <Icon className="h-5 w-5" strokeWidth={2} />
              </span>
              <h3 className="mt-4 font-display text-lg text-navy">{b.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-navy/65">{b.desc}</p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};
