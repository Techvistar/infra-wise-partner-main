import { Link } from "react-router-dom";
import { Activity, Factory, ShoppingBag, Banknote, GraduationCap, Building2, ArrowUpRight } from "lucide-react";

const industries = [
  { icon: Activity, name: "Healthcare", body: "Secure patient data environments, uptime reliability, compliance-ready architecture." },
  { icon: Factory, name: "Manufacturing", body: "Edge connectivity, OT/IT convergence, plant-floor uptime engineering." },
  { icon: ShoppingBag, name: "Retail", body: "Multi-store networks, POS resilience, peak-traffic capacity management." },
  { icon: Banknote, name: "Finance", body: "Regulator-aligned architectures, low-latency networks, zero-trust controls." },
  { icon: GraduationCap, name: "Education", body: "Campus-wide WiFi, hybrid learning platforms, identity-led access governance." },
  { icon: Building2, name: "Enterprise IT", body: "Hybrid datacenter modernization, FinOps maturity, multi-location standardization." },
];

export const IndustryPreview = () => {
  return (
    <section className="section-padding">
      <div className="container-enterprise">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <div className="eyebrow">Industry Coverage</div>
            <h2 className="heading-section mt-4 text-foreground">
              Engineered context for the sectors we serve.
            </h2>
          </div>
          <Link to="/industries" className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:gap-2.5 transition-all">
            All industries <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border rounded-2xl overflow-hidden border border-border">
          {industries.map((i) => (
            <Link
              key={i.name}
              to="/industries"
              className="group bg-card p-8 hover:bg-surface transition-colors"
            >
              <div className="flex items-start justify-between">
                <div className="h-11 w-11 rounded-xl bg-accent-soft flex items-center justify-center text-accent">
                  <i.icon className="h-5 w-5" />
                </div>
                <ArrowUpRight className="h-4 w-4 text-muted-foreground group-hover:text-accent group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all" />
              </div>
              <h3 className="mt-6 text-lg font-semibold text-foreground">{i.name}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{i.body}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};