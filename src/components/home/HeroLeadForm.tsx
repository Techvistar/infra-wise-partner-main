import { useState } from "react";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";

const schema = z.object({
  name: z.string().trim().min(2, "Name is required").max(100),
  email: z.string().trim().email("Valid work email required").max(255),
  company: z.string().trim().min(2, "Company is required").max(150),
  spend: z.string().min(1, "Please select your monthly IT spend"),
});

export const HeroLeadForm = () => {
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const result = schema.safeParse(data);
    if (!result.success) {
      const f: Record<string, string> = {};
      result.error.issues.forEach((i) => { f[i.path[0] as string] = i.message; });
      setErrors(f);
      return;
    }
    setErrors({});
    setSubmitted(true);
    toast.success("Audit request received. A senior engineer will reach out within 24 hours.");
  };

  return (
    <div className="rounded-3xl bg-card border border-border p-7 md:p-8 shadow-elevated relative">
      {/* Subtle accent corner */}
      <div className="absolute -top-px left-8 right-8 h-px bg-gradient-to-r from-transparent via-accent to-transparent" />

      {submitted ? (
        <div className="text-center py-10">
          <div className="h-14 w-14 mx-auto rounded-full bg-success/10 flex items-center justify-center text-success">
            <CheckCircle2 className="h-7 w-7" />
          </div>
          <h3 className="mt-6 text-xl font-semibold text-foreground">Request received</h3>
          <p className="mt-3 text-sm text-muted-foreground">
            A senior infrastructure engineer will contact you within 24 hours to schedule the assessment.
          </p>
        </div>
      ) : (
        <>
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">Free · 48 Hours</div>
              <h2 className="mt-2 text-2xl font-semibold text-foreground heading-condensed">
                Tired of bloated IT spend?
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">Request your audit in 30 seconds.</p>
            </div>
          </div>

          <form onSubmit={onSubmit} className="mt-6 space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label htmlFor="hf-name" className="text-xs font-medium">Name</Label>
                <Input id="hf-name" name="name" className="mt-1 h-10" placeholder="Priya Mehta" maxLength={100} />
                {errors.name && <p className="mt-1 text-[11px] text-destructive">{errors.name}</p>}
              </div>
              <div>
                <Label htmlFor="hf-company" className="text-xs font-medium">Company</Label>
                <Input id="hf-company" name="company" className="mt-1 h-10" placeholder="Acme Industries" maxLength={150} />
                {errors.company && <p className="mt-1 text-[11px] text-destructive">{errors.company}</p>}
              </div>
            </div>
            <div>
              <Label htmlFor="hf-email" className="text-xs font-medium">Work email</Label>
              <Input id="hf-email" name="email" type="email" className="mt-1 h-10" placeholder="priya@acme.com" maxLength={255} />
              {errors.email && <p className="mt-1 text-[11px] text-destructive">{errors.email}</p>}
            </div>
            <div>
              <Label htmlFor="hf-spend" className="text-xs font-medium">Monthly IT spend</Label>
              <select
                id="hf-spend"
                name="spend"
                defaultValue=""
                className="mt-1 h-10 w-full rounded-md border border-input bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <option value="" disabled>Select range</option>
                <option value="lt5">Under ₹5L / month</option>
                <option value="5-25">₹5L – ₹25L / month</option>
                <option value="25-100">₹25L – ₹1Cr / month</option>
                <option value="gt100">Above ₹1Cr / month</option>
              </select>
              {errors.spend && <p className="mt-1 text-[11px] text-destructive">{errors.spend}</p>}
            </div>
            <Button type="submit" variant="hero" size="lg" className="w-full rounded-xl">
              Request Free Audit <ArrowRight className="h-4 w-4" />
            </Button>
            <div className="flex items-center justify-center gap-2 text-[11px] text-muted-foreground">
              <ShieldCheck className="h-3.5 w-3.5 text-success" />
              Confidential · Vendor-neutral · NDA-backed
            </div>
          </form>
        </>
      )}
    </div>
  );
};