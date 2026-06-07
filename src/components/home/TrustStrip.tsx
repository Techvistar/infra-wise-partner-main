import { Award, ShieldCheck, Users, Network, Layers } from "lucide-react";

const items = [
  { icon: Award, label: "20+ Years Experience" },
  { icon: Layers, label: "500+ Deployments Delivered" },
  { icon: Users, label: "Certified Infrastructure Engineers" },
  { icon: ShieldCheck, label: "Enterprise Security Practices" },
  { icon: Network, label: "Vendor-Neutral Architecture" },
];

export const TrustStrip = () => {
  return (
    <section className="border-y border-border bg-surface">
      <div className="container-enterprise py-8">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
          {items.map((item) => (
            <div key={item.label} className="flex items-center gap-3 text-sm">
              <item.icon className="h-5 w-5 text-accent shrink-0" />
              <span className="font-medium text-foreground/80">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};