import React, { useEffect, useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { LineChart, Line, ResponsiveContainer, AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts";
import { Sparkles, Database, Table2, BarChart3 } from "lucide-react";

const SCENES = [
  {
    q: "Please tell me the profit product-wise",
    pipeline: "Inspecting schema · writing SQL…",
    sql: `SELECT product, SUM(profit) AS profit
FROM orders
WHERE order_date >= '2025-01-01'
GROUP BY product
ORDER BY profit DESC LIMIT 6;`,
    chart: "bar",
    data: [
      { name: "Aurora Mug", value: 48200 },
      { name: "Lumen Vase", value: 39800 },
      { name: "Terra Plate", value: 31200 },
      { name: "Ember Bowl", value: 27400 },
      { name: "Salt Jar", value: 21100 },
      { name: "Olive Tray", value: 17600 },
    ],
    insight:
      "Aurora Mug leads with $48.2K profit (22% QoQ). The top 3 SKUs drive 64% of category profit.",
  },
  {
    q: "Find the correlation between profit and discount",
    pipeline: "Profiling columns · running Pearson…",
    sql: `SELECT
  corr(discount, profit) AS pearson_r
FROM orders
WHERE region = 'NA';`,
    chart: "scatter",
    data: [
      { name: "Wk 1", value: 12 },
      { name: "Wk 2", value: 28 },
      { name: "Wk 3", value: 18 },
      { name: "Wk 4", value: 9 },
      { name: "Wk 5", value: -6 },
      { name: "Wk 6", value: -18 },
      { name: "Wk 7", value: -24 },
    ],
    insight:
      "Strong negative correlation (r = −0.71). Discounts above 18% erode margin faster than they lift volume.",
  },
  {
    q: "Forecast revenue for the next 90 days",
    pipeline: "Detecting seasonality · fitting model…",
    sql: `SELECT date, forecast(revenue, 90) AS yhat
FROM daily_revenue
ORDER BY date;`,
    chart: "area",
    data: Array.from({ length: 18 }, (_, i) => ({
      name: `D${i + 1}`,
      value: 60 + Math.round(Math.sin(i / 2) * 18 + i * 4),
    })),
    insight:
      "Projected $1.42M revenue over the next 90 days (+11.4%). Confidence band ±6.8%.",
  },
  {
    q: "Which marketing channels drive the most signups?",
    pipeline: "Joining 3 tables · ranking sources…",
    sql: `SELECT channel, COUNT(*) AS signups
FROM signups s JOIN sessions u USING(uid)
GROUP BY channel ORDER BY signups DESC;`,
    chart: "bar",
    data: [
      { name: "Organic", value: 4820 },
      { name: "Referral", value: 3210 },
      { name: "Paid", value: 2640 },
      { name: "Email", value: 1980 },
      { name: "Social", value: 1240 },
    ],
    insight:
      "Organic search drives 36% of signups but only 18% of revenue — referrals convert 2.4× higher.",
  },
];

function highlightSQL(sql) {
  return sql
    .replace(/\b(SELECT|FROM|WHERE|GROUP BY|ORDER BY|JOIN|USING|AND|OR|LIMIT|AS|ON)\b/g, '<span class="sql-kw">$1</span>')
    .replace(/\b(SUM|COUNT|AVG|MIN|MAX|CORR|FORECAST|corr|forecast)\b/g, '<span class="sql-fn">$1</span>')
    .replace(/'([^']*)'/g, "<span class=\"sql-str\">'$1'</span>")
    .replace(/\b(\d+)\b/g, '<span class="sql-num">$1</span>');
}

const Typewriter = ({ text, speed = 22, onDone }) => {
  const [out, setOut] = useState("");
  useEffect(() => {
    setOut("");
    let i = 0;
    const id = setInterval(() => {
      i++;
      setOut(text.slice(0, i));
      if (i >= text.length) {
        clearInterval(id);
        onDone && onDone();
      }
    }, speed);
    return () => clearInterval(id);
  }, [text, speed, onDone]);
  return (
    <span>
      {out}
      <span className="text-brand-500 animate-blink">|</span>
    </span>
  );
};

const SceneChart = ({ scene }) => {
  if (scene.chart === "bar") {
    return (
      <ResponsiveContainer width="100%" height={180}>
        <BarChart data={scene.data} margin={{ top: 10, right: 12, left: -8, bottom: 0 }}>
          <defs>
            <linearGradient id="barG" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#E0A488" />
              <stop offset="1" stopColor="#C8623F" />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="rgba(78,36,25,0.08)" vertical={false} />
          <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
          <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
          <Tooltip cursor={{ fill: "rgba(200,98,63,0.06)" }} contentStyle={{ borderRadius: 12, border: "1px solid #ECC7B6", fontSize: 12 }} />
          <Bar dataKey="value" fill="url(#barG)" radius={[8, 8, 0, 0]} isAnimationActive={false} />
        </BarChart>
      </ResponsiveContainer>
    );
  }
  if (scene.chart === "area") {
    return (
      <ResponsiveContainer width="100%" height={180}>
        <AreaChart data={scene.data} margin={{ top: 10, right: 12, left: -8, bottom: 0 }}>
          <defs>
            <linearGradient id="areaG" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#C8623F" stopOpacity={0.5} />
              <stop offset="1" stopColor="#C8623F" stopOpacity={0.02} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="rgba(78,36,25,0.08)" vertical={false} />
          <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
          <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
          <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid #ECC7B6", fontSize: 12 }} />
          <Area type="monotone" dataKey="value" stroke="#C8623F" strokeWidth={2.4} fill="url(#areaG)" isAnimationActive={false} />
        </AreaChart>
      </ResponsiveContainer>
    );
  }
  return (
    <ResponsiveContainer width="100%" height={180}>
      <LineChart data={scene.data} margin={{ top: 10, right: 12, left: -8, bottom: 0 }}>
        <CartesianGrid stroke="rgba(78,36,25,0.08)" vertical={false} />
        <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
        <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
        <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid #ECC7B6", fontSize: 12 }} />
        <Line type="monotone" dataKey="value" stroke="#C8623F" strokeWidth={2.6} dot={{ r: 3, fill: "#C8623F" }} isAnimationActive={false} />
      </LineChart>
    </ResponsiveContainer>
  );
};

export const LiveDemo = () => {
  const [idx, setIdx] = useState(0);
  const [phase, setPhase] = useState("typing"); // typing -> thinking -> result
  const scene = SCENES[idx];

  useEffect(() => {
    if (phase === "thinking") {
      const t = setTimeout(() => setPhase("result"), 1100);
      return () => clearTimeout(t);
    }
    if (phase === "result") {
      const t = setTimeout(() => {
        setPhase("typing");
        setIdx((i) => (i + 1) % SCENES.length);
      }, 4200);
      return () => clearTimeout(t);
    }
  }, [phase, idx]);

  const sqlHTML = useMemo(() => highlightSQL(scene.sql), [scene.sql]);

  return (
    <section id="product" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-8">
        <div className="flex items-center gap-2 mb-4">
          <div className="h-px w-8 bg-brand-300" />
          <span className="text-[11px] tracking-[0.2em] uppercase text-brand-700 font-medium">
            See it work
          </span>
        </div>
        <div className="flex items-end justify-between flex-wrap gap-6 mb-12">
          <h2 className="font-display text-4xl sm:text-5xl tracking-tight text-slate-900 max-w-2xl leading-[1.05]">
            From a question to a chart in <em className="gradient-text not-italic">three seconds</em>.
          </h2>
          <p className="text-slate-600 max-w-md text-[16px]">
            Watch Asklytics inspect your schema, write verified SQL, render a chart, and explain
            the answer — all in plain English.
          </p>
        </div>

        <div className="perspective-2000">
          <motion.div
            initial={{ opacity: 0, y: 40, rotateX: 8 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="glass-strong rounded-3xl shadow-float p-5 sm:p-7 transform-3d"
            data-testid="live-demo-window"
          >
            {/* browser chrome */}
            <div className="flex items-center gap-2 pb-4 mb-5 border-b border-brand-100/60">
              <span className="h-3 w-3 rounded-full bg-brand-300" />
              <span className="h-3 w-3 rounded-full bg-brand-200" />
              <span className="h-3 w-3 rounded-full bg-brand-100" />
              <div className="ml-3 px-3 py-1 rounded-full bg-white/60 border border-brand-100 text-[11px] font-mono text-slate-500 flex items-center gap-2">
                <Database className="h-3 w-3" /> asklytics.app · workspace · orders_db
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
              {/* Left: chat + SQL */}
              <div className="space-y-4">
                {/* user question */}
                <div className="flex items-start gap-3">
                  <div className="h-8 w-8 rounded-full bg-brand-500 text-white text-xs font-medium flex items-center justify-center">
                    YT
                  </div>
                  <div className="flex-1 rounded-2xl bg-white/70 border border-brand-100/60 px-4 py-3 text-[14.5px] text-slate-800 min-h-[44px]">
                    {phase === "typing" ? (
                      <Typewriter text={scene.q} onDone={() => setPhase("thinking")} />
                    ) : (
                      scene.q
                    )}
                  </div>
                </div>

                {/* assistant */}
                <AnimatePresence mode="wait">
                  {phase !== "typing" && (
                    <motion.div
                      key={`${idx}-${phase}`}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.35 }}
                      className="flex items-start gap-3"
                    >
                      <div className="h-8 w-8 rounded-full bg-slate-900 text-white text-xs font-medium flex items-center justify-center font-display">
                        A
                      </div>
                      <div className="flex-1 rounded-2xl bg-brand-50/60 border border-brand-100/60 px-4 py-3.5">
                        <div className="flex items-center gap-2 text-[11.5px] font-mono text-brand-700 mb-2">
                          <Sparkles className="h-3 w-3" />
                          {phase === "thinking" ? scene.pipeline : "Done · 2.4s · 6 rows"}
                          {phase === "thinking" && (
                            <span className="ml-1 flex gap-1">
                              <span className="h-1.5 w-1.5 rounded-full bg-brand-500 animate-pulse-dot" />
                              <span className="h-1.5 w-1.5 rounded-full bg-brand-500 animate-pulse-dot" style={{ animationDelay: "0.2s" }} />
                              <span className="h-1.5 w-1.5 rounded-full bg-brand-500 animate-pulse-dot" style={{ animationDelay: "0.4s" }} />
                            </span>
                          )}
                        </div>

                        <pre
                          className="sql-block text-[12.5px] leading-relaxed whitespace-pre-wrap"
                          dangerouslySetInnerHTML={{ __html: sqlHTML }}
                        />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="hidden md:flex flex-wrap gap-2 mt-2">
                  {["Compare to last quarter", "Break down by region", "Export PDF report"].map((s) => (
                    <span
                      key={s}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/70 border border-brand-100 text-[12px] text-slate-700"
                    >
                      <span className="dot bg-brand-400" /> {s}
                    </span>
                  ))}
                </div>
              </div>

              {/* Right: chart + insight */}
              <div className="rounded-2xl bg-white/80 border border-brand-100/60 p-4 sm:p-5 shadow-glass">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2 text-[12px] text-slate-500 font-medium">
                    <BarChart3 className="h-3.5 w-3.5 text-brand-500" />
                    AI-picked chart
                  </div>
                  <div className="flex items-center gap-1">
                    {["Chart", "Table", "SQL"].map((t, i) => (
                      <span
                        key={t}
                        className={`px-2 py-0.5 rounded-md text-[11px] ${
                          i === 0 ? "bg-brand-100 text-brand-700" : "text-slate-500"
                        }`}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={idx + (phase === "result" ? "-r" : "")}
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: phase === "result" ? 1 : 0.4, scale: 1 }}
                    transition={{ duration: 0.5 }}
                  >
                    <SceneChart scene={scene} />
                  </motion.div>
                </AnimatePresence>

                <div className="mt-4 flex items-start gap-2.5">
                  <div className="h-6 w-6 rounded-full bg-brand-500/15 flex items-center justify-center mt-0.5">
                    <Sparkles className="h-3.5 w-3.5 text-brand-700" />
                  </div>
                  <p className="text-[13.5px] text-slate-700 leading-relaxed">
                    {phase === "result" ? (
                      <Typewriter text={scene.insight} speed={14} />
                    ) : (
                      <span className="text-slate-400">Writing insight…</span>
                    )}
                  </p>
                </div>
              </div>
            </div>

            {/* Question selector dots */}
            <div className="mt-6 flex items-center justify-center gap-2">
              {SCENES.map((_, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setIdx(i);
                    setPhase("typing");
                  }}
                  className={`h-1.5 rounded-full transition-all ${
                    i === idx ? "w-8 bg-brand-500" : "w-2 bg-brand-200 hover:bg-brand-300"
                  }`}
                  aria-label={`Scene ${i + 1}`}
                  data-testid={`live-demo-dot-${i}`}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default LiveDemo;
