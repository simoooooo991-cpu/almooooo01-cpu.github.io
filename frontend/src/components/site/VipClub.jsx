import { motion } from "framer-motion";
import { Crown, Check } from "lucide-react";
import { Button } from "@/components/ui/button";

export const VipClub = () => {
  return (
    <section id="vip" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6 }}
        className="relative overflow-hidden rounded-[2rem] bg-navy px-7 py-12 shadow-soft sm:px-12 lg:px-16 lg:py-16"
      >
        {/* gold glow accents */}
        <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-gold/25 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-gold/10 blur-3xl" />

        <div className="relative grid items-center gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-gold">
              <Crown className="h-3.5 w-3.5" strokeWidth={2.2} /> VIP Care Club
            </span>
            <h2 className="mt-5 font-display text-3xl font-600 leading-tight text-cream sm:text-4xl">
              Join the VIP Care Club
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-cream/80">
              Buy 4 eligible paid boxes and get your 5th Starter Box free.
              Use the same email at checkout so we can track your VIP progress.
            </p>
            <Button variant="gold" size="xl" className="mt-8">
              Learn More
            </Button>
          </div>

          {/* progress visual */}
          <div className="rounded-2xl border border-cream/10 bg-cream/5 p-6">
            <p className="text-sm font-semibold text-cream">Your VIP progress</p>
            <p className="mt-1 text-xs text-cream/60">4 paid boxes → 5th Starter Box free</p>
            <div className="mt-5 flex items-center gap-2.5">
              {[1, 2, 3, 4].map((n) => (
                <span
                  key={n}
                  className="flex h-11 flex-1 items-center justify-center rounded-xl bg-gold text-navy"
                >
                  <Check className="h-5 w-5" strokeWidth={2.6} />
                </span>
              ))}
              <span className="flex h-11 flex-1 items-center justify-center rounded-xl border-2 border-dashed border-gold/50 text-xs font-bold text-gold">
                FREE
              </span>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-cream/55">
              Progress shown is illustrative of how the club works.
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  );
};
