const partners = [
  "Microsoft Azure",
  "Amazon Web Services",
  "Google Cloud",
  "Cisco",
  "Fortinet",
  "VMware",
  "Palo Alto Networks",
  "Nutanix",
  "ServiceNow",
  "Red Hat",
];

export const PartnerStrip = () => {
  return (
    <section className="border-y border-border bg-surface overflow-hidden">
      <div className="container-enterprise py-10">
        <div className="text-center text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground mb-8">
          Engineering across the leading enterprise technology ecosystem
        </div>
        <div className="relative">
          <div className="flex animate-marquee gap-16 whitespace-nowrap" style={{ width: "max-content" }}>
            {[...partners, ...partners].map((p, i) => (
              <div
                key={i}
                className="text-xl md:text-2xl font-semibold text-foreground/40 hover:text-foreground/80 transition-colors"
                style={{ fontFamily: "'Space Grotesk', sans-serif", letterSpacing: "-0.02em" }}
              >
                {p}
              </div>
            ))}
          </div>
          {/* Edge fades */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-surface to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-surface to-transparent" />
        </div>
      </div>
    </section>
  );
};