import { TrendingDown, AlertCircle, Layers } from "lucide-react";

export const ProblemFraming = () => {
  return (
    <section className="section-padding">
      <div className="container-enterprise">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <div className="eyebrow">The Hidden Cost of Legacy</div>
            <h2 className="heading-section mt-4 text-foreground">
              Most growing organizations lose <span className="text-accent">18–32%</span> of
              infrastructure efficiency — silently.
            </h2>
            <p className="text-lead mt-6">
              Legacy architecture, fragmented networking, and reactive scaling decisions
              compound into measurable cost leaks, downtime risk, and security exposure.
              Solutionsoftech engineers structured remediation paths grounded in two decades
              of enterprise deployment data.
            </p>
          </div>

          <div className="lg:col-span-6 grid sm:grid-cols-2 gap-5">
            {[
              { icon: TrendingDown, title: "Cost Leak", body: "Over-provisioned compute, idle licenses, and unmanaged cloud sprawl." },
              { icon: AlertCircle, title: "Outage Risk", body: "Single points of failure across networking, storage, and identity." },
              { icon: Layers, title: "Fragmentation", body: "Disjointed tools, vendor lock-in, and tribal operational knowledge." },
              { icon: TrendingDown, title: "Reactive Scaling", body: "Capacity decisions made under pressure rather than by design." },
            ].map((c, i) => (
              <div key={c.title} className="card-enterprise" style={{ animationDelay: `${i * 0.05}s` }}>
                <c.icon className="h-6 w-6 text-accent" />
                <h3 className="mt-4 text-base font-semibold text-foreground">{c.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{c.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};