import { Layout } from "@/components/Layout";
import { SEO } from "@/components/SEO";
import { PageHeader } from "@/components/PageHeader";
import { FinalCTA } from "@/components/home/FinalCTA";
import { Quote, TrendingDown, Clock, Banknote, ShieldCheck } from "lucide-react";

const cases = [
  {
    sector: "Manufacturing",
    client: "National automotive components manufacturer · 14 plants",
    challenge: "Frequent plant-floor outages, OT/IT silos, and inconsistent network architecture across geographies leading to lost production hours and rising operational risk.",
    limitations: "Aging core switching, unsegmented OT zones, no centralized observability, single ISP dependency at branch plants.",
    approach: "Designed an industrial DMZ reference architecture, standardized SD-WAN with dual-carrier resilience, deployed edge observability, and segmented OT traffic with identity-aware policies.",
    stack: ["Cisco Catalyst · Meraki SD-WAN", "Fortinet NGFW", "Splunk Observability", "Industrial DMZ design"],
    metrics: [
      { icon: TrendingDown, label: "Reduction in unplanned downtime", value: "40%" },
      { icon: Clock, label: "Plant rollout time", value: "3 weeks" },
      { icon: Banknote, label: "Annual operational savings", value: "₹1.8 Cr" },
    ],
    quote: "Our plant-floor networks finally behave like one system. Their team operates with the same discipline as our manufacturing line.",
    quoteRole: "Head of IT, Automotive OEM",
  },
  {
    sector: "Retail",
    client: "Multi-location retail chain · 220 stores · 4 distribution centres",
    challenge: "POS outages during peak hours, slow store openings, and rising PCI compliance burden across an inconsistent multi-vendor network footprint.",
    limitations: "Variable store networking, exposed PCI scope, no centralized monitoring, manual store-onboarding process taking 10+ days.",
    approach: "Engineered a store-in-a-box reference design, automated zero-touch provisioning, and reduced PCI scope through targeted segmentation.",
    stack: ["Meraki SD-WAN", "Cloud-hosted POS backplane", "Zero-touch provisioning", "PCI-aligned segmentation"],
    metrics: [
      { icon: Banknote, label: "Annual infrastructure savings", value: "₹25 L" },
      { icon: Clock, label: "New store onboarding", value: "2 days" },
      { icon: ShieldCheck, label: "PCI scope reduction", value: "60%" },
    ],
    quote: "We doubled our footprint without doubling our infrastructure team. That is the operational signature of a true partner.",
    quoteRole: "CIO, Retail Group",
  },
  {
    sector: "Healthcare",
    client: "Multi-region hospital network · 7 facilities",
    challenge: "Imaging storage growth outpacing budget, slow clinician access across branches, and tightening regulatory expectations on patient data handling.",
    limitations: "Siloed imaging archives, inconsistent identity, branch-clinic VPN dependency, no DR for critical clinical systems.",
    approach: "Hybrid storage tiering for imaging, identity-federated clinician access, branch SD-WAN with secure direct cloud paths, and active-passive DR for clinical systems.",
    stack: ["Hybrid object storage", "Azure AD federation", "SD-WAN", "DR orchestration"],
    metrics: [
      { icon: TrendingDown, label: "Imaging storage cost", value: "-28%" },
      { icon: Clock, label: "Deployment velocity", value: "3× faster" },
      { icon: ShieldCheck, label: "Clinical system availability", value: "99.99%" },
    ],
    quote: "They architected for clinicians first, technology second. Our doctors stopped noticing the infrastructure — which is the highest compliment.",
    quoteRole: "VP Technology, Hospital Network",
  },
  {
    sector: "Financial Services",
    client: "Mid-tier financial services firm · trading floor + 12 branches",
    challenge: "Latency-sensitive trading systems, growing regulatory reporting load, and audit cycles consuming weeks of engineering capacity.",
    limitations: "Single-DC dependency, manual audit evidence collection, inconsistent identity across systems, ageing network core.",
    approach: "Active-active datacenter design, low-latency network re-engineering, federated identity, and automated audit-evidence pipelines.",
    stack: ["Active-active DC", "Low-latency switching", "IAM federation", "Compliance automation"],
    metrics: [
      { icon: TrendingDown, label: "Trading latency", value: "-35%" },
      { icon: Clock, label: "Audit prep cycle", value: "-70%" },
      { icon: ShieldCheck, label: "Unplanned outages YTD", value: "0" },
    ],
    quote: "Audit weeks used to break our team. Now evidence is generated continuously. That is real operational maturity.",
    quoteRole: "Director of Infrastructure, Financial Services",
  },
];

const CaseStudies = () => {
  return (
    <Layout>
      <SEO
        title="Case Studies — Measured Infrastructure Outcomes | Solutionsoftech"
        description="Quantified results from real enterprise infrastructure transformations across manufacturing, retail, healthcare, and financial services."
      />
      <PageHeader
        eyebrow="Case Studies"
        title="Measured outcomes from real enterprise transformations."
        description="Every engagement closes against quantifiable business KPIs. Below: a curated selection from recent client work."
      />

      <section className="section-padding bg-surface">
        <div className="container-enterprise space-y-10">
          {cases.map((c) => (
            <article key={c.client} className="rounded-3xl border border-border bg-card p-10 md:p-14 shadow-sm hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                <span>{c.sector}</span>
                <span className="h-1 w-1 rounded-full bg-accent" />
                <span className="text-foreground/60">Case Study</span>
              </div>
              <h2 className="mt-4 text-2xl md:text-3xl font-semibold text-foreground" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                {c.client}
              </h2>

              <div className="mt-10 grid lg:grid-cols-3 gap-5">
                {c.metrics.map((m) => (
                  <div key={m.label} className="rounded-2xl bg-gradient-card border border-border p-6">
                    <m.icon className="h-5 w-5 text-accent" />
                    <div className="mt-4 text-4xl font-semibold text-foreground" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                      {m.value}
                    </div>
                    <div className="mt-2 text-sm text-muted-foreground">{m.label}</div>
                  </div>
                ))}
              </div>

              <div className="mt-12 grid md:grid-cols-2 gap-x-10 gap-y-8">
                <div>
                  <div className="text-xs font-semibold uppercase tracking-[0.18em] text-foreground/60">Client Environment Challenge</div>
                  <p className="mt-3 text-foreground/85 leading-relaxed">{c.challenge}</p>
                </div>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-[0.18em] text-foreground/60">Infrastructure Limitations</div>
                  <p className="mt-3 text-foreground/85 leading-relaxed">{c.limitations}</p>
                </div>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-[0.18em] text-foreground/60">Architecture Redesign Approach</div>
                  <p className="mt-3 text-foreground/85 leading-relaxed">{c.approach}</p>
                </div>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-[0.18em] text-foreground/60">Technology Stack Deployed</div>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {c.stack.map((s) => (
                      <li key={s} className="text-xs px-3 py-1.5 rounded-full bg-secondary text-secondary-foreground font-medium">{s}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <blockquote className="mt-12 border-l-4 border-accent pl-6 py-2">
                <Quote className="h-6 w-6 text-accent mb-3" />
                <p className="text-lg text-foreground/90 italic leading-relaxed">"{c.quote}"</p>
                <footer className="mt-4 text-sm text-muted-foreground">— {c.quoteRole}</footer>
              </blockquote>
            </article>
          ))}
        </div>
      </section>

      <FinalCTA />
    </Layout>
  );
};

export default CaseStudies;