import React, { Suspense, lazy } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, ShieldCheck, Zap } from "lucide-react";

const HeroScene = lazy(() => import("./HeroScene"));

const SceneFallback = () => (
  <div className="absolute inset-0 overflow-hidden" aria-hidden>
    {/* Static analog of the 3D scene — visible during initial paint */}
    <div className="absolute right-[6%] top-[18%] h-[420px] w-[420px] rounded-[2rem] bg-gradient-to-br from-brand-300 to-brand-500 opacity-90 blur-[2px] rotate-6 animate-float-slow" />
    <div className="absolute right-[18%] top-[34%] h-[160px] w-[200px] rounded-2xl glass-strong shadow-glass animate-float" />
    <div className="absolute right-[30%] top-[12%] h-[120px] w-[180px] rounded-2xl glass-strong shadow-glass animate-float-slow" />
    {/* Orbit ring */}
    <div className="absolute right-[-4%] top-[8%] h-[640px] w-[640px] rounded-full border border-brand-300/40 rotate-12" />
    <div className="absolute right-[2%] top-[14%] h-[520px] w-[520px] rounded-full border border-brand-400/30 -rotate-6" />
  </div>
);

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] },
  }),
};

export const Hero = () => {
  return (
    <section id="top" className="relative pt-32 sm:pt-36 pb-20 sm:pb-28">
      {/* 3D scene - positioned right half on desktop */}
      <div className="absolute right-0 top-0 h-[760px] sm:h-[820px] w-full lg:w-[58%] pointer-events-none">
        <Suspense fallback={<SceneFallback />}>
          <HeroScene />
        </Suspense>
      </div>
      {/* fade overlay on left to keep headline readable */}
      <div className="absolute inset-y-0 left-0 w-full lg:w-[60%] bg-gradient-to-r from-cream-100 via-cream-100/80 to-transparent pointer-events-none -z-0 lg:hidden" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="max-w-3xl">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={0}
            className="inline-flex items-center gap-2 rounded-full bg-white/70 backdrop-blur border border-brand-100 px-3 py-1 shadow-sm"
            data-testid="hero-badge"
          >
            <span className="dot bg-brand-500 animate-pulse-dot" />
            <span className="text-[12.5px] font-medium text-brand-700 tracking-wide uppercase">
              New · AI-native analytics
            </span>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={1}
            className="mt-6 font-display text-[44px] sm:text-6xl lg:text-7xl leading-[1.02] tracking-tight text-slate-900"
          >
            Beyond Generic AI.
            <br />
            Your personal AI Agent <br className="hidden sm:block" />
            for{" "}
            <span className="italic gradient-text">your private data.</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={2}
            className="mt-7 max-w-xl text-[17px] sm:text-[18px] leading-relaxed text-slate-600"
          >
            Connect your database or upload a spreadsheet, then ask questions in plain English.
            Asklytics writes the SQL, builds the charts, and explains the answers — no
            technical skills required.
          </motion.p>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={3}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <a
              href="#cta"
              className="group inline-flex items-center gap-2 rounded-full bg-slate-900 text-white px-6 py-3.5 text-[15px] font-medium shadow-cta hover:bg-brand-700 transition-all"
              data-testid="hero-cta-start"
            >
              Try Asklytics Free
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href="#product"
              className="inline-flex items-center gap-2 rounded-full bg-white/80 backdrop-blur text-slate-900 border border-brand-200/60 px-6 py-3.5 text-[15px] font-medium hover:border-brand-400 hover:text-brand-700 transition-all"
              data-testid="hero-cta-demo"
            >
              See it in action
            </a>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={4}
            className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-slate-500"
          >
            <span className="inline-flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5 text-brand-500" /> No credit card
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Zap className="h-3.5 w-3.5 text-brand-500" /> 2-min setup
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-brand-500" /> SOC 2-ready
            </span>
            <span className="hidden sm:inline italic text-slate-500">
              No SQL. No BI complexity. Just answers.
            </span>
          </motion.div>
        </div>

        {/* Right-side floating chat preview, on top of r3f scene */}
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="hidden lg:block absolute right-6 lg:right-10 top-32 w-[420px] perspective-2000"
          aria-hidden
        >
          <div
            className="glass-strong rounded-3xl shadow-float p-4 transform-3d"
            style={{ transform: "rotateY(-10deg) rotateX(8deg)" }}
          >
            <div className="flex items-center gap-1.5 px-1 pb-3">
              <span className="h-2.5 w-2.5 rounded-full bg-brand-300" />
              <span className="h-2.5 w-2.5 rounded-full bg-brand-200" />
              <span className="h-2.5 w-2.5 rounded-full bg-brand-100" />
              <span className="ml-2 text-[11px] font-mono text-slate-400">asklytics.app/chat</span>
            </div>

            <div className="rounded-2xl bg-white/70 p-3.5 border border-brand-100/60">
              <div className="flex items-start gap-3">
                <div className="h-7 w-7 rounded-full bg-brand-500 text-white text-[11px] font-medium flex items-center justify-center">
                  You
                </div>
                <div className="flex-1 text-[13.5px] text-slate-800">
                  What were our top 5 products by profit last quarter?
                </div>
              </div>
            </div>
            <div className="mt-3 rounded-2xl bg-brand-50/70 p-3.5 border border-brand-100/60">
              <div className="flex items-start gap-3">
                <div className="h-7 w-7 rounded-full bg-slate-900 text-white text-[11px] font-medium flex items-center justify-center font-display">
                  A
                </div>
                <div className="flex-1">
                  <div className="text-[11px] font-mono text-brand-700 mb-1">
                    Inspecting schema · writing SQL…
                  </div>
                  <div className="font-mono text-[11.5px] leading-relaxed text-slate-700">
                    <span className="sql-kw">SELECT</span> product, <span className="sql-fn">SUM</span>(profit){"\n"}
                    <span className="sql-kw">FROM</span> orders{"\n"}
                    <span className="sql-kw">WHERE</span> quarter = <span className="sql-str">&apos;Q3&apos;</span>
                  </div>
                  {/* mini bar chart */}
                  <div className="mt-3 flex items-end gap-1.5 h-16">
                    {[42, 64, 28, 52, 36].map((h, i) => (
                      <div
                        key={i}
                        className="flex-1 rounded-t bg-gradient-to-t from-brand-600 to-brand-300"
                        style={{ height: `${h}px` }}
                      />
                    ))}
                  </div>
                  <div className="mt-3 text-[12.5px] text-slate-700">
                    <span className="font-medium text-slate-900">Aurora Mug</span> leads with $48.2K
                    profit, up 22% QoQ.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* spacer for scene height */}
      <div className="h-[280px] sm:h-[340px] lg:h-[120px]" />

      {/* Quick-stats strip */}
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8 mt-2 mb-10">
        <div className="rounded-3xl glass-strong shadow-glass p-5 sm:p-6 grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-2">
          {[
            { v: "2.4s", l: "Avg. answer time" },
            { v: "14+", l: "Chart types" },
            { v: "9", l: "Connectors" },
            { v: "100%", l: "Verified SQL" },
          ].map((s, i) => (
            <div
              key={s.l}
              className={`px-3 ${i < 3 ? "lg:border-r lg:border-brand-100/60" : ""}`}
              data-testid={`hero-stat-${i}`}
            >
              <div className="font-display text-3xl sm:text-4xl text-slate-900 leading-none">
                <span className="gradient-text">{s.v}</span>
              </div>
              <div className="text-[12px] uppercase tracking-[0.15em] text-slate-500 mt-2">{s.l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Trust strip */}
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8 mt-2">
        <div className="text-[11px] uppercase tracking-[0.18em] text-slate-500 mb-5">
          Connects with the data tools you already use
        </div>
        <div className="flex flex-wrap items-center gap-x-10 gap-y-4">
          {["PostgreSQL", "MySQL", "Snowflake", "BigQuery", "Redshift", "Excel", "CSV", "JSON"].map((t) => (
            <span
              key={t}
              className="font-display text-[18px] text-slate-500 hover:text-slate-800 transition-colors"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
