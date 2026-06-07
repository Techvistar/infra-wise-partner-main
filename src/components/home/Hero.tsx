import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SocialProof } from "./SocialProof";
import { HeroLeadForm } from "./HeroLeadForm";

export const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-background pt-28 md:pt-32 pb-20 md:pb-24">
      {/* Soft halo */}
      <div className="absolute inset-0 bg-gradient-hero pointer-events-none" />
      <div className="absolute top-32 left-1/2 -translate-x-1/2 w-[1100px] h-[600px] dot-pattern opacity-[0.35] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)] pointer-events-none" />
      <div className="absolute -top-24 -right-24 w-[480px] h-[480px] bg-accent/8 rounded-full blur-3xl pointer-events-none" />

      <div className="container-enterprise relative">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: copy */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-medium text-foreground/80 shadow-sm animate-fade-in-up">
              <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse-glow" />
              20+ years · 500+ deployments · Vendor-neutral
            </div>

            <h1
              className="heading-display heading-condensed mt-6 text-foreground animate-fade-in-up uppercase"
              style={{ animationDelay: "0.05s" }}
            >
              Cut IT costs. <br className="hidden md:block" />
              Strengthen uptime. <br className="hidden md:block" />
              <span className="text-accent">Scale securely.</span>
            </h1>

            <p
              className="mt-6 text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed animate-fade-in-up"
              style={{ animationDelay: "0.1s" }}
            >
              An infrastructure modernization partner for CTOs, IT heads, and operations
              leaders — engineering measurable cost reduction, availability, and security
              outcomes across cloud, network, and datacenter.
            </p>

            <div
              className="mt-8 flex flex-col sm:flex-row items-start sm:items-center gap-4 animate-fade-in-up"
              style={{ animationDelay: "0.15s" }}
            >
              <Button asChild variant="hero" size="xl" className="rounded-full">
                <Link to="/free-infrastructure-audit">
                  Get Free Infrastructure Audit <ArrowRight className="h-5 w-5" />
                </Link>
              </Button>
              <Button asChild variant="ghost" size="xl" className="rounded-full text-foreground hover:bg-secondary">
                <Link to="/case-studies">View Case Studies →</Link>
              </Button>
            </div>

            <div className="mt-8 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
              <SocialProof />
            </div>

            <ul className="mt-8 grid sm:grid-cols-2 gap-x-6 gap-y-2.5 text-sm text-foreground/75 animate-fade-in-up" style={{ animationDelay: "0.25s" }}>
              {[
                "No disruption to existing systems",
                "No vendor lock-in recommendations",
                "Senior engineer-led engagement",
                "Confidential 48-hour assessment",
              ].map((line) => (
                <li key={line} className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-accent mt-0.5 shrink-0" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: inline lead form */}
          <div className="lg:col-span-5 animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
            <HeroLeadForm />
          </div>
        </div>
      </div>
    </section>
  );
};