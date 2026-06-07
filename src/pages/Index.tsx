import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight, Target, Database, Send, CalendarCheck, Workflow,
  CheckCircle2, BarChart3, Zap, TrendingUp,
  Cloud, ShieldCheck, Users, Rocket, Linkedin, Mail, Phone,
} from "lucide-react";
import { Layout } from "@/components/Layout";
import { SEO } from "@/components/SEO";
import wallpaper from "@/assets/wallpaper.png";

const reveal = (delay = 0) => ({
  initial:     { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport:    { once: true },
  transition:  { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] as const },
});

/* ══════════════════════════════════════
   HERO — wallpaper.png full-screen bg
   Left-aligned content · parallax · cinematic
══════════════════════════════════════ */
const Hero = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });

  /* Wallpaper moves up 12% as user scrolls — subtle cinematic parallax */
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);

  /* Content fades and rises slightly on scroll */
  const contentY = useTransform(scrollYProgress, [0, 0.6], [0, 28]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.55], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative flex items-center min-h-[calc(100vh-4rem)] overflow-hidden"
    >
      {/* ── Wallpaper image — fills section, extends ±12% for parallax room ── */}
      <motion.div
        className="absolute inset-x-0 pointer-events-none select-none"
        style={{ y: bgY, top: "-12%", bottom: "-12%" }}
        aria-hidden
      >
        <img
          src={wallpaper}
          alt=""
          fetchPriority="high"
          loading="eager"
          decoding="async"
          className="w-full h-full object-cover"
          style={{ objectPosition: "center right" }}
        />
      </motion.div>

      {/* ── Overlay 1: left-to-right gradient
           Dark on left (text readable) → transparent on right (globe visible) ── */}
      <div
        className="absolute inset-0 z-10 pointer-events-none"
        style={{
          background:
            "linear-gradient(to right," +
            " hsl(222 60% 5% / 0.97) 0%," +
            " hsl(222 55% 6% / 0.92) 28%," +
            " hsl(222 50% 7% / 0.72) 52%," +
            " hsl(222 45% 8% / 0.30) 72%," +
            " hsl(222 40% 9% / 0.06) 88%," +
            " transparent 100%)",
        }}
      />

      {/* ── Overlay 2: bottom vignette — anchors the content visually ── */}
      <div
        className="absolute inset-x-0 bottom-0 h-44 z-10 pointer-events-none"
        style={{
          background: "linear-gradient(to top, hsl(222 60% 5% / 0.65) 0%, transparent 100%)",
        }}
      />

      {/* ── Overlay 3: very subtle overall tint for cinematic depth ── */}
      <div
        className="absolute inset-0 z-10 pointer-events-none"
        style={{ background: "hsl(222 50% 4% / 0.08)" }}
      />

      {/* ── Hero content — LEFT-aligned ── */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="container-enterprise relative z-20 py-24 lg:py-32"
      >
        <div className="max-w-[42rem]">

          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <span
              className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em]"
              style={{
                border: "1px solid hsl(215 30% 38%)",
                background: "hsl(222 50% 10% / 0.55)",
                backdropFilter: "blur(12px)",
                WebkitBackdropFilter: "blur(12px)",
                color: "hsl(215 30% 80%)",
              }}
            >
              <span
                className="h-1.5 w-1.5 rounded-full animate-pulse-glow"
                style={{ background: "hsl(223 80% 65%)" }}
              />
              B2B Lead Generation & Prospecting
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            className="mt-8 font-bold leading-[1.04] tracking-[-0.035em] text-white"
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "clamp(2.3rem, 5.5vw, 4rem)",
              textShadow: "0 2px 32px hsl(222 60% 4% / 0.6)",
            }}
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            Predictable B2B Pipeline.{" "}
            Qualified Leads.{" "}
            <br className="hidden sm:block" />
            {/* Lighter blue gradient — pops on dark background */}
            <span
              style={{
                background: "linear-gradient(135deg, hsl(218 100% 72%) 0%, hsl(200 95% 75%) 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Real Conversations.
            </span>
          </motion.h1>

          {/* Description */}
          <motion.p
            className="mt-7 text-lg leading-[1.75] max-w-[30rem]"
            style={{ color: "hsl(215 22% 76%)" }}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.22 }}
          >
            We help you connect with decision-makers, generate high-quality leads, and build a
            consistent sales pipeline—so your team focuses only on closing.
          </motion.p>

          {/* Subheadline */}
          <motion.p
            className="mt-4 text-[0.9375rem] leading-relaxed max-w-[28rem]"
            style={{ color: "hsl(215 16% 58%)" }}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.32 }}
          >
            End-to-end outbound prospecting using data, automation, and personalization across
            LinkedIn, email, and multi-channel outreach.
          </motion.p>

          {/* CTA */}
          <motion.div
            className="mt-10 flex flex-wrap gap-3"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.42 }}
          >
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 h-11 rounded-lg text-white px-7 text-sm font-semibold transition-all duration-150"
              style={{
                background: "hsl(223 99% 48%)",
                boxShadow: "0 4px 24px -6px hsl(223 99% 48% / 0.55)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.background = "hsl(223 99% 42%)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.background = "hsl(223 99% 48%)";
              }}
            >
              Book a free strategy call <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>

          {/* Channel pills */}
          <motion.div
            className="mt-10 flex flex-wrap gap-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.56 }}
          >
            {[
              { Icon: Linkedin, label: "LinkedIn" },
              { Icon: Mail,     label: "Email" },
              { Icon: Phone,    label: "Multi-Channel" },
            ].map(({ Icon, label }) => (
              <span
                key={label}
                className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-medium"
                style={{
                  border: "1px solid hsl(215 20% 30%)",
                  background: "hsl(222 50% 8% / 0.55)",
                  backdropFilter: "blur(8px)",
                  WebkitBackdropFilter: "blur(8px)",
                  color: "hsl(215 20% 68%)",
                }}
              >
                <Icon className="h-3.5 w-3.5" style={{ color: "hsl(223 80% 68%)" }} />
                {label}
              </span>
            ))}
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

/* ══════════════════════════════════════
   SERVICES — white bg, clean cards
══════════════════════════════════════ */
const SERVICES = [
  {
    n: "01", Icon: Target,
    title: "Targeted Lead Research",
    description: "We identify your ideal customers based on:",
    bullets: [
      "Industry, geography, company size",
      "Decision-makers (CXO, founders, IT heads, etc.)",
      "Buying intent signals",
    ],
    note: null,
  },
  {
    n: "02", Icon: Database,
    title: "Prospect List Building",
    description: "Clean, verified, and enriched data including:",
    bullets: ["Email IDs (validated)", "LinkedIn profiles", "Company insights"],
    note: null,
  },
  {
    n: "03", Icon: Send,
    title: "Multi-Channel Outreach",
    description: "We run campaigns across:",
    bullets: [
      "LinkedIn (connection + messaging)",
      "Cold email campaigns",
      "Follow-ups & nurturing sequences",
    ],
    note: null,
  },
  {
    n: "04", Icon: CalendarCheck,
    title: "Appointment Setting",
    description:
      "We don't just generate leads—we book meetings directly into your calendar with interested prospects.",
    bullets: [],
    note: null,
  },
  {
    n: "05", Icon: Workflow,
    title: "CRM & Pipeline Management",
    description: "Integration with tools like:",
    bullets: ["HubSpot", "Pipedrive"],
    note: "Track every interaction, optimize conversion, and scale efficiently.",
  },
];

const ServicesSection = () => (
  <section
    id="services"
    className="relative section-padding section-divider border-t border-[hsl(214_22%_90%)] bg-[hsl(214_26%_97%)]"
  >
    <div className="container-enterprise">
      <motion.div {...reveal()} className="max-w-2xl">
        <p className="eyebrow">Services</p>
        <h2 className="heading-section mt-3">Lead Generation & Prospecting Services</h2>
      </motion.div>

      <div className="mt-12 md:mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
        {SERVICES.map((s, i) => (
          <motion.article
            key={s.title}
            {...reveal(i * 0.07)}
            className="group card-enterprise-light p-6 md:p-7 flex flex-col gap-4 cursor-default"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="icon-ring-minimal h-10 w-10 shrink-0">
                <s.Icon className="h-5 w-5" strokeWidth={1.75} />
              </div>
              <span className="text-[11px] font-semibold tabular-nums tracking-wider text-[hsl(220_12%_66%)]">
                {s.n}
              </span>
            </div>

            <h3 className="text-[0.9375rem] font-semibold leading-snug text-[hsl(222_50%_10%)]">
              {s.title}
            </h3>

            <p className="text-sm text-muted-foreground leading-relaxed">{s.description}</p>

            {s.bullets.length > 0 && (
              <ul className="space-y-1.5">
                {s.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2.5 text-sm text-[hsl(222_30%_24%)]">
                    <span className="mt-[6px] h-1.5 w-1.5 rounded-full bg-accent shrink-0" />
                    {b}
                  </li>
                ))}
              </ul>
            )}

            {s.note && (
              <p className="text-sm text-muted-foreground leading-relaxed border-t border-border/80 pt-3 mt-1">
                {s.note}
              </p>
            )}
          </motion.article>
        ))}

        {/* CTA card */}
        <motion.div
          {...reveal(SERVICES.length * 0.07)}
          className="group card-enterprise-light p-6 md:p-7 flex flex-col justify-between min-h-[220px] bg-gradient-to-br from-[hsl(225_100%_99%)] to-white"
        >
          <div>
            <p className="text-sm font-semibold text-[hsl(222_50%_10%)]">
              Ready to build your pipeline?
            </p>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
              Book a free strategy call and see how we can build your outbound engine.
            </p>
          </div>
          <Link
            to="/contact"
            className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-accent hover:text-[hsl(223_99%_42%)] transition-colors"
          >
            Book a strategy call <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>
      </div>
    </div>
  </section>
);

/* ══════════════════════════════════════
   WHO IS THIS FOR — Canvas Cloud bg
══════════════════════════════════════ */
const AUDIENCE = [
  { Icon: Cloud,       title: "B2B SaaS Companies" },
  { Icon: ShieldCheck, title: "IT / Cloud / Cybersecurity Service Providers" },
  { Icon: Users,       title: "Agencies & Consultants" },
  { Icon: Rocket,      title: "Startups Looking to Scale Outbound Sales" },
];

const WhoSection = () => (
  <section
    id="who-is-this-for"
    className="relative section-padding section-divider border-t border-[hsl(214_22%_90%)] bg-white"
  >
    <div className="container-enterprise">
      <motion.div {...reveal()} className="max-w-2xl">
        <p className="eyebrow">Who Is This For</p>
        <h2 className="heading-section mt-3">Built for revenue teams that need results</h2>
      </motion.div>

      <div className="mt-12 md:mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
        {AUDIENCE.map((a, i) => (
          <motion.div
            key={a.title}
            {...reveal(i * 0.08)}
            className="group card-enterprise-light p-6 md:p-7 flex flex-col gap-4 cursor-default"
          >
            <div className="icon-ring-minimal h-10 w-10 shrink-0">
              <a.Icon className="h-5 w-5" strokeWidth={1.75} />
            </div>
            <p className="text-sm font-semibold leading-snug text-[hsl(222_50%_10%)]">
              {a.title}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

/* ══════════════════════════════════════
   OUR APPROACH — white bg
══════════════════════════════════════ */
const STEPS = [
  { n: "01", title: "Define ICP (Ideal Customer Profile)" },
  { n: "02", title: "Build & verify prospect database" },
  { n: "03", title: "Craft personalized messaging" },
  { n: "04", title: "Launch outreach campaigns" },
  { n: "05", title: "Optimize & scale based on response" },
];

const ApproachSection = () => (
  <section
    id="approach"
    className="relative section-padding section-divider border-t border-[hsl(214_22%_90%)] bg-[hsl(214_28%_97.5%)]"
  >
    <div className="container-enterprise">
      <motion.div {...reveal()} className="max-w-2xl mx-auto lg:mx-0 flex flex-col items-center lg:items-start text-center lg:text-left">
        <p className="eyebrow">Our Approach</p>
        <h2 className="heading-section mt-3">Five steps to a working outbound engine</h2>
      </motion.div>

      {/* Desktop horizontal */}
      <div className="mt-14 md:mt-16 hidden lg:block relative">
        <div className="absolute top-[2.4rem] left-[calc(10%+2.5rem)] right-[calc(10%+2.5rem)] h-[3px] overflow-visible pointer-events-none">
          <div
            className="absolute inset-0 rounded-full opacity-70 blur-md"
            style={{
              background: "linear-gradient(90deg, hsl(223 99% 48% / 0), hsl(223 99% 48% / 0.45), hsl(223 99% 48% / 0))",
            }}
          />
          <div className="absolute inset-0 h-px top-1/2 -translate-y-1/2 bg-[hsl(214_18%_88%)]" />
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.4, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 top-1/2 -translate-y-1/2 h-[2px]"
            style={{
              background: "linear-gradient(90deg, hsl(223 99% 48% / 0.35), hsl(223 99% 48%), hsl(223 99% 48% / 0.35))",
              transformOrigin: "left",
              boxShadow: "0 0 24px 2px hsl(223 99% 48% / 0.25)",
            }}
          />
        </div>

        <div className="grid grid-cols-5 gap-3 xl:gap-4">
          {STEPS.map((s, i) => (
            <motion.div
              key={s.n}
              {...reveal(i * 0.1)}
              className="flex flex-col items-center text-center group"
            >
              <div
                className="relative z-10 h-[4.75rem] w-[4.75rem] rounded-full border-2 bg-white flex flex-col items-center justify-center mb-5 transition-all duration-300 shadow-[0_0_0_1px_hsl(223_99%_48%_/0.06),0_8px_28px_-10px_hsl(223_99%_48%_/0.18)] border-[hsl(214_18%_88%)] group-hover:border-[hsl(223_99%_48%)] group-hover:shadow-[0_0_0_1px_hsl(223_99%_48%_/0.12),0_0_36px_-6px_hsl(223_99%_48%_/0.35)]"
              >
                <span className="text-[10px] font-semibold text-[hsl(220_12%_58%)]">Step</span>
                <span className="text-xl font-bold text-accent leading-none">{s.n}</span>
              </div>
              <p className="text-sm font-medium leading-snug text-[hsl(222_50%_10%)] max-w-[11.5rem]">
                {s.title}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Mobile vertical */}
      <div className="mt-10 md:mt-12 lg:hidden space-y-3">
        {STEPS.map((s, i) => (
          <motion.div
            key={s.n}
            {...reveal(i * 0.08)}
            className="group card-enterprise-light px-5 py-4 flex items-center gap-4"
          >
            <div className="h-10 w-10 rounded-full border-2 border-[hsl(214_18%_86%)] bg-white flex items-center justify-center shrink-0 shadow-[0_0_20px_-6px_hsl(223_99%_48%_/0.25)] group-hover:border-accent/40 transition-colors">
              <span className="text-sm font-bold text-accent">{s.n}</span>
            </div>
            <p className="text-sm font-medium leading-snug text-[hsl(222_50%_10%)]">{s.title}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

/* ══════════════════════════════════════
   WHY CHOOSE US — Canvas Cloud bg
══════════════════════════════════════ */
const REASONS = [
  "Data-driven targeting (no random spam)",
  "High deliverability email systems",
  "Personalization at scale",
  "Focus on qualified meetings, not just leads",
  "Transparent reporting",
];

const WhyUsSection = () => (
  <section
    id="why-choose-us"
    className="relative section-padding section-divider border-t border-[hsl(214_22%_90%)] bg-[hsl(214_30%_96%)]"
  >
    <div className="container-enterprise">
      <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 xl:gap-24 items-start">
        <motion.div {...reveal()} className="lg:pr-4">
          <p className="eyebrow">
            <Zap className="h-3.5 w-3.5 shrink-0" strokeWidth={2} /> Why Choose Us
          </p>
          <h2 className="heading-section mt-3">Engineered for replies, meetings, and revenue</h2>
        </motion.div>

        <div className="space-y-3 md:space-y-3.5 w-full max-w-xl lg:max-w-none lg:ml-auto">
          {REASONS.map((r, i) => (
            <motion.div
              key={r}
              {...reveal(i * 0.08)}
              className="group card-enterprise-light px-5 py-4 md:px-6 md:py-4 flex items-center gap-4 cursor-default"
            >
              <div className="icon-ring-minimal h-8 w-8 shrink-0 rounded-full">
                <CheckCircle2 className="h-4 w-4" strokeWidth={2} />
              </div>
              <span className="text-sm font-medium text-[hsl(222_50%_10%)] leading-snug">{r}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

/* ══════════════════════════════════════
   RESULTS — dark navy section
══════════════════════════════════════ */
const STATS = [
  { value: "5–15%",       label: "Reply rates",                                    Icon: TrendingUp },
  { value: "10–30",       label: "Qualified meetings / month (depending on niche)", Icon: CalendarCheck },
  { value: "Consistent",  label: "Pipeline growth",                                 Icon: BarChart3 },
];

const ResultsSection = () => (
  <section
    id="results"
    className="relative section-padding overflow-hidden border-t border-[hsl(222_35%_18%)]"
    style={{ background: "hsl(222 58% 5.5%)" }}
  >
    {/* Very subtle dot pattern */}
    <div
      className="absolute inset-0 pointer-events-none opacity-[0.22]"
      style={{
        backgroundImage: "radial-gradient(hsl(222 28% 22%) 1px, transparent 1px)",
        backgroundSize: "28px 28px",
      }}
    />
    {/* Top blue glow */}
    <div
      className="absolute inset-0 pointer-events-none"
      style={{
        background:
          "radial-gradient(ellipse 70% 45% at 50% -10%, hsl(223 99% 48% / 0.18) 0%, transparent 62%), radial-gradient(ellipse 50% 35% at 80% 100%, hsl(223 99% 48% / 0.06) 0%, transparent 55%)",
      }}
    />

    <div className="container-enterprise relative z-10">
      <motion.div {...reveal()} className="max-w-2xl">
        <p className="eyebrow">
          <BarChart3 className="h-3.5 w-3.5" strokeWidth={2} /> Results
        </p>
        <h2
          className="mt-3 text-3xl md:text-4xl font-bold leading-[1.08] tracking-[-0.025em] text-[hsl(210_22%_96%)]"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          Results you can expect
        </h2>
      </motion.div>

      <div className="mt-12 md:mt-14 grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5">
        {STATS.map((s, i) => (
          <motion.div
            key={s.label}
            {...reveal(i * 0.1)}
            className="stat-card-glow p-7 md:p-8 flex flex-col gap-4 group cursor-default"
          >
            <div className="h-10 w-10 rounded-lg border border-[hsl(223_99%_48%_/0.2)] bg-[hsl(223_99%_48%_/0.1)] flex items-center justify-center">
              <s.Icon className="h-5 w-5 text-[hsl(225_85%_72%)]" strokeWidth={1.75} />
            </div>
            <div>
              <div
                className="text-4xl md:text-[2.5rem] font-bold leading-none tracking-tight text-[hsl(210_22%_96%)]"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                {s.value}
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-[hsl(215_18%_62%)]">
                {s.label}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

/* ══════════════════════════════════════
   FINAL CTA — white bg, dark card
══════════════════════════════════════ */
const FinalCTA = () => (
  <section className="relative section-padding section-divider border-t border-[hsl(214_22%_90%)] bg-white">
    <div className="container-enterprise">
      <motion.div
        {...reveal()}
        className="relative rounded-[1.75rem] md:rounded-[2rem] overflow-hidden px-6 py-14 sm:px-10 md:px-14 md:py-20 text-center border border-[hsl(222_32%_22%)] shadow-[0_0_0_1px_hsl(223_99%_48%_/0.08),0_24px_64px_-24px_hsl(222_60%_4%_/0.55)]"
        style={{ background: "hsl(222 52% 7%)" }}
      >
        {/* Blue top line */}
        <div
          className="absolute inset-x-0 top-0 h-px"
          style={{ background: "linear-gradient(90deg, transparent, hsl(223 99% 48% / 0.85), transparent)" }}
        />
        {/* Wave / ambient glow */}
        <div
          className="absolute -left-1/4 right-0 top-[18%] h-[120%] pointer-events-none opacity-90"
          style={{
            background:
              "radial-gradient(ellipse 90% 42% at 50% 0%, hsl(223 99% 48% / 0.22) 0%, transparent 55%), radial-gradient(ellipse 60% 35% at 20% 80%, hsl(223 90% 50% / 0.08) 0%, transparent 50%)",
          }}
        />
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.35]"
          style={{
            background:
              "linear-gradient(105deg, transparent 0%, hsl(223 99% 48% / 0.06) 38%, hsl(223 99% 48% / 0.12) 50%, hsl(223 99% 48% / 0.05) 62%, transparent 100%)",
          }}
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: "radial-gradient(ellipse 85% 55% at 50% -20%, hsl(223 99% 48% / 0.2) 0%, transparent 60%)",
          }}
        />

        <div className="relative max-w-2xl mx-auto">
          <h2
            className="text-3xl md:text-4xl lg:text-[2.75rem] font-bold leading-[1.06] tracking-[-0.03em] text-[hsl(210_22%_96%)]"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Ready to generate high-quality leads on autopilot?
          </h2>
          <p className="mt-6 text-base leading-relaxed max-w-xl mx-auto text-[hsl(215_16%_68%)]">
            Book a free strategy call and see how we can build your outbound engine.
          </p>
          <div className="mt-9 md:mt-10">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 h-12 rounded-xl bg-[hsl(223_99%_48%)] text-white px-8 md:px-9 text-sm font-semibold transition-all duration-150 hover:bg-[hsl(223_99%_42%)] shadow-[0_4px_28px_-4px_hsl(223_99%_48%_/0.55),0_0_0_1px_hsl(223_99%_48%_/0.2)]"
            >
              Book a free strategy call <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Blue bottom line */}
        <div
          className="absolute inset-x-0 bottom-0 h-px"
          style={{ background: "linear-gradient(90deg, transparent, hsl(223 99% 48% / 0.45), transparent)" }}
        />
      </motion.div>
    </div>
  </section>
);

/* ══════════════════════════════════════
   PAGE
══════════════════════════════════════ */
const Index = () => (
  <Layout>
    <SEO
      title="Solutionsoftech — B2B Lead Generation & Prospecting"
      description="Predictable B2B pipeline, qualified leads, real conversations. End-to-end outbound prospecting across LinkedIn, email, and multi-channel outreach."
    />
    <Hero />
    <ServicesSection />
    <WhoSection />
    <ApproachSection />
    <WhyUsSection />
    <ResultsSection />
    <FinalCTA />
  </Layout>
);

export default Index;
