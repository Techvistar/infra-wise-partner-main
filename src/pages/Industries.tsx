import { Layout } from "@/components/Layout";
import { SEO } from "@/components/SEO";
import { PageHeader } from "@/components/PageHeader";
import { FinalCTA } from "@/components/home/FinalCTA";
import { Activity, Factory, ShoppingBag, Banknote, GraduationCap, Building2, AlertTriangle, ShieldCheck, TrendingUp, Layers } from "lucide-react";

const industries = [
  {
    icon: Activity,
    name: "Healthcare",
    bottlenecks: "Legacy EMR integrations, fragmented imaging storage, branch clinic connectivity gaps.",
    compliance: "HIPAA-aligned controls, patient data sovereignty, audit-ready evidence.",
    scalability: "Diagnostic image growth outpacing storage budgets; unpredictable telehealth demand.",
    intervention: "Secure hybrid storage, identity-led clinician access, and resilient multi-site connectivity engineered for 24×7 clinical workflows.",
    architecture: "Hybrid cloud · zero-trust segmentation · scalable medical imaging fabric · clinician identity federation.",
    improvements: ["99.99% clinical system availability", "Imaging cost reduced 28%", "Branch onboarding in 5 days"],
  },
  {
    icon: Factory,
    name: "Manufacturing",
    bottlenecks: "OT/IT silos, brittle plant networks, legacy SCADA dependencies, edge compute gaps.",
    compliance: "ISA/IEC 62443 alignment, vendor security audits, supply-chain integrity.",
    scalability: "New plants, IoT growth, and analytics workloads strain legacy network design.",
    intervention: "OT/IT convergence architecture, hardened plant-floor networks, and edge-to-cloud telemetry pipelines.",
    architecture: "Industrial DMZ · segmented OT zones · edge compute · centralized observability.",
    improvements: ["40% downtime reduction", "Plant rollout in 3 weeks", "Unified telemetry platform"],
  },
  {
    icon: ShoppingBag,
    name: "Retail",
    bottlenecks: "Multi-store WAN inconsistency, POS outages during peak, fragmented inventory data flows.",
    compliance: "PCI DSS scope minimization, customer data protection.",
    scalability: "Seasonal traffic spikes, omni-channel growth, frequent store openings.",
    intervention: "Standardized store-in-a-box architecture with SD-WAN, centralized identity, and observability.",
    architecture: "SD-WAN · cloud-hosted POS backplane · PCI-segmented network · unified observability.",
    improvements: ["Store opening in 2 days", "POS uptime 99.97%", "PCI scope reduced 60%"],
  },
  {
    icon: Banknote,
    name: "Finance",
    bottlenecks: "Latency-sensitive trading systems, regulatory data residency, identity sprawl.",
    compliance: "RBI / SEBI alignment, ISO 27001, audit reproducibility.",
    scalability: "Transaction growth, regulatory reporting load, real-time risk analytics.",
    intervention: "Low-latency network engineering, zero-trust controls, and immutable audit pipelines.",
    architecture: "Active-active datacenters · zero-trust fabric · encrypted observability · regulator-ready reporting.",
    improvements: ["Latency reduced 35%", "Audit prep time -70%", "Zero unplanned outages YTD"],
  },
  {
    icon: GraduationCap,
    name: "Education",
    bottlenecks: "Patchy campus WiFi, fragmented learning platforms, unmanaged BYOD growth.",
    compliance: "Student data privacy, vendor governance, accessibility standards.",
    scalability: "Hybrid learning, research compute, multi-campus federation.",
    intervention: "High-density WiFi design, identity-federated access, and scalable hybrid learning infrastructure.",
    architecture: "WiFi 6E · identity federation · cloud-hosted LMS backplane · research compute integration.",
    improvements: ["Campus WiFi capacity 4×", "Onboarding time -80%", "Hybrid classroom adoption 95%"],
  },
  {
    icon: Building2,
    name: "Enterprise IT",
    bottlenecks: "Hybrid datacenter sprawl, FinOps immaturity, multi-location operational drift.",
    compliance: "Internal audit, SOX-style controls, vendor risk governance.",
    scalability: "M&A integration, geographic expansion, workload modernization waves.",
    intervention: "Standardized landing zones, FinOps instrumentation, and multi-location operating model.",
    architecture: "Multi-cloud landing zones · FinOps platform · standardized operating model · governance automation.",
    improvements: ["Cloud spend optimized 27%", "M&A integration -40% cycle", "Standardized 30+ sites"],
  },
];

const blocks = [
  { icon: AlertTriangle, label: "Infrastructure Bottlenecks", key: "bottlenecks" as const },
  { icon: ShieldCheck, label: "Compliance Challenges", key: "compliance" as const },
  { icon: TrendingUp, label: "Scalability Risks", key: "scalability" as const },
  { icon: Layers, label: "Solutionsoftech Intervention", key: "intervention" as const },
];

const Industries = () => {
  return (
    <Layout>
      <SEO
        title="Industries — Infrastructure Engineering by Sector | Solutionsoftech"
        description="Sector-specific infrastructure engineering across healthcare, manufacturing, retail, finance, education, and enterprise IT."
      />
      <PageHeader
        eyebrow="Industries"
        title="Sector-aware engineering, not generic IT services."
        description="Each industry has its own infrastructure physics. We bring contextual playbooks shaped by hundreds of deployments per sector."
      />

      <section className="section-padding bg-surface">
        <div className="container-enterprise space-y-10">
          {industries.map((ind) => (
            <article key={ind.name} className="rounded-3xl border border-border bg-card overflow-hidden shadow-sm hover:shadow-lg transition-shadow">
              <div className="grid lg:grid-cols-12">
                <div className="lg:col-span-4 bg-gradient-ink text-white p-10 md:p-12">
                  <div className="h-14 w-14 rounded-2xl bg-white/10 backdrop-blur-sm flex items-center justify-center text-accent">
                    <ind.icon className="h-7 w-7" />
                  </div>
                  <h2 className="mt-6 text-3xl font-semibold text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                    {ind.name}
                  </h2>
                  <div className="mt-8">
                    <div className="text-xs font-semibold text-accent uppercase tracking-[0.18em]">Architecture Model</div>
                    <p className="mt-3 text-sm text-white/80 leading-relaxed">{ind.architecture}</p>
                  </div>
                  <div className="mt-8">
                    <div className="text-xs font-semibold text-accent uppercase tracking-[0.18em]">Operational Improvements</div>
                    <ul className="mt-3 space-y-2">
                      {ind.improvements.map((imp) => (
                        <li key={imp} className="flex items-start gap-2 text-sm text-white/90">
                          <span className="h-1.5 w-1.5 rounded-full bg-accent mt-2 shrink-0" /> {imp}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="lg:col-span-8 p-10 md:p-12 grid sm:grid-cols-2 gap-x-8 gap-y-8">
                  {blocks.map((b) => (
                    <div key={b.key}>
                      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                        <b.icon className="h-4 w-4" /> {b.label}
                      </div>
                      <p className="mt-3 text-foreground/85 leading-relaxed text-sm">{ind[b.key]}</p>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <FinalCTA />
    </Layout>
  );
};

export default Industries;