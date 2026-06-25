import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

export const FinalCTA = () => {
  return (
    <section id="cta" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8 }}
          className="relative rounded-[2.5rem] overflow-hidden shadow-float"
        >
          {/* warm glow background */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(800px 400px at 20% 20%, #E0A488 0%, transparent 60%), radial-gradient(700px 400px at 80% 80%, #C8623F 0%, transparent 60%), linear-gradient(135deg, #4E2419 0%, #6C2F20 100%)",
            }}
          />
          <div className="absolute inset-0 grain" />
          <div className="absolute inset-0 hero-grid opacity-30" />

          <div className="relative px-7 sm:px-14 py-16 sm:py-20 lg:py-24 text-center">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur border border-white/15 px-3 py-1 mb-7">
              <Sparkles className="h-3.5 w-3.5 text-brand-200" />
              <span className="text-[12px] font-medium text-brand-100">Start free · No credit card</span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl tracking-tight text-white leading-[1.05] max-w-3xl mx-auto">
              Start analyzing your data in{" "}
              <span
                className="italic"
                style={{
                  background: "linear-gradient(110deg, #F6E4DA, #E0A488, #F6E4DA)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                30 seconds.
              </span>
            </h2>
            <p className="mt-6 text-[16.5px] text-brand-100/80 max-w-xl mx-auto">
              10 free AI queries included. Connect a sheet or a database. Ask a question.
              See the answer — chart, narrative, and SQL.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <a
                href="#"
                className="group inline-flex items-center gap-2 rounded-full bg-white text-slate-900 px-6 py-3.5 text-[15px] font-medium shadow-cta hover:bg-brand-50 transition-all"
                data-testid="final-cta-start"
              >
                Try Asklytics Free
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              <a
                href="mailto:hello@asklytics.app"
                className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur text-white border border-white/20 px-6 py-3.5 text-[15px] font-medium hover:bg-white/20 transition-all"
                data-testid="final-cta-demo"
              >
                Book a demo
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FinalCTA;
