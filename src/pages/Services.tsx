import { Layout } from "@/components/Layout";
import { SEO } from "@/components/SEO";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight, Target, Database, Send, CalendarCheck, Workflow,
  CheckCircle2, Building2, BadgeCheck, Linkedin, Mail, Repeat,
  CalendarPlus, BarChart3, Cloud, ShieldCheck, Users, Rocket,
  Zap, TrendingUp,
} from "lucide-react";

const reveal = (delay = 0) => ({
  initial:     { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport:    { once: true },
  transition:  { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] as const },
});

/* ─── Data ─── */
const SERVICES = [
  {
    n: "01", Icon: Target,
    title: "Targeted Lead Research",
    description: "We identify your ideal customers based on:",
    bullets: [
      { Icon: Building2, text: "Industry, geography, company size" },
      { Icon: BadgeCheck, text: "Decision-makers (CXO, founders, IT heads, etc.)" },
      { Icon: BarChart3, text: "Buying intent signals" },
    ],
  },
  {
    n: "02", Icon: Database,
    title: "Prospect List Building",
    description: "Clean, verified, and enriched data including:",
    bullets: [
      { Icon: Mail, text: "Email IDs (validated)" },
      { Icon: Linkedin, text: "LinkedIn profiles" },
      { Icon: Building2, text: "Company insights" },
    ],
  },
  {
    n: "03", Icon: Send,
    title: "Multi-Channel Outreach",
    description: "We run campaigns across:",
    bullets: [
      { Icon: Linkedin, text: "LinkedIn (connection + messaging)" },
      { Icon: Mail, text: "Cold email campaigns" },
      { Icon: Repeat, text: "Follow-ups & nurturing sequences" },
    ],
  },
  {
    n: "04", Icon: CalendarCheck,
    title: "Appointment Setting",
    description: "We don't just generate leads—we book meetings directly into your calendar with interested prospects.",
    bullets: [
      { Icon: CalendarPlus, text: "Meetings booked into your calendar" },
      { Icon: BadgeCheck, text: "Pre-qualified, interested prospects" },
    ],
  },
  {
    n: "05", Icon: Workflow,
    title: "CRM & Pipeline Management",
    description: "Integration with tools like HubSpot and Pipedrive. Track every interaction, optimize conversion, and scale efficiently.",
    bullets: [
      { Icon: CheckCircle2, text: "HubSpot" },
      { Icon: CheckCircle2, text: "Pipedrive" },
      { Icon: BarChart3, text: "Track every interaction, optimize conversion, and scale efficiently" },
    ],
  },
];

const AUDIENCE = [
  { Icon: Cloud,       title: "B2B SaaS Companies" },
  { Icon: ShieldCheck, title: "IT / Cloud / Cybersecurity Service Providers" },
  { Icon: Users,       title: "Agencies & Consultants" },
  { Icon: Rocket,      title: "Startups Looking to Scale Outbound Sales" },
];

const STEPS = [
  { n: "01", title: "Define ICP (Ideal Customer Profile)" },
  { n: "02", title: "Build & verify prospect database" },
  { n: "03", title: "Craft personalized messaging" },
  { n: "04", title: "Launch outreach campaigns" },
  { n: "05", title: "Optimize & scale based on response" },
];

const REASONS = [
  "Data-driven targeting (no random spam)",
  "High deliverability email systems",
  "Personalization at scale",
  "Focus on qualified meetings, not just leads",
  "Transparent reporting",
];

const STATS = [
  { value: "5–15%",       label: "Reply rates",                                            Icon: TrendingUp },
  { value: "10–30",       label: "Qualified meetings / month (depending on niche)",         Icon: CalendarCheck },
  { value: "Consistent",  label: "Pipeline growth",                                         Icon: BarChart3 },
];

/* ══════════════════════════════════════
   PAGE
══════════════════════════════════════ */
const Services = () => (
  <Layout>
    <SEO
      title="Services — Lead Generation & Prospecting | Solutionsoftech"
      description="Targeted lead research, verified prospect lists, multi-channel outreach, appointment setting, and CRM & pipeline management."
    />

    {/* ── Hero ── */}
    <section className="relative section-padding section-divider overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent" />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 60% 50% at 50% 0%, hsl(223 99% 48% / 0.07) 0%, transparent 65%)" }}
      />
      <div className="container-enterprise relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <span className="eyebrow">Lead Generation & Prospecting Services</span>
          <h1
            className="mt-5 font-bold leading-[1.04] tracking-[-0.03em] text-foreground"
            style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(2rem, 5vw, 3.5rem)" }}
          >
            Predictable B2B Pipeline.{" "}
            Qualified Leads.{" "}
            <span className="text-gradient-accent">Real Conversations.</span>
          </h1>
          <p className="mt-6 text-lg text-muted-foreground leading-relaxed max-w-2xl">
            We help you connect with decision-makers, generate high-quality leads, and build a consistent
            sales pipeline—so your team focuses only on closing.
          </p>
          <p className="mt-3 text-base text-muted-foreground/75 leading-relaxed max-w-2xl">
            End-to-end outbound prospecting using data, automation, and personalization across LinkedIn,
            email, and multi-channel outreach.
          </p>
          <div className="mt-8">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 h-11 rounded-lg bg-accent text-accent-foreground px-7 text-sm font-semibold hover:bg-accent/85 transition-colors"
            >
              Book a Strategy Call <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>

    {/* ── Services ── */}
    <section className="section-padding section-divider bg-surface">
      <div className="container-enterprise">
        <motion.div {...reveal()} className="max-w-2xl">
          <p className="eyebrow">What We Do</p>
          <h2 className="heading-section mt-3">Five capabilities. One complete pipeline.</h2>
        </motion.div>

        <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {SERVICES.map((s, i) => (
            <motion.article key={s.title} {...reveal(i * 0.07)} className="card-base p-6 flex flex-col gap-4 group cursor-default">
              <div className="flex items-start justify-between">
                <div className="h-10 w-10 rounded-lg bg-accent-soft flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-accent-foreground transition-colors duration-200">
                  <s.Icon className="h-5 w-5" />
                </div>
                <span className="text-[11px] font-semibold text-muted-foreground/55 tracking-wider">{s.n}</span>
              </div>
              <h3 className="text-[1rem] font-semibold text-foreground leading-snug">{s.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{s.description}</p>
              {s.bullets.length > 0 && (
                <ul className="space-y-2">
                  {s.bullets.map((b) => (
                    <li key={b.text} className="flex items-start gap-2.5 text-sm text-foreground/80">
                      <b.Icon className="h-4 w-4 text-accent shrink-0 mt-0.5" />
                      {b.text}
                    </li>
                  ))}
                </ul>
              )}
            </motion.article>
          ))}
        </div>
      </div>
    </section>

    {/* ── Who Is This For ── */}
    <section className="section-padding section-divider">
      <div className="container-enterprise">
        <motion.div {...reveal()} className="max-w-2xl">
          <p className="eyebrow"><Users className="h-3.5 w-3.5" /> Who Is This For?</p>
          <h2 className="heading-section mt-3">Built for revenue teams that need results</h2>
        </motion.div>
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {AUDIENCE.map((a, i) => (
            <motion.div key={a.title} {...reveal(i * 0.08)} className="card-base p-6 flex flex-col gap-4 group cursor-default">
              <div className="h-10 w-10 rounded-lg bg-accent-soft flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-accent-foreground transition-colors duration-200">
                <a.Icon className="h-5 w-5" />
              </div>
              <p className="text-sm font-semibold text-foreground leading-snug">{a.title}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* ── Approach ── */}
    <section className="section-padding section-divider bg-surface">
      <div className="container-enterprise">
        <motion.div {...reveal()} className="max-w-2xl">
          <p className="eyebrow"><Workflow className="h-3.5 w-3.5" /> Our Approach</p>
          <h2 className="heading-section mt-3">Five steps to a working outbound engine</h2>
        </motion.div>

        <div className="mt-14 hidden lg:grid grid-cols-5 gap-6 relative">
          <div className="absolute top-[2.4rem] left-[calc(10%+2.5rem)] right-[calc(10%+2.5rem)] h-px">
            <div className="h-full w-full bg-border" />
            <motion.div
              initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }}
              transition={{ duration: 1.4, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 bg-gradient-to-r from-accent/50 via-accent to-accent/50"
              style={{ transformOrigin: "left" }}
            />
          </div>
          {STEPS.map((s, i) => (
            <motion.div key={s.n} {...reveal(i * 0.1)} className="flex flex-col items-center text-center group">
              <div className="relative z-10 h-[4.8rem] w-[4.8rem] rounded-full border-2 border-border bg-background flex flex-col items-center justify-center group-hover:border-accent transition-colors duration-200 mb-4">
                <span className="text-[10px] font-semibold text-muted-foreground/50 leading-none mb-0.5">Step</span>
                <span className="text-xl font-bold text-accent leading-none">{s.n}</span>
              </div>
              <p className="text-sm font-medium text-foreground leading-snug">{s.title}</p>
            </motion.div>
          ))}
        </div>
        <div className="mt-10 lg:hidden space-y-3">
          {STEPS.map((s, i) => (
            <motion.div key={s.n} {...reveal(i * 0.08)} className="card-base px-5 py-4 flex items-center gap-4">
              <div className="h-10 w-10 rounded-full border-2 border-border flex items-center justify-center shrink-0">
                <span className="text-sm font-bold text-accent">{s.n}</span>
              </div>
              <p className="text-sm font-medium text-foreground leading-snug">{s.title}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* ── Why Choose Us ── */}
    <section className="section-padding section-divider">
      <div className="container-enterprise">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          <motion.div {...reveal()}>
            <p className="eyebrow"><Zap className="h-3.5 w-3.5" /> Why Choose Us?</p>
            <h2 className="heading-section mt-3">Engineered for replies, meetings, and revenue</h2>
          </motion.div>
          <div className="space-y-3">
            {REASONS.map((r, i) => (
              <motion.div key={r} {...reveal(i * 0.08)} className="card-base px-5 py-4 flex items-center gap-4 group cursor-default">
                <div className="h-8 w-8 rounded-md bg-accent-soft flex items-center justify-center text-accent shrink-0 group-hover:bg-accent group-hover:text-accent-foreground transition-colors duration-200">
                  <CheckCircle2 className="h-4 w-4" />
                </div>
                <span className="text-sm font-medium text-foreground">{r}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>

    {/* ── Results ── */}
    <section className="section-padding section-divider bg-surface">
      <div className="container-enterprise">
        <motion.div {...reveal()} className="max-w-2xl">
          <p className="eyebrow"><BarChart3 className="h-3.5 w-3.5" /> Results You Can Expect</p>
          <h2 className="heading-section mt-3">Outcomes our clients see</h2>
        </motion.div>
        <div className="mt-12 grid md:grid-cols-3 gap-4">
          {STATS.map((s, i) => (
            <motion.div key={s.label} {...reveal(i * 0.1)} className="card-base p-7 flex flex-col gap-4 cursor-default">
              <div className="h-10 w-10 rounded-lg bg-accent-soft flex items-center justify-center text-accent">
                <s.Icon className="h-5 w-5" />
              </div>
              <div>
                <div className="text-4xl font-bold text-foreground tracking-tight" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                  {s.value}
                </div>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.label}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* ── Final CTA ── */}
    <section className="section-padding section-divider">
      <div className="container-enterprise">
        <motion.div
          {...reveal()}
          className="relative rounded-2xl border border-border bg-card overflow-hidden px-8 py-16 md:px-14 md:py-20 text-center"
        >
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent" />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ background: "radial-gradient(ellipse 70% 60% at 50% 0%, hsl(223 99% 48% / 0.07) 0%, transparent 65%)" }}
          />
          <div className="relative max-w-2xl mx-auto">
            <h2
              className="text-3xl md:text-4xl font-bold text-foreground leading-[1.06] tracking-[-0.025em]"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Ready to generate high-quality leads on autopilot?
            </h2>
            <p className="mt-5 text-base text-muted-foreground leading-relaxed">
              Book a free strategy call and see how we can build your outbound engine.
            </p>
            <div className="mt-8 flex flex-wrap gap-4 justify-center items-center">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 h-11 rounded-lg bg-accent text-accent-foreground px-7 text-sm font-semibold hover:bg-accent/85 transition-colors"
              >
                Book a Free Strategy Call <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="mt-8 pt-6 border-t border-border flex flex-wrap items-center justify-center gap-5 text-sm text-muted-foreground">
              <a href="mailto:amit@solutionsoftech.com" className="hover:text-foreground transition-colors flex items-center gap-2">
                <Mail className="h-4 w-4" /> amit@solutionsoftech.com
              </a>
              <span className="h-1 w-1 rounded-full bg-border" />
              <a href="tel:+918851283166" className="hover:text-foreground transition-colors">
                +91 88512 83166
              </a>
            </div>
          </div>
          <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent" />
        </motion.div>
      </div>
    </section>
  </Layout>
);

export default Services;
