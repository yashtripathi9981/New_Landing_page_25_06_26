import React from "react";
import { motion } from "framer-motion";
import { Upload, MessageSquare, Sparkles } from "lucide-react";

const STEPS = [
  {
    n: "01",
    icon: Upload,
    title: "Connect your data",
    desc: "Drag in a CSV, Excel or JSON — or connect Postgres, MySQL, Snowflake. Read-only by default.",
    accent: "from-brand-100 to-brand-50",
  },
  {
    n: "02",
    icon: MessageSquare,
    title: "Ask in plain English",
    desc: "“Show me revenue by channel last quarter.” No SQL, no charts to configure.",
    accent: "from-brand-200 to-brand-100",
  },
  {
    n: "03",
    icon: Sparkles,
    title: "Get the answer",
    desc: "Verified SQL runs. Smart chart renders. A narrative explains what changed and why.",
    accent: "from-brand-300 to-brand-200",
  },
];

const TiltCard = ({ children, index }) => {
  const ry = index === 0 ? 6 : index === 2 ? -6 : 0;
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, rotateY: ry * 2 }}
      whileInView={{ opacity: 1, y: 0, rotateY: ry }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -6, rotateY: ry * 0.4 }}
      className="transform-3d"
      style={{ transformStyle: "preserve-3d" }}
    >
      {children}
    </motion.div>
  );
};

export const ThreeStepFlow = () => {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="h-px w-8 bg-brand-300" />
            <span className="text-[11px] tracking-[0.2em] uppercase text-brand-700 font-medium">
              How it works
            </span>
            <div className="h-px w-8 bg-brand-300" />
          </div>
          <h2 className="font-display text-4xl sm:text-5xl tracking-tight text-slate-900 leading-[1.05]">
            From data to answers in <em className="gradient-text not-italic">30 seconds</em>.
          </h2>
        </div>

        <div className="relative perspective-2000">
          {/* Connecting line */}
          <svg
            className="hidden md:block absolute top-1/2 left-[12%] right-[12%] -translate-y-1/2 -z-0"
            height="2"
            viewBox="0 0 100 2"
            preserveAspectRatio="none"
            aria-hidden
          >
            <line x1="0" y1="1" x2="100" y2="1" stroke="#ECC7B6" strokeDasharray="2 3" strokeWidth="1" />
          </svg>

          <div className="grid md:grid-cols-3 gap-6 relative">
            {STEPS.map((s, i) => (
              <TiltCard key={s.n} index={i}>
                <div
                  className={`relative h-full rounded-3xl glass-strong p-7 shadow-glass hover:shadow-float transition-shadow`}
                  data-testid={`step-card-${i + 1}`}
                >
                  <div className={`absolute -top-3 left-7 px-3 py-1 rounded-full bg-gradient-to-r ${s.accent} text-brand-700 text-[11px] font-mono font-medium border border-white/60 shadow-sm`}>
                    Step {s.n}
                  </div>
                  <div className="flex items-center justify-center h-14 w-14 rounded-2xl bg-gradient-to-br from-brand-500 to-brand-400 text-white shadow-cta mb-5">
                    <s.icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-display text-2xl text-slate-900 mb-2">{s.title}</h3>
                  <p className="text-[15px] text-slate-600 leading-relaxed">{s.desc}</p>

                  {/* Decorative mini visual per card */}
                  <div className="mt-6 rounded-2xl bg-white/60 border border-brand-100/60 p-3 h-[88px] flex items-center justify-center">
                    {i === 0 && (
                      <div className="flex flex-col items-center gap-1.5 w-full">
                        <div className="w-full h-2 rounded-full bg-brand-100" />
                        <div className="w-3/4 h-2 rounded-full bg-brand-200" />
                        <div className="w-1/2 h-2 rounded-full bg-brand-300" />
                        <span className="text-[10px] font-mono text-slate-500 mt-1">sales_2025.csv · 24 cols · 412k rows</span>
                      </div>
                    )}
                    {i === 1 && (
                      <div className="w-full flex items-center gap-2">
                        <div className="h-7 flex-1 rounded-full bg-white border border-brand-100 px-3 flex items-center text-[12px] text-slate-700 font-mono">
                          Revenue by channel<span className="text-brand-500 animate-blink">|</span>
                        </div>
                        <div className="h-7 w-7 rounded-full bg-brand-500 flex items-center justify-center">
                          <Sparkles className="h-3.5 w-3.5 text-white" />
                        </div>
                      </div>
                    )}
                    {i === 2 && (
                      <div className="flex items-end gap-1.5 h-full w-full">
                        {[24, 42, 28, 56, 38, 64].map((h, k) => (
                          <div
                            key={k}
                            className="flex-1 rounded-t bg-gradient-to-t from-brand-600 to-brand-300"
                            style={{ height: `${h}px` }}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </TiltCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ThreeStepFlow;
