import React, { useRef } from "react";
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import {
  Upload,
  Database,
  MessageSquare,
  Code2,
  BarChart3,
  FileText,
  TrendingUp,
  GitMerge,
} from "lucide-react";

const FEATURES = [
  { icon: Upload, title: "Upload data", desc: "CSV, Excel, JSON, Parquet — drop, profile, query in seconds.", tag: "Files" },
  { icon: Database, title: "Connect databases", desc: "Postgres, MySQL, Snowflake, BigQuery, Redshift. Read-only by default.", tag: "Connections" },
  { icon: MessageSquare, title: "Natural language queries", desc: "Ask in English. Get a chart, a table, a clear narrative answer.", tag: "Chat" },
  { icon: Code2, title: "Auto SQL generation", desc: "Verified SQL on every answer. Open in SQL editor and edit.", tag: "SQL" },
  { icon: BarChart3, title: "Smart charts", desc: "14+ chart types auto-picked for your question — never wrong axis.", tag: "Charts" },
  { icon: FileText, title: "AI reports", desc: "PDF, HTML, DOCX. Share with one link. Your team will actually read them.", tag: "Reports" },
  { icon: TrendingUp, title: "Forecasting", desc: "Predict revenue, churn, demand. Confidence bands and feature importance.", tag: "Forecast" },
  { icon: GitMerge, title: "Dataset joins", desc: "Merge two datasets on shared keys — inner, left, right, full.", tag: "Joins" },
];

const Tilt = ({ children, idx }) => {
  const ref = useRef(null);
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rx = useSpring(useTransform(my, [0, 1], [8, -8]), { stiffness: 220, damping: 22 });
  const ry = useSpring(useTransform(mx, [0, 1], [-10, 10]), { stiffness: 220, damping: 22 });

  const handleMove = (e) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    mx.set((e.clientX - r.left) / r.width);
    my.set((e.clientY - r.top) / r.height);
  };
  const handleLeave = () => {
    mx.set(0.5);
    my.set(0.5);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
      className="perspective-2000"
    >
      {children}
    </motion.div>
  );
};

export const FeatureGrid = () => {
  return (
    <section id="features" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 mb-14">
          <div>
            <div className="inline-flex items-center gap-2 mb-4">
              <div className="h-px w-8 bg-brand-300" />
              <span className="text-[11px] tracking-[0.2em] uppercase text-brand-700 font-medium">
                Capabilities
              </span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl tracking-tight text-slate-900 leading-[1.05] max-w-2xl">
              Ask questions. Get answers. <em className="gradient-text not-italic">Take action.</em>
            </h2>
          </div>
          <p className="text-[16px] text-slate-600 max-w-md">
            Everything you&apos;d build with a BI tool, a SQL editor, and a data team — replaced by one
            conversation.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {FEATURES.map((f, i) => (
            <Tilt key={f.title} idx={i}>
              <div
                className="group relative h-full rounded-3xl glass-strong p-6 shadow-glass hover:shadow-float transition-shadow overflow-hidden"
                data-testid={`feature-card-${i}`}
              >
                {/* gradient highlight on hover */}
                <div className="pointer-events-none absolute -top-12 -right-12 h-40 w-40 rounded-full bg-brand-300/30 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div
                  className="flex items-center justify-center h-11 w-11 rounded-2xl bg-gradient-to-br from-brand-500 to-brand-400 text-white shadow-cta"
                  style={{ transform: "translateZ(30px)" }}
                >
                  <f.icon className="h-5 w-5" />
                </div>
                <div className="mt-4 flex items-center gap-2">
                  <h3 className="font-display text-[20px] text-slate-900">{f.title}</h3>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-brand-700 bg-brand-50 px-2 py-0.5 rounded-full border border-brand-100">
                    {f.tag}
                  </span>
                </div>
                <p className="mt-2 text-[14.5px] text-slate-600 leading-relaxed">{f.desc}</p>
              </div>
            </Tilt>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeatureGrid;
