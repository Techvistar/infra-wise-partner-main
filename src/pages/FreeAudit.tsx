import { useState } from "react";
import { z } from "zod";
import { Layout } from "@/components/Layout";
import { SEO } from "@/components/SEO";
import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { CheckCircle2, ShieldCheck, Lock, Clock, Search, FileText, TrendingDown, AlertTriangle, ArrowRight } from "lucide-react";

const auditSchema = z.object({
  name: z.string().trim().min(2, "Name is required").max(100),
  company: z.string().trim().min(2, "Company is required").max(150),
  email: z.string().trim().email("Valid work email required").max(255),
  phone: z.string().trim().min(7, "Valid phone required").max(20),
  size: z.string().min(1, "Please select infrastructure size"),
});

const FreeAudit = () => {
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const result = auditSchema.safeParse(data);
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.issues.forEach((i) => {
        fieldErrors[i.path[0] as string] = i.message;
      });
      setErrors(fieldErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
    toast.success("Audit request received. Our team will reach out within 24 hours.");
  };

  const analyzed = [
    { icon: Search, label: "Network topology and resilience posture" },
    { icon: Search, label: "Compute, storage, and licensing utilization" },
    { icon: Search, label: "Cloud spend pattern and right-sizing potential" },
    { icon: Search, label: "Security posture and segmentation gaps" },
    { icon: Search, label: "Operational tooling and observability maturity" },
  ];

  const risks = [
    { icon: AlertTriangle, label: "Single points of failure across critical systems" },
    { icon: AlertTriangle, label: "Over-provisioned or idle infrastructure" },
    { icon: AlertTriangle, label: "Compliance and audit-readiness exposure" },
    { icon: AlertTriangle, label: "Vendor lock-in and exit risk" },
  ];

  const reportItems = [
    { icon: FileText, label: "Executive summary with prioritized opportunities" },
    { icon: FileText, label: "Quantified cost optimization estimate" },
    { icon: FileText, label: "Risk register with remediation severity" },
    { icon: FileText, label: "Phased roadmap recommendation" },
  ];

  return (
    <Layout>
      <SEO
        title="Free Infrastructure Audit — 48-Hour Assessment | Solutionsoftech"
        description="Get a free, vendor-neutral IT infrastructure assessment in 48 hours. Identify cost leaks, security gaps, and modernization opportunities — no obligation."
      />
      <PageHeader
        eyebrow="Free Audit · 48 Hours"
        title={
          <>
            Get a Free IT Infrastructure Assessment in{" "}
            <span className="bg-gradient-to-r from-accent to-primary-glow bg-clip-text text-transparent">
              48 Hours.
            </span>
          </>
        }
        description="A confidential, vendor-neutral assessment by senior infrastructure engineers. No disruption. No sales pressure. No obligation."
      />

      <section className="section-padding bg-surface">
        <div className="container-enterprise grid lg:grid-cols-12 gap-12">
          {/* Form */}
          <div className="lg:col-span-5 lg:order-2">
            <div className="rounded-3xl bg-card border border-border p-8 md:p-10 shadow-elevated lg:sticky lg:top-28">
              {submitted ? (
                <div className="text-center py-10">
                  <div className="h-14 w-14 mx-auto rounded-full bg-success/10 flex items-center justify-center text-success">
                    <CheckCircle2 className="h-7 w-7" />
                  </div>
                  <h3 className="mt-6 text-xl font-semibold text-foreground">Request received</h3>
                  <p className="mt-3 text-muted-foreground">
                    A senior infrastructure engineer will contact you within 24 hours to schedule the assessment.
                  </p>
                </div>
              ) : (
                <>
                  <h2 className="text-2xl font-semibold text-foreground" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                    Request your audit
                  </h2>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Reply within 24 hours. Assessment delivered in 48 hours.
                  </p>
                  <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                    {[
                      { name: "name", label: "Full name", type: "text", placeholder: "Priya Mehta" },
                      { name: "company", label: "Company", type: "text", placeholder: "Acme Industries" },
                      { name: "email", label: "Work email", type: "email", placeholder: "priya@acme.com" },
                      { name: "phone", label: "Phone", type: "tel", placeholder: "+91 99999 99999" },
                    ].map((f) => (
                      <div key={f.name}>
                        <Label htmlFor={f.name} className="text-sm font-medium">{f.label}</Label>
                        <Input id={f.name} name={f.name} type={f.type} placeholder={f.placeholder} className="mt-1.5 h-11" maxLength={255} />
                        {errors[f.name] && <p className="mt-1.5 text-xs text-destructive">{errors[f.name]}</p>}
                      </div>
                    ))}
                    <div>
                      <Label htmlFor="size" className="text-sm font-medium">Infrastructure size</Label>
                      <select
                        id="size"
                        name="size"
                        className="mt-1.5 h-11 w-full rounded-md border border-input bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        defaultValue=""
                      >
                        <option value="" disabled>Select range</option>
                        <option value="small">Under 25 servers / sites</option>
                        <option value="medium">25–100 servers / sites</option>
                        <option value="large">100–500 servers / sites</option>
                        <option value="xlarge">500+ servers / sites</option>
                      </select>
                      {errors.size && <p className="mt-1.5 text-xs text-destructive">{errors.size}</p>}
                    </div>
                    <Button type="submit" variant="hero" size="lg" className="w-full rounded-xl">
                      Request Free Audit <ArrowRight className="h-4 w-4" />
                    </Button>
                    <div className="pt-4 border-t border-border space-y-2 text-xs text-muted-foreground">
                      {[
                        "No disruption to existing systems",
                        "No vendor lock-in recommendations",
                        "Completely confidential assessment",
                      ].map((line) => (
                        <div key={line} className="flex items-center gap-2">
                          <CheckCircle2 className="h-3.5 w-3.5 text-success" /> {line}
                        </div>
                      ))}
                    </div>
                  </form>
                </>
              )}
            </div>
          </div>

          {/* Content */}
          <div className="lg:col-span-7 lg:order-1 space-y-12">
            <div>
              <div className="eyebrow">What is analyzed</div>
              <h3 className="mt-3 text-2xl font-semibold text-foreground">A structured review across five infrastructure layers.</h3>
              <ul className="mt-6 grid sm:grid-cols-2 gap-3">
                {analyzed.map((a) => (
                  <li key={a.label} className="flex items-start gap-3 rounded-xl bg-card border border-border p-4">
                    <a.icon className="h-4 w-4 text-accent mt-1 shrink-0" />
                    <span className="text-sm text-foreground/85">{a.label}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="eyebrow">Risks identified</div>
              <h3 className="mt-3 text-2xl font-semibold text-foreground">Common findings surfaced in the first 48 hours.</h3>
              <ul className="mt-6 grid sm:grid-cols-2 gap-3">
                {risks.map((a) => (
                  <li key={a.label} className="flex items-start gap-3 rounded-xl bg-card border border-border p-4">
                    <a.icon className="h-4 w-4 text-amber-600 mt-1 shrink-0" />
                    <span className="text-sm text-foreground/85">{a.label}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="eyebrow">What the report includes</div>
              <h3 className="mt-3 text-2xl font-semibold text-foreground">A board-ready document, not a sales pitch.</h3>
              <ul className="mt-6 grid sm:grid-cols-2 gap-3">
                {reportItems.map((a) => (
                  <li key={a.label} className="flex items-start gap-3 rounded-xl bg-card border border-border p-4">
                    <a.icon className="h-4 w-4 text-accent mt-1 shrink-0" />
                    <span className="text-sm text-foreground/85">{a.label}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-gradient-card border border-border p-8">
              <div className="grid sm:grid-cols-3 gap-6 text-center">
                {[
                  { icon: Clock, title: "48 hours", body: "From kickoff to assessment" },
                  { icon: ShieldCheck, title: "Vendor-neutral", body: "No product agenda" },
                  { icon: Lock, title: "Confidential", body: "NDA-backed engagement" },
                ].map((b) => (
                  <div key={b.title}>
                    <b.icon className="h-6 w-6 mx-auto text-accent" />
                    <div className="mt-3 font-semibold text-foreground">{b.title}</div>
                    <div className="mt-1 text-sm text-muted-foreground">{b.body}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default FreeAudit;