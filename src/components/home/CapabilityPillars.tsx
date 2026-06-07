import { Link } from "react-router-dom";
import { Cloud, Network, ShieldCheck, ArrowUpRight } from "lucide-react";

const pillars = [
  {
    icon: Cloud,
    title: "Infrastructure Optimization",
    body: "Right-size compute, eliminate idle workloads, and re-architect storage for measurable cost reduction across hybrid environments.",
    metrics: ["Up to 32% cost reduction", "Continuous capacity governance"],
  },
  {
    icon: Network,
    title: "Cloud Transformation",
    body: "Vendor-neutral migration roadmaps, landing zone design, and workload modernization that protect against lock-in and rework.",
    metrics: ["Multi-cloud reference architectures", "Zero-disruption cutover patterns"],
  },
  {
    icon: ShieldCheck,
    title: "Secure Connectivity Engineering",
    body: "Resilient SD-WAN, zero-trust segmentation, and identity-led network design across distributed and multi-location operations.",
    metrics: ["99.99% availability targets", "Zero-trust by default"],
  },
];

export const CapabilityPillars = () => {
  return (
    <section className="section-padding bg-surface">
      <div className="container-enterprise">
        <div className="max-w-3xl">
          <div className="eyebrow">Core Capabilities</div>
          <h2 className="heading-section mt-4 text-foreground">
            Three engineering disciplines. One operational outcome.
          </h2>
          <p className="text-lead mt-5">
            Every engagement is anchored in measurable business impact — not feature lists.
          </p>
        </div>

        <div className="mt-14 grid lg:grid-cols-3 gap-6">
          {pillars.map((p) => (
            <div key={p.title} className="group card-enterprise bg-gradient-card flex flex-col">
              <div className="h-12 w-12 rounded-xl bg-accent-soft flex items-center justify-center text-accent">
                <p.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-6 text-xl font-semibold text-foreground">{p.title}</h3>
              <p className="mt-3 text-muted-foreground leading-relaxed">{p.body}</p>
              <ul className="mt-6 space-y-2">
                {p.metrics.map((m) => (
                  <li key={m} className="flex items-center gap-2 text-sm text-foreground/80">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" /> {m}
                  </li>
                ))}
              </ul>
              <Link
                to="/services"
                className="mt-8 inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:gap-2.5 transition-all"
              >
                Explore approach <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};