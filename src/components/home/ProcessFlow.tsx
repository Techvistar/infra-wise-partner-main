import { Search, PenTool, Rocket, TrendingUp } from "lucide-react";

const phases = [
  { icon: Search, n: "01", title: "Assessment", body: "Deep environmental discovery, dependency mapping, and risk profiling across compute, network, storage, and identity layers." },
  { icon: PenTool, n: "02", title: "Architecture Design", body: "Vendor-neutral target-state blueprint with cost models, migration sequencing, and security baseline integrated by default." },
  { icon: Rocket, n: "03", title: "Deployment", body: "Phased rollout under change-controlled windows with zero-disruption patterns and validated rollback safety." },
  { icon: TrendingUp, n: "04", title: "Optimization", body: "Continuous capacity governance, FinOps tuning, and resilience reviews aligned with quarterly business cadence." },
];

export const ProcessFlow = () => {
  return (
    <section className="section-padding bg-surface">
      <div className="container-enterprise">
        <div className="max-w-3xl">
          <div className="eyebrow">Delivery Methodology</div>
          <h2 className="heading-section mt-4 text-foreground">
            A predictable four-phase engagement model.
          </h2>
          <p className="text-lead mt-5">
            Refined across 500+ deployments — designed to de-risk every transition.
          </p>
        </div>

        <div className="mt-16 relative">
          <div className="hidden lg:block absolute top-7 left-[12.5%] right-[12.5%] h-px bg-border" />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {phases.map((p) => (
              <div key={p.n} className="relative">
                <div className="relative z-10 h-14 w-14 rounded-2xl bg-card border border-border shadow-md flex items-center justify-center text-accent">
                  <p.icon className="h-6 w-6" />
                </div>
                <div className="mt-6">
                  <div className="text-xs font-semibold text-accent tracking-[0.18em]">PHASE {p.n}</div>
                  <h3 className="mt-2 text-lg font-semibold text-foreground">{p.title}</h3>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{p.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};