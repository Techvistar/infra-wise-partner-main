import { Link } from "react-router-dom";

interface LogoProps {
  variant?: "dark" | "light";
}

export const Logo = ({ variant }: LogoProps = {}) => {
  const isDark = variant === "light"; /* "light" variant = shown on dark bg */
  return (
    <Link to="/" className="flex items-center gap-2.5 group">
      <div
        className="relative h-8 w-8 rounded-lg flex items-center justify-center shrink-0 transition-opacity duration-150 group-hover:opacity-85"
        style={{ background: "hsl(223 99% 48%)" }}
      >
        <svg viewBox="0 0 24 24" fill="none" className="h-4.5 w-4.5" style={{ color: "#fff" }}>
          <path d="M3 7L12 3L21 7V17L12 21L3 17V7Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          <path d="M3 7L12 11M12 11L21 7M12 11V21" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
        </svg>
      </div>
      <div className="flex flex-col leading-none">
        <span
          className="text-[15px] font-semibold tracking-tight"
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            color: isDark ? "hsl(210 22% 94%)" : "hsl(222 50% 10%)",
          }}
        >
          Solutionsoftech
        </span>
        <span
          className="text-[10px] font-medium tracking-[0.16em] uppercase mt-0.5"
          style={{ color: isDark ? "hsl(215 14% 55%)" : "hsl(220 12% 52%)" }}
        >
          B2B Lead Generation
        </span>
      </div>
    </Link>
  );
};
