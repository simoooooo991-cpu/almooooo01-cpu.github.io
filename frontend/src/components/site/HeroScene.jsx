import { motion } from "framer-motion";
import { PawPrint, Footprints, Home, Sparkles, Crown } from "lucide-react";

/* Floating glassmorphism card used around the emblem */
const GlassCard = ({ icon: Icon, label, tone, className, delay = 0, amp = 12 }) => {
  const tones = {
    sage: "bg-sage/15 text-sage-deep",
    gold: "bg-gold/25 text-navy",
    navy: "bg-navy/10 text-navy",
  };
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: [0, -amp, 0] }}
      transition={{
        opacity: { duration: 0.6, delay },
        y: { duration: 6 + delay, repeat: Infinity, ease: "easeInOut", delay },
      }}
      className={`absolute z-30 ${className}`}
    >
      <div className="flex items-center gap-2.5 rounded-2xl border border-white/60 bg-card/65 px-3.5 py-2.5 shadow-card backdrop-blur-md">
        <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-xl ${tones[tone]}`}>
          <Icon className="h-4 w-4" strokeWidth={2} />
        </span>
        <span className="whitespace-nowrap text-sm font-semibold text-navy">{label}</span>
      </div>
    </motion.div>
  );
};

export const HeroScene = () => {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[34rem]">
      {/* depth background panel */}
      <div className="absolute inset-0 overflow-hidden rounded-[2.5rem] bg-gradient-cream shadow-float ring-1 ring-navy/5">
        <div className="absolute -right-10 -top-10 h-64 w-64 rounded-full bg-gold/25 blur-3xl" />
        <div className="absolute -bottom-12 -left-10 h-60 w-60 rounded-full bg-sage/20 blur-3xl" />
        {/* subtle dotted depth texture */}
        <div
          className="absolute inset-0 opacity-[0.18]"
          style={{
            backgroundImage:
              "radial-gradient(hsl(var(--navy) / 0.18) 1px, transparent 1px)",
            backgroundSize: "22px 22px",
            maskImage:
              "radial-gradient(70% 70% at 50% 45%, black, transparent 75%)",
            WebkitMaskImage:
              "radial-gradient(70% 70% at 50% 45%, black, transparent 75%)",
          }}
        />
      </div>

      {/* curved "miles / journey" path */}
      <svg
        className="absolute inset-0 z-10 h-full w-full"
        viewBox="0 0 400 400"
        fill="none"
        preserveAspectRatio="xMidYMid meet"
      >
        <motion.path
          d="M44 332 C 130 300 150 214 226 196 S 348 150 360 70"
          stroke="hsl(var(--sage-deep))"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray="2 13"
          initial={{ strokeDashoffset: 0 }}
          animate={{ strokeDashoffset: -60 }}
          transition={{ duration: 3.2, repeat: Infinity, ease: "linear" }}
          opacity="0.55"
        />
      </svg>

      {/* tilted orbit rings (3D) */}
      <div
        className="absolute inset-0 z-10 grid place-items-center"
        style={{ perspective: "1000px" }}
      >
        <div
          className="relative h-[74%] w-[74%]"
          style={{ transform: "rotateX(62deg)" }}
        >
          <div className="absolute inset-0 rounded-full border border-navy/12" />
          <div className="absolute inset-[15%] rounded-full border border-gold/35" />
          <div className="absolute inset-[30%] rounded-full border border-sage/35" />

          {/* orbiting particles */}
          <motion.div
            className="absolute inset-0"
            animate={{ rotate: 360 }}
            transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
          >
            <span className="absolute left-1/2 top-0 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold shadow-gold" />
          </motion.div>
          <motion.div
            className="absolute inset-[15%]"
            animate={{ rotate: -360 }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          >
            <span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-sage-deep" />
          </motion.div>
        </div>
      </div>

      {/* grounded soft shadow under emblem */}
      <div className="absolute left-1/2 top-[56%] z-10 h-7 w-40 -translate-x-1/2 rounded-[50%] bg-navy/20 blur-xl" />

      {/* central floating paw emblem */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1, y: [0, -10, 0] }}
        transition={{
          opacity: { duration: 0.7 },
          scale: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
          y: { duration: 6, repeat: Infinity, ease: "easeInOut" },
        }}
        className="absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2"
      >
        <div className="relative grid h-24 w-24 place-items-center rounded-full bg-navy shadow-soft ring-1 ring-gold/40 sm:h-28 sm:w-28">
          <div className="absolute -inset-4 rounded-full bg-gold/25 blur-2xl" />
          <div className="absolute inset-1.5 rounded-full ring-1 ring-cream/15" />
          <PawPrint className="relative h-11 w-11 text-gold sm:h-12 sm:w-12" strokeWidth={1.8} />
        </div>
      </motion.div>

      {/* small floating accent icons */}
      <motion.span
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute left-[30%] top-[20%] z-20 grid h-8 w-8 place-items-center rounded-full border border-white/60 bg-card/70 text-gold shadow-card backdrop-blur-md"
      >
        <Sparkles className="h-4 w-4" strokeWidth={2} />
      </motion.span>
      <motion.span
        animate={{ y: [0, 9, 0] }}
        transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-[26%] right-[28%] z-20 grid h-8 w-8 place-items-center rounded-full border border-white/60 bg-card/70 text-sage-deep shadow-card backdrop-blur-md"
      >
        <Home className="h-4 w-4" strokeWidth={2} />
      </motion.span>

      {/* floating glass labels */}
      <GlassCard icon={Footprints} label="Clean Paws" tone="sage" delay={0.1} amp={11} className="left-[-4%] top-[12%]" />
      <GlassCard icon={Home} label="Fresh Homes" tone="gold" delay={0.5} amp={13} className="right-[-3%] top-[26%]" />
      <GlassCard icon={Sparkles} label="Gentle Routines" tone="navy" delay={0.3} amp={10} className="bottom-[20%] left-[-2%]" />
      <GlassCard icon={Crown} label="VIP Care Club" tone="gold" delay={0.7} amp={12} className="bottom-[6%] right-[2%]" />
    </div>
  );
};
