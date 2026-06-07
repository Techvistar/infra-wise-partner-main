import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const metrics = [
  { value: "40%", label: "Reduction in unplanned downtime", context: "National manufacturing client · 14 plants" },
  { value: "₹25L", label: "Annual infrastructure cost saved", context: "Multi-location retail chain · 220 stores" },
  { value: "3×", label: "Faster deployment velocity", context: "Healthcare network · multi-region" },
  { value: "99.99%", label: "Sustained availability achieved", context: "Financial services · trading floor" },
];

export const CaseMetrics = () => {
  return (
    <section className="section-padding bg-primary text-primary-foreground relative overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-[0.05]" />
      <div className="container-enterprise relative">
        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <div className="eyebrow text-accent">Outcomes That Matter</div>
            <h2 className="heading-section mt-4 text-white">
              Measured impact across 500+ deployments.
            </h2>
            <p className="mt-6 text-white/70 text-lg leading-relaxed">
              Every engagement is closed against quantifiable business KPIs — not deliverable
              checklists. Below: a representative slice of recent client outcomes.
            </p>
            <Button asChild variant="hero" size="lg" className="mt-8 rounded-full">
              <Link to="/case-studies">View Full Case Studies <ArrowRight className="h-4 w-4" /></Link>
            </Button>
          </div>
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-5">
            {metrics.map((m) => (
              <div key={m.label} className="rounded-2xl bg-white/5 border border-white/10 p-7 backdrop-blur-sm hover:bg-white/[0.07] transition-colors">
                <div className="text-5xl font-semibold text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                  {m.value}
                </div>
                <div className="mt-3 text-sm font-medium text-white/85">{m.label}</div>
                <div className="mt-2 text-xs text-white/50">{m.context}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};