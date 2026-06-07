import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, ArrowUpRight } from "lucide-react";
import { Logo } from "./Logo";

/* Dark navy footer — consistent with Results section */
export const Footer = () => (
  <footer
    className="relative border-t overflow-hidden"
    style={{ background: "hsl(222 58% 5.5%)", borderTopColor: "hsl(222 32% 18%)" }}
  >
    {/* Top accent line */}
    <div
      className="absolute inset-x-0 top-0 h-px"
      style={{ background: "linear-gradient(90deg, transparent, hsl(223 99% 48% / 0.45), transparent)" }}
    />
    <div
      className="absolute inset-0 pointer-events-none opacity-40"
      style={{
        background: "radial-gradient(ellipse 80% 50% at 50% 0%, hsl(223 99% 48% / 0.08) 0%, transparent 55%)",
      }}
    />

    <div className="container-enterprise relative py-16 md:py-20 lg:py-24">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-16">

        {/* Brand + contact */}
        <div className="md:col-span-5">
          <Logo />
          <div className="mt-8 md:mt-10 flex flex-col gap-4 text-sm text-[hsl(215_16%_62%)]">
            <a
              href="mailto:amit@solutionsoftech.com"
              className="flex items-center gap-3 transition-colors hover:text-[hsl(223_99%_72%)]"
            >
              <span className="h-9 w-9 rounded-xl flex items-center justify-center shrink-0 border border-[hsl(223_35%_26%)] bg-[hsl(222_44%_11%)] text-[hsl(225_80%_68%)]">
                <Mail className="h-4 w-4" strokeWidth={1.75} />
              </span>
              amit@solutionsoftech.com
            </a>

            <a
              href="tel:+918851283166"
              className="flex items-center gap-3 transition-colors hover:text-[hsl(223_99%_72%)]"
            >
              <span className="h-9 w-9 rounded-xl flex items-center justify-center shrink-0 border border-[hsl(223_35%_26%)] bg-[hsl(222_44%_11%)] text-[hsl(225_80%_68%)]">
                <Phone className="h-4 w-4" strokeWidth={1.75} />
              </span>
              +91 88512 83166
            </a>

            <div className="flex items-start gap-3 text-[hsl(215_16%_62%)]">
              <span className="h-9 w-9 rounded-xl flex items-center justify-center shrink-0 mt-0.5 border border-[hsl(223_35%_26%)] bg-[hsl(222_44%_11%)] text-[hsl(225_80%_68%)]">
                <MapPin className="h-4 w-4" strokeWidth={1.75} />
              </span>
              <span className="leading-relaxed pt-1">
                SF-02, D-10, Pandav Nagar,<br />New Delhi - 110092
              </span>
            </div>
          </div>
        </div>

        {/* Navigate */}
        <div className="md:col-span-3">
          <h4 className="text-[11px] uppercase tracking-[0.18em] font-semibold mb-5 text-[hsl(215_14%_48%)]">
            Navigate
          </h4>
          <ul className="space-y-3 text-sm">
            {[
              { href: "/",                  label: "Home" },
              { href: "/#services",         label: "Services" },
              { href: "/#who-is-this-for",  label: "Who Is This For" },
              { href: "/#approach",         label: "Approach" },
              { href: "/#why-choose-us",    label: "Why Choose Us" },
              { href: "/#results",          label: "Results" },
              { href: "/contact",           label: "Contact" },
            ].map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="text-[hsl(215_16%_60%)] transition-colors hover:text-[hsl(210_22%_92%)]"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* CTA */}
        <div className="md:col-span-4">
          <h4 className="text-[11px] uppercase tracking-[0.18em] font-semibold mb-5 text-[hsl(215_14%_48%)]">
            Get Started
          </h4>
          <Link
            to="/contact"
            className="group inline-flex items-center justify-between w-full rounded-xl px-5 py-4 text-sm font-medium transition-all duration-200 border border-[hsl(223_32%_26%)] bg-[hsl(222_44%_11%)] text-[hsl(210_22%_92%)] hover:border-[hsl(223_99%_48%_/_0.45)] hover:shadow-[0_0_32px_-8px_hsl(223_99%_48%_/_0.2)]"
          >
            <span>Book a Free Strategy Call</span>
            <ArrowUpRight className="h-4 w-4 text-[hsl(215_14%_55%)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>

      <div className="mt-16 md:mt-20 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[hsl(215_14%_44%)] border-t border-[hsl(222_32%_16%)]">
        <p>© {new Date().getFullYear()} Solutionsoftech. All rights reserved.</p>
      </div>
    </div>
  </footer>
);
