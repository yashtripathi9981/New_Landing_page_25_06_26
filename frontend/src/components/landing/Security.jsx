import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck, Lock, KeyRound, Server } from "lucide-react";

const CARDS = [
  {
    icon: ShieldCheck,
    title: "Your data stays yours",
    desc: "We never train AI on your data. Workspaces are fully isolated.",
  },
  {
    icon: Lock,
    title: "Encrypted, everywhere",
    desc: "TLS 1.3 in transit · AES-256 at rest · SOC 2 · ISO 27001 · GDPR.",
  },
  {
    icon: KeyRound,
    title: "Role-based access",
    desc: "Owner, Admin, Editor, Viewer roles with row-level security.",
  },
  {
    icon: Server,
    title: "Private AI option",
    desc: "Run on Ollama locally. Zero data leaves your environment.",
  },
];

export const Security = () => {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-8">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="h-px w-8 bg-brand-300" />
            <span className="text-[11px] tracking-[0.2em] uppercase text-brand-700 font-medium">Security first</span>
            <div className="h-px w-8 bg-brand-300" />
          </div>
          <h2 className="font-display text-4xl sm:text-5xl tracking-tight text-slate-900 leading-[1.05]">
            Privacy and security <em className="gradient-text not-italic">by default.</em>
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CARDS.map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.08, duration: 0.6 }}
              className="relative rounded-3xl glass-strong p-6 shadow-glass hover:shadow-float transition-shadow"
              data-testid={`security-card-${i}`}
            >
              <div className="h-11 w-11 rounded-2xl bg-gradient-to-br from-brand-500 to-brand-400 text-white flex items-center justify-center shadow-cta mb-4">
                <c.icon className="h-5 w-5" />
              </div>
              <h3 className="font-display text-[20px] text-slate-900 mb-1.5">{c.title}</h3>
              <p className="text-[14px] text-slate-600 leading-relaxed">{c.desc}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
          {["SOC 2", "ISO 27001", "GDPR", "HIPAA-ready", "CCPA"].map((b) => (
            <span
              key={b}
              className="inline-flex items-center gap-2 text-[12px] text-slate-600 font-mono uppercase tracking-wider"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-brand-500" /> {b}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Security;
