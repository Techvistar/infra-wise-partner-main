import { ReactNode } from "react";

interface PageHeaderProps {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  children?: ReactNode;
}

export const PageHeader = ({ eyebrow, title, description, children }: PageHeaderProps) => {
  return (
    <section className="relative overflow-hidden bg-background pt-28 md:pt-32 pb-16 md:pb-20 border-b border-border">
      <div className="container-enterprise relative">
        <div className="max-w-4xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-accent">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            {eyebrow}
          </div>
          <h1 className="heading-display mt-6 text-foreground" style={{ letterSpacing: '-0.03em' }}>
            {title}
          </h1>
          {description && (
            <p className="mt-6 text-lg md:text-xl text-muted-foreground max-w-3xl leading-relaxed tracking-[-0.01em]">
              {description}
            </p>
          )}
          {children && <div className="mt-10">{children}</div>}
        </div>
      </div>
    </section>
  );
};