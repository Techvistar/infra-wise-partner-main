import { Star } from "lucide-react";

const initials = ["RM", "SK", "PA", "VN"];
const palette = ["bg-[hsl(222,89%,55%)]", "bg-[hsl(158,64%,38%)]", "bg-[hsl(28,90%,55%)]", "bg-[hsl(280,70%,55%)]"];

export const SocialProof = ({ variant = "light" }: { variant?: "light" | "dark" }) => {
  const text = variant === "light" ? "text-foreground/80" : "text-white/80";
  const muted = variant === "light" ? "text-muted-foreground" : "text-white/60";
  const ring = variant === "light" ? "ring-background" : "ring-primary";
  return (
    <div className="flex items-center gap-4">
      <div className="flex -space-x-2.5">
        {initials.map((i, idx) => (
          <div
            key={i}
            className={`h-9 w-9 rounded-full ${palette[idx]} flex items-center justify-center text-[11px] font-semibold text-white ring-2 ${ring}`}
          >
            {i}
          </div>
        ))}
      </div>
      <div>
        <div className="flex items-center gap-1">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
          ))}
          <span className={`ml-1.5 text-xs font-semibold ${text}`}>4.9/5</span>
        </div>
        <div className={`text-xs ${muted} mt-0.5`}>Trusted by 500+ enterprise IT leaders</div>
      </div>
    </div>
  );
};