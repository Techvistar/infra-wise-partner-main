import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Clock, ShieldCheck, Lock } from "lucide-react";

export const FinalCTA = () => {
  return (
    <section className="section-padding">
      <div className="container-enterprise">
        <div className="rounded-3xl border border-border bg-gradient-card p-10 md:p-16 text-center max-w-5xl mx-auto shadow-elevated">
          <div className="eyebrow justify-center">Free 48-Hour Assessment</div>
          <h2 className="heading-section mt-5 text-foreground max-w-3xl mx-auto">
            Know exactly where your infrastructure stands in 48 hours.
          </h2>
          <p className="text-lead mt-6 max-w-2xl mx-auto">
            A confidential, vendor-neutral assessment by senior infrastructure engineers — no
            disruption, no obligation, no sales pressure.
          </p>
          <Button asChild variant="hero" size="xl" className="mt-10 rounded-full">
            <Link to="/free-infrastructure-audit">
              Request Free Infrastructure Audit <ArrowRight className="h-5 w-5" />
            </Link>
          </Button>
          <div className="mt-10 flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-2"><Clock className="h-4 w-4 text-accent" /> 48-hour turnaround</span>
            <span className="inline-flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-accent" /> Vendor-neutral</span>
            <span className="inline-flex items-center gap-2"><Lock className="h-4 w-4 text-accent" /> Strictly confidential</span>
          </div>
        </div>
      </div>
    </section>
  );
};