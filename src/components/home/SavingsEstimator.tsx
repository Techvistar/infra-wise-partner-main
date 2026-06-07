import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, TrendingDown } from "lucide-react";

export const SavingsEstimator = () => {
  const [spend, setSpend] = useState(50);
  const [servers, setServers] = useState(40);

  const result = useMemo(() => {
    // Conservative 18% efficiency loss baseline
    const wasteLakhs = Math.round(spend * 0.18 * 12);
    const optimization = Math.round(spend * 0.24 * 12);
    return { wasteLakhs, optimization };
  }, [spend]);

  return (
    <section className="section-padding">
      <div className="container-enterprise">
        <div className="rounded-3xl bg-gradient-ink text-white p-8 md:p-14 lg:p-16 relative overflow-hidden">
          <div className="absolute inset-0 grid-pattern opacity-[0.05]" />
          <div className="absolute top-0 right-0 w-96 h-96 bg-accent/20 rounded-full blur-3xl" />

          <div className="relative grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6">
              <div className="eyebrow text-accent">Infrastructure Savings Estimator</div>
              <h2 className="heading-section mt-4 text-white">
                How much unnecessary infrastructure cost exists in your environment?
              </h2>
              <p className="mt-5 text-white/70 text-lg leading-relaxed">
                Use this directional model to size the optimization opportunity. Real audits
                typically uncover deeper savings.
              </p>

              <div className="mt-10 space-y-7">
                <div>
                  <div className="flex justify-between text-sm mb-3">
                    <label className="text-white/80 font-medium">Monthly IT infrastructure spend</label>
                    <span className="text-accent font-semibold">₹{spend} L</span>
                  </div>
                  <input
                    type="range" min={5} max={500} step={5} value={spend}
                    onChange={(e) => setSpend(Number(e.target.value))}
                    className="w-full accent-[hsl(var(--accent))]"
                  />
                  <div className="flex justify-between text-xs text-white/50 mt-1">
                    <span>₹5L</span><span>₹500L</span>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-3">
                    <label className="text-white/80 font-medium">Servers / VMs under management</label>
                    <span className="text-accent font-semibold">{servers}</span>
                  </div>
                  <input
                    type="range" min={5} max={500} step={5} value={servers}
                    onChange={(e) => setServers(Number(e.target.value))}
                    className="w-full accent-[hsl(var(--accent))]"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-2xl bg-white/5 border border-white/15 backdrop-blur-sm p-8">
                <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-accent font-semibold">
                  <TrendingDown className="h-4 w-4" /> Estimated Annual Opportunity
                </div>
                <div className="mt-6">
                  <div className="text-5xl md:text-6xl font-semibold text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                    ₹{result.optimization.toLocaleString("en-IN")} L
                  </div>
                  <div className="text-white/60 mt-2">potential annual optimization</div>
                </div>

                <div className="mt-8 grid grid-cols-2 gap-4">
                  <div className="rounded-xl bg-white/5 p-4 border border-white/10">
                    <div className="text-xs text-white/50 uppercase tracking-wider">Likely waste</div>
                    <div className="text-2xl font-semibold text-white mt-1">₹{result.wasteLakhs} L</div>
                  </div>
                  <div className="rounded-xl bg-white/5 p-4 border border-white/10">
                    <div className="text-xs text-white/50 uppercase tracking-wider">Servers reviewed</div>
                    <div className="text-2xl font-semibold text-white mt-1">{servers}</div>
                  </div>
                </div>

                <Button asChild variant="hero" size="lg" className="mt-8 w-full rounded-xl">
                  <Link to="/free-infrastructure-audit">
                    Run a Real Audit <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <p className="text-xs text-white/50 mt-4 text-center">
                  Directional estimate based on industry benchmarks (18–24% recoverable inefficiency)
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};