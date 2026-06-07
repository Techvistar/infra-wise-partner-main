import { Layout } from "@/components/Layout";
import { SEO } from "@/components/SEO";
import { PageHeader } from "@/components/PageHeader";
import { FinalCTA } from "@/components/home/FinalCTA";
import { Compass, Layers, Network, ShieldCheck, Users, Workflow } from "lucide-react";

const timeline = [
  { year: "2004", title: "Founded as a network engineering practice", body: "Started with on-prem networking and structured cabling for early enterprise clients in India." },
  { year: "2009", title: "Expanded into datacenter operations", body: "Built dedicated datacenter and virtualization practice serving manufacturing and finance clients." },
  { year: "2014", title: "Cloud transformation practice launched", body: "Early entrant into hybrid cloud architecture, helping enterprises navigate first-wave cloud migrations." },
  { year: "2019", title: "Security and observability maturity", body: "Formalized security operations practice and end-to-end observability engineering capability." },
  { year: "2024", title: "500+ deployments milestone", body: "Crossed 500 successful infrastructure deployments across six industry verticals." },
];

const philosophy = [
  { icon: Compass, title: "Vendor-neutral by principle", body: "We optimize for client outcomes, not partner incentives. Every recommendation preserves your right to switch." },
  { icon: Layers, title: "Engineering before marketing", body: "Senior engineers lead every engagement. No junior delegation behind a senior cover." },
  { icon: Workflow, title: "Repeatable, not improvised", body: "Methodologies refined across 500+ deployments — predictable cost, time, and risk profiles." },
  { icon: ShieldCheck, title: "Security as a default", body: "Security posture is engineered into the architecture from day one, not bolted on at the end." },
];

const About = () => {
  return (
    <Layout>
      <SEO
        title="About — Senior Engineer-Led Infrastructure Partner | Solutionsoftech"
        description="20+ years engineering enterprise infrastructure. A vendor-neutral, senior-led practice serving 500+ organizations across India."
      />
      <PageHeader
        eyebrow="About Solutionsoftech"
        title="A senior engineer-led infrastructure practice — built for the long term."
        description="Two decades of compounded infrastructure expertise, structured methodology, and client engagements measured in years, not quarters."
      />

      <section className="section-padding">
        <div className="container-enterprise grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <div className="eyebrow">Engineering Philosophy</div>
            <h2 className="heading-section mt-4 text-foreground">Calm engineering. Compounding outcomes.</h2>
            <p className="text-lead mt-6">
              We are not a startup chasing scale. We are an engineering practice deepening its
              craft. The result: clients who stay for a decade and infrastructure that quietly
              outperforms expectations.
            </p>
          </div>
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-5">
            {philosophy.map((p) => (
              <div key={p.title} className="card-enterprise">
                <div className="h-10 w-10 rounded-lg bg-accent-soft flex items-center justify-center text-accent">
                  <p.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-foreground">{p.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-surface">
        <div className="container-enterprise">
          <div className="max-w-3xl">
            <div className="eyebrow">Company Evolution</div>
            <h2 className="heading-section mt-4 text-foreground">Two decades of infrastructure specialization.</h2>
          </div>
          <div className="mt-14 relative">
            <div className="absolute left-4 md:left-1/2 top-2 bottom-2 w-px bg-border md:-translate-x-px" />
            <div className="space-y-12">
              {timeline.map((t, idx) => (
                <div key={t.year} className={`relative grid md:grid-cols-2 gap-6 md:gap-12 items-start ${idx % 2 === 1 ? "md:rtl" : ""}`}>
                  <div className={`md:ltr ${idx % 2 === 1 ? "md:text-right" : ""}`}>
                    <div className="text-3xl font-semibold text-accent" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{t.year}</div>
                    <h3 className="mt-2 text-xl font-semibold text-foreground">{t.title}</h3>
                    <p className="mt-2 text-muted-foreground leading-relaxed">{t.body}</p>
                  </div>
                  <div className="md:ltr" />
                  <div className="absolute left-4 md:left-1/2 -translate-x-1/2 top-1.5 h-3 w-3 rounded-full bg-accent ring-4 ring-background" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-enterprise grid lg:grid-cols-3 gap-6">
          {[
            { icon: Users, title: "Partner Ecosystem", body: "Tier-1 alliances with leading cloud, network, and security vendors — engaged on client terms, never as gatekeepers." },
            { icon: Workflow, title: "Delivery Methodology", body: "ITIL-aligned, change-controlled, and rollback-safe execution refined across 500+ enterprise deployments." },
            { icon: Network, title: "Engagement Model", body: "Multi-year strategic partnerships with continuous architectural review — not transactional projects." },
          ].map((b) => (
            <div key={b.title} className="card-enterprise">
              <b.icon className="h-6 w-6 text-accent" />
              <h3 className="mt-5 text-lg font-semibold text-foreground">{b.title}</h3>
              <p className="mt-3 text-muted-foreground leading-relaxed">{b.body}</p>
            </div>
          ))}
        </div>
      </section>

      <FinalCTA />
    </Layout>
  );
};

export default About;