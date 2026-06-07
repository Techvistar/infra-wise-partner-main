import { useState } from "react";
import { z } from "zod";
import { motion } from "framer-motion";
import { Layout } from "@/components/Layout";
import { SEO } from "@/components/SEO";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { Mail, Phone, MapPin, ArrowRight, CheckCircle2, Loader2 } from "lucide-react";

const FORMSPREE = "https://formspree.io/f/mvzlqjlj";

const schema = z.object({
  name:    z.string().trim().min(2, "Name is required").max(100),
  email:   z.string().trim().email("Valid email required").max(255),
  company: z.string().trim().max(150).optional().or(z.literal("")),
  phone:   z.string().trim().max(30).optional().or(z.literal("")),
  message: z.string().trim().min(10, "Please share more context").max(2000),
});

const Contact = () => {
  const [submitted,  setSubmitted]  = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errors,     setErrors]     = useState<Record<string, string>>({});

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const result = schema.safeParse(Object.fromEntries(new FormData(form)));
    if (!result.success) {
      const fe: Record<string, string> = {};
      result.error.issues.forEach((i) => { fe[i.path[0] as string] = i.message; });
      setErrors(fe);
      return;
    }
    setErrors({});
    setSubmitting(true);
    try {
      const res = await fetch(FORMSPREE, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
      });
      if (!res.ok) throw new Error();
      setSubmitted(true);
      toast.success("Message sent. We'll be in touch shortly.");
      form.reset();
    } catch {
      toast.error("Something went wrong. Please try again or email us directly.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Layout>
      <SEO
        title="Contact — Book a Strategy Call | Solutionsoftech"
        description="Talk to our team about predictable B2B pipeline and qualified meetings."
      />

      {/* ── Hero ── */}
      <section className="relative section-padding section-divider overflow-hidden">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent" />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse 60% 50% at 50% 0%, hsl(223 99% 48% / 0.07) 0%, transparent 65%)" }}
        />
        <div className="container-enterprise relative">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl"
          >
            <p className="eyebrow">Contact</p>
            <h1
              className="mt-5 font-bold leading-[1.04] tracking-[-0.03em] text-foreground"
              style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(2rem, 5vw, 3.5rem)" }}
            >
              Let's build your{" "}
              <span className="text-gradient-accent">outbound engine.</span>
            </h1>
            <p className="mt-5 text-lg text-muted-foreground leading-relaxed">
              Book a free strategy call and see how we can build a consistent pipeline of qualified meetings.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── Content ── */}
      <section className="section-padding section-divider bg-surface">
        <div className="container-enterprise grid lg:grid-cols-12 gap-10">

          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-4 space-y-4"
          >
            {/* Info card */}
            <div className="card-base p-6 space-y-5">
              <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider">Direct Contact</h3>

              <a href="mailto:amit@solutionsoftech.com" className="flex items-start gap-3.5 group">
                <div className="h-9 w-9 rounded-lg bg-accent-soft flex items-center justify-center text-accent shrink-0 group-hover:bg-accent group-hover:text-accent-foreground transition-colors">
                  <Mail className="h-4 w-4" />
                </div>
                <div>
                  <div className="text-[11px] uppercase tracking-wider text-muted-foreground/70 font-medium">Email</div>
                  <div className="text-sm font-medium text-foreground group-hover:text-accent transition-colors mt-0.5">
                    amit@solutionsoftech.com
                  </div>
                </div>
              </a>

              <a href="tel:+918851283166" className="flex items-start gap-3.5 group">
                <div className="h-9 w-9 rounded-lg bg-accent-soft flex items-center justify-center text-accent shrink-0 group-hover:bg-accent group-hover:text-accent-foreground transition-colors">
                  <Phone className="h-4 w-4" />
                </div>
                <div>
                  <div className="text-[11px] uppercase tracking-wider text-muted-foreground/70 font-medium">Phone</div>
                  <div className="text-sm font-medium text-foreground group-hover:text-accent transition-colors mt-0.5">
                    +91 88512 83166
                  </div>
                </div>
              </a>

              <div className="flex items-start gap-3.5">
                <div className="h-9 w-9 rounded-lg bg-accent-soft flex items-center justify-center text-accent shrink-0">
                  <MapPin className="h-4 w-4" />
                </div>
                <div>
                  <div className="text-[11px] uppercase tracking-wider text-muted-foreground/70 font-medium">Address</div>
                  <div className="text-sm font-medium text-foreground leading-relaxed mt-0.5">
                    SF-02, D-10, Pandav Nagar,<br />New Delhi - 110092
                  </div>
                </div>
              </div>
            </div>

            {/* CTA card */}
            <div className="card-base p-6 border-accent/20 bg-accent-soft/20">
              <p className="text-sm font-semibold text-foreground">Book a Strategy Call</p>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                Reach us directly—we'll respond personally to discuss your outbound goals.
              </p>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-8"
          >
            <div className="card-base p-8 md:p-10">
              {submitted ? (
                <div className="text-center py-14">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 240, damping: 16 }}
                    className="h-14 w-14 mx-auto rounded-full bg-accent-soft flex items-center justify-center text-accent"
                  >
                    <CheckCircle2 className="h-7 w-7" />
                  </motion.div>
                  <h3 className="mt-5 text-xl font-semibold text-foreground">Message sent</h3>
                  <p className="mt-2 text-sm text-muted-foreground">Thanks for reaching out. We'll respond within 24 hours.</p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-6 text-sm font-medium text-accent hover:text-accent/80 transition-colors"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <>
                  <h2 className="text-lg font-semibold text-foreground">Send us a message</h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Tell us briefly about your goals and we'll come back with the right next step.
                  </p>

                  <form onSubmit={onSubmit} className="mt-7 space-y-5">
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <Label htmlFor="name" className="text-sm font-medium text-foreground">Full name</Label>
                        <Input id="name" name="name" className="mt-1.5 h-10 bg-background border-border text-foreground placeholder:text-muted-foreground/50" maxLength={100} disabled={submitting} placeholder="Jane Smith" />
                        {errors.name && <p className="mt-1 text-xs text-destructive">{errors.name}</p>}
                      </div>
                      <div>
                        <Label htmlFor="company" className="text-sm font-medium text-foreground">Company</Label>
                        <Input id="company" name="company" className="mt-1.5 h-10 bg-background border-border text-foreground placeholder:text-muted-foreground/50" maxLength={150} disabled={submitting} placeholder="Acme Inc." />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <Label htmlFor="email" className="text-sm font-medium text-foreground">Work email</Label>
                        <Input id="email" name="email" type="email" className="mt-1.5 h-10 bg-background border-border text-foreground placeholder:text-muted-foreground/50" maxLength={255} disabled={submitting} placeholder="jane@company.com" />
                        {errors.email && <p className="mt-1 text-xs text-destructive">{errors.email}</p>}
                      </div>
                      <div>
                        <Label htmlFor="phone" className="text-sm font-medium text-foreground">Phone</Label>
                        <Input id="phone" name="phone" type="tel" className="mt-1.5 h-10 bg-background border-border text-foreground placeholder:text-muted-foreground/50" maxLength={30} disabled={submitting} placeholder="+91 00000 00000" />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="message" className="text-sm font-medium text-foreground">How can we help?</Label>
                      <Textarea id="message" name="message" rows={5} className="mt-1.5 bg-background border-border text-foreground placeholder:text-muted-foreground/50 resize-none" maxLength={2000} disabled={submitting} placeholder="Tell us about your target market and outbound goals..." />
                      {errors.message && <p className="mt-1 text-xs text-destructive">{errors.message}</p>}
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full inline-flex items-center justify-center gap-2 h-11 rounded-lg bg-accent text-accent-foreground text-sm font-semibold hover:bg-accent/85 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                      {submitting ? (
                        <><Loader2 className="h-4 w-4 animate-spin" /> Sending…</>
                      ) : (
                        <>Send Message <ArrowRight className="h-4 w-4" /></>
                      )}
                    </button>
                  </form>
                </>
              )}
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
