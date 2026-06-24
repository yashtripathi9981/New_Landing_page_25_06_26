import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { LineChart, Line, ResponsiveContainer, Bar, BarChart, Area, AreaChart, CartesianGrid, XAxis, YAxis, Pie, PieChart, Cell } from "recharts";
import { MessageSquare, Code2, LayoutDashboard, FileText, Sparkles, ChevronRight } from "lucide-react";

const showcaseData = [
  { name: "Jan", value: 32 },
  { name: "Feb", value: 48 },
  { name: "Mar", value: 36 },
  { name: "Apr", value: 62 },
  { name: "May", value: 58 },
  { name: "Jun", value: 78 },
  { name: "Jul", value: 92 },
];
const pieData = [
  { name: "Organic", value: 42, color: "#C8623F" },
  { name: "Referral", value: 28, color: "#D4815E" },
  { name: "Paid", value: 18, color: "#E0A488" },
  { name: "Other", value: 12, color: "#ECC7B6" },
];

const BrowserMock = ({ children, title = "asklytics.app", className = "" }) => (
  <div className={`rounded-3xl glass-strong shadow-float overflow-hidden ${className}`}>
    <div className="flex items-center gap-2 px-4 py-3 border-b border-brand-100/60 bg-white/40">
      <span className="h-2.5 w-2.5 rounded-full bg-brand-300" />
      <span className="h-2.5 w-2.5 rounded-full bg-brand-200" />
      <span className="h-2.5 w-2.5 rounded-full bg-brand-100" />
      <div className="ml-3 px-3 py-0.5 rounded-full bg-white/70 border border-brand-100 text-[11px] font-mono text-slate-500">
        {title}
      </div>
    </div>
    <div className="p-5 sm:p-6">{children}</div>
  </div>
);

const ShowcaseBlock = ({ index, label, title, desc, bullets, children, reverse }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.4"] });
  const rotateX = useTransform(scrollYProgress, [0, 1], [16, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.94, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [60, 0]);

  return (
    <div
      ref={ref}
      className={`grid lg:grid-cols-12 gap-10 lg:gap-14 items-center ${reverse ? "lg:[&>*:first-child]:order-2" : ""}`}
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7 }}
        className="lg:col-span-5"
      >
        <div className="inline-flex items-center gap-2 mb-3">
          <span className="text-[11px] font-mono text-brand-700">{label}</span>
        </div>
        <h3 className="font-display text-3xl sm:text-4xl tracking-tight text-slate-900 leading-[1.08] mb-4">
          {title}
        </h3>
        <p className="text-[16px] text-slate-600 leading-relaxed mb-6">{desc}</p>
        <ul className="space-y-2.5">
          {bullets.map((b) => (
            <li key={b} className="flex items-start gap-2.5 text-[14.5px] text-slate-700">
              <ChevronRight className="h-4 w-4 text-brand-500 mt-0.5 shrink-0" />
              <span>{b}</span>
            </li>
          ))}
        </ul>
      </motion.div>

      <motion.div
        style={{ rotateX, scale, y, transformStyle: "preserve-3d" }}
        className="lg:col-span-7 perspective-2000"
        data-testid={`showcase-mock-${index}`}
      >
        {children}
      </motion.div>
    </div>
  );
};

export const Showcase = () => {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="h-px w-8 bg-brand-300" />
            <span className="text-[11px] tracking-[0.2em] uppercase text-brand-700 font-medium">The product</span>
            <div className="h-px w-8 bg-brand-300" />
          </div>
          <h2 className="font-display text-4xl sm:text-5xl tracking-tight text-slate-900 leading-[1.05]">
            A workspace built for <em className="gradient-text not-italic">questions</em>.
          </h2>
        </div>

        <div className="space-y-28 sm:space-y-36">
          <ShowcaseBlock
            index={0}
            label="01 · Conversation"
            title="Conversation, not dashboards."
            desc="Type a question, get a sourced answer. Follow up with “why?”, “show me last year”, “export this”. Asklytics keeps the thread coherent across a hundred turns."
            bullets={["Streaming narrative answers", "Suggested follow-ups", "Cite the SQL behind every answer"]}
          >
            <BrowserMock title="asklytics.app/chat">
              <div className="space-y-3">
                <div className="flex justify-end">
                  <div className="max-w-[80%] rounded-2xl bg-brand-500 text-white px-4 py-2.5 text-[13.5px]">
                    Compare revenue this year vs last year by month
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="h-8 w-8 rounded-full bg-slate-900 text-white text-xs font-medium flex items-center justify-center font-display">A</div>
                  <div className="flex-1 rounded-2xl bg-white/80 border border-brand-100/60 px-4 py-3">
                    <div className="text-[11.5px] font-mono text-brand-700 mb-2 flex items-center gap-1.5">
                      <Sparkles className="h-3 w-3" /> Done · 1.8s
                    </div>
                    <p className="text-[13.5px] text-slate-700 leading-relaxed">
                      Revenue is up <span className="font-semibold text-brand-700">+24%</span> YoY, with the strongest lift in Q2 (+38%). The dip in March
                      tracks with the supply outage you logged.
                    </p>
                    <div className="mt-3">
                      <ResponsiveContainer width="100%" height={130}>
                        <LineChart data={showcaseData}>
                          <CartesianGrid stroke="rgba(78,36,25,0.08)" vertical={false} />
                          <XAxis dataKey="name" stroke="#94a3b8" fontSize={10} tickLine={false} axisLine={false} />
                          <Line type="monotone" dataKey="value" stroke="#C8623F" strokeWidth={2.4} dot={{ r: 3, fill: "#C8623F" }} />
                          <Line type="monotone" dataKey="value" stroke="#94a3b8" strokeWidth={1.5} strokeDasharray="4 4" dot={false} data={showcaseData.map(d=>({...d,value:d.value*0.78}))} />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2 pl-11 flex-wrap">
                  {["Why Q2?", "Break down by region", "Forecast next quarter"].map((p) => (
                    <span key={p} className="px-3 py-1 rounded-full bg-brand-50 border border-brand-100 text-[11.5px] text-brand-700">
                      {p}
                    </span>
                  ))}
                </div>
              </div>
            </BrowserMock>
          </ShowcaseBlock>

          <ShowcaseBlock
            index={1}
            reverse
            label="02 · SQL"
            title="SQL you can trust — and edit."
            desc="Every answer ships with the exact SQL. Open it in the editor, tweak, save it as a metric your whole team can reuse."
            bullets={["Verified syntax for Postgres, MySQL, Snowflake, BigQuery", "One-click Open in SQL Editor", "Save as a reusable Metric"]}
          >
            <BrowserMock title="asklytics.app/sql">
              <div className="grid grid-cols-12 gap-3">
                <div className="col-span-4 rounded-xl bg-white/60 border border-brand-100/60 p-3 text-[11.5px] font-mono">
                  <div className="text-slate-500 mb-1.5">schema</div>
                  <div className="text-slate-800">▸ orders</div>
                  <div className="pl-3 text-slate-600">id, product, profit, …</div>
                  <div className="text-slate-800 mt-1">▸ customers</div>
                  <div className="pl-3 text-slate-600">id, segment, region</div>
                  <div className="text-slate-800 mt-1">▸ sessions</div>
                </div>
                <div className="col-span-8 rounded-xl bg-slate-900 p-4 font-mono text-[12px] leading-relaxed text-slate-100 shadow-inner">
                  <div className="text-slate-500 mb-2">— top products by profit, Q3 2025</div>
                  <div><span className="text-brand-300">SELECT</span> product, <span className="text-amber-300">SUM</span>(profit) <span className="text-brand-300">AS</span> profit</div>
                  <div><span className="text-brand-300">FROM</span> orders</div>
                  <div><span className="text-brand-300">WHERE</span> order_date {">="} <span className="text-emerald-300">&apos;2025-07-01&apos;</span></div>
                  <div><span className="text-brand-300">GROUP BY</span> product</div>
                  <div><span className="text-brand-300">ORDER BY</span> profit <span className="text-brand-300">DESC</span> <span className="text-brand-300">LIMIT</span> <span className="text-amber-300">6</span>;</div>
                  <div className="mt-3 flex items-center gap-2">
                    <span className="text-[10px] px-2 py-0.5 rounded-md bg-emerald-500/20 text-emerald-300">⌘↵ Run · 2.4s · 6 rows</span>
                  </div>
                </div>
              </div>
            </BrowserMock>
          </ShowcaseBlock>

          <ShowcaseBlock
            index={2}
            label="03 · Dashboards"
            title="Dashboards the AI builds for you."
            desc="Point AutoDash at any dataset. It detects the KPIs that matter, picks the right charts, lays it out, and lets you tweak — all in seconds."
            bullets={["AutoDash 3-step wizard", "12-column drag/resize grid", "Public share link + QR + embed"]}
          >
            <BrowserMock title="asklytics.app/dashboards/sales">
              <div className="grid grid-cols-3 gap-3">
                {[
                  { l: "Revenue", v: "$1.24M", d: "+12%", c: "from-brand-600 to-brand-400" },
                  { l: "Orders", v: "12,840", d: "+8%", c: "from-brand-500 to-brand-300" },
                  { l: "AOV", v: "$96.40", d: "+3%", c: "from-brand-400 to-brand-200" },
                ].map((k) => (
                  <div key={k.l} className="rounded-2xl bg-white/80 border border-brand-100/60 p-3.5">
                    <div className="text-[10px] uppercase tracking-wider text-slate-500 font-medium">{k.l}</div>
                    <div className={`text-2xl font-display bg-gradient-to-r ${k.c} bg-clip-text text-transparent mt-0.5`}>
                      {k.v}
                    </div>
                    <div className="text-[11px] text-emerald-700">{k.d}</div>
                  </div>
                ))}
                <div className="col-span-2 rounded-2xl bg-white/80 border border-brand-100/60 p-3.5">
                  <div className="text-[11px] text-slate-500 mb-1">Revenue trend</div>
                  <ResponsiveContainer width="100%" height={110}>
                    <AreaChart data={showcaseData}>
                      <defs>
                        <linearGradient id="scA" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0" stopColor="#C8623F" stopOpacity={0.5} />
                          <stop offset="1" stopColor="#C8623F" stopOpacity={0.02} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid stroke="rgba(78,36,25,0.06)" vertical={false} />
                      <Area type="monotone" dataKey="value" stroke="#C8623F" strokeWidth={2.4} fill="url(#scA)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
                <div className="rounded-2xl bg-white/80 border border-brand-100/60 p-3.5">
                  <div className="text-[11px] text-slate-500 mb-1">Channel mix</div>
                  <ResponsiveContainer width="100%" height={110}>
                    <PieChart>
                      <Pie data={pieData} dataKey="value" innerRadius={26} outerRadius={44} strokeWidth={0}>
                        {pieData.map((d, i) => (
                          <Cell key={i} fill={d.color} />
                        ))}
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="col-span-3 rounded-2xl bg-white/80 border border-brand-100/60 p-3.5">
                  <div className="text-[11px] text-slate-500 mb-1">Orders by week</div>
                  <ResponsiveContainer width="100%" height={90}>
                    <BarChart data={showcaseData}>
                      <CartesianGrid stroke="rgba(78,36,25,0.06)" vertical={false} />
                      <Bar dataKey="value" fill="#D4815E" radius={[6, 6, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </BrowserMock>
          </ShowcaseBlock>

          <ShowcaseBlock
            index={3}
            reverse
            label="04 · Reports"
            title="AI reports your team will actually read."
            desc="Generate a polished PDF, HTML, or DOCX report from any conversation. Shareable link. Reads like a senior analyst wrote it."
            bullets={["Narrative + charts + tables", "Public share links (7-day expiry)", "Brandable, exportable, embeddable"]}
          >
            <BrowserMock title="asklytics.app/reports/q3-review">
              <div className="rounded-2xl bg-white/90 border border-brand-100/60 p-6 shadow-sm font-display">
                <div className="text-[10px] uppercase tracking-[0.18em] text-brand-700 font-mono mb-2">QUARTERLY REVIEW</div>
                <h4 className="text-2xl text-slate-900 leading-tight">Q3 2025 — Profitability hit a 7-quarter high.</h4>
                <p className="text-[13.5px] text-slate-600 leading-relaxed mt-3 font-sans">
                  Net profit grew <span className="text-brand-700 font-semibold">24%</span> YoY, lifted by Aurora Mug and a 14%
                  decline in fulfillment cost. Marketing efficiency is the watch-item: paid-channel CAC rose 9%.
                </p>
                <div className="grid grid-cols-3 gap-3 mt-5">
                  {[
                    { l: "Net profit", v: "$486K" },
                    { l: "Gross margin", v: "62.4%" },
                    { l: "NPS", v: "+52" },
                  ].map((k) => (
                    <div key={k.l} className="rounded-xl bg-brand-50/60 border border-brand-100/60 p-2.5 font-sans">
                      <div className="text-[10px] uppercase text-brand-700">{k.l}</div>
                      <div className="text-lg font-semibold text-slate-900">{k.v}</div>
                    </div>
                  ))}
                </div>
                <div className="mt-5">
                  <ResponsiveContainer width="100%" height={90}>
                    <AreaChart data={showcaseData}>
                      <defs>
                        <linearGradient id="rpA" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0" stopColor="#C8623F" stopOpacity={0.4} />
                          <stop offset="1" stopColor="#C8623F" stopOpacity={0.02} />
                        </linearGradient>
                      </defs>
                      <Area type="monotone" dataKey="value" stroke="#C8623F" strokeWidth={2.4} fill="url(#rpA)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </BrowserMock>
          </ShowcaseBlock>
        </div>
      </div>
    </section>
  );
};

export default Showcase;
