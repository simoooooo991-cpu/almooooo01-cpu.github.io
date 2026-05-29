import { motion } from "framer-motion";
import { Calendar, CalendarRange, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SectionHeading } from "./SectionHeading";

export const SubscriptionPlans = () => {
  return (
    <section id="plans" className="bg-muted/60 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Subscription Plans"
          title="Prefer a routine plan?"
          subtitle="Choose monthly or annual care after selecting your box."
        />

        <div className="mx-auto mt-14 grid max-w-4xl grid-cols-1 gap-6 md:grid-cols-2">
          {/* Monthly - sage */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="relative flex h-full flex-col overflow-hidden rounded-2xl bg-gradient-sage p-8 text-cream shadow-soft"
          >
            <Badge className="w-fit rounded-full border-0 bg-cream/20 text-cream hover:bg-cream/20">
              Most Popular
            </Badge>
            <span className="mt-6 flex h-12 w-12 items-center justify-center rounded-full bg-cream/15">
              <Calendar className="h-5 w-5" strokeWidth={2} />
            </span>
            <h3 className="mt-5 font-display text-2xl">Monthly Subscription</h3>
            <p className="mt-3 text-sm leading-relaxed text-cream/85">
              Get your selected care box delivered every month for a consistent
              dog and home care routine.
            </p>
            <Button variant="outlineCream" size="lg" className="mt-auto w-full">
              View Monthly Plans <ArrowRight className="h-4 w-4" />
            </Button>
          </motion.div>

          {/* Annual - gold */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="relative flex h-full flex-col overflow-hidden rounded-2xl border-2 border-gold bg-card p-8 shadow-gold"
          >
            <div className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-gold/20 blur-2xl" />
            <Badge className="relative w-fit rounded-full border-0 bg-gold text-navy hover:bg-gold">
              Best Value
            </Badge>
            <span className="relative mt-6 flex h-12 w-12 items-center justify-center rounded-full bg-gold/20 text-navy">
              <CalendarRange className="h-5 w-5" strokeWidth={2} />
            </span>
            <h3 className="relative mt-5 font-display text-2xl text-navy">Annual Subscription</h3>
            <p className="relative mt-3 text-sm leading-relaxed text-navy/70">
              Plan a full year of gentle dog care with fewer missed routines and
              better long-term value.
            </p>
            <Button variant="gold" size="lg" className="relative mt-auto w-full">
              View Annual Plans <ArrowRight className="h-4 w-4" />
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
