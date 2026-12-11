import type { AnchorHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "ghost";

const styles: Record<Variant, string> = {
  primary:
    "text-white bg-[linear-gradient(110deg,#7c3aed_0%,#6366f1_45%,#06b6d4_100%)] bg-[length:180%_100%] bg-left hover:bg-right shadow-[0_8px_30px_-8px_rgb(124_58_237/0.6)] hover:shadow-[0_12px_40px_-8px_rgb(34_211_238/0.55)]",
  ghost: "glass text-fg hover:border-line-strong",
};

export function ButtonLink({
  variant = "primary",
  children,
  className = "",
  ...props
}: AnchorHTMLAttributes<HTMLAnchorElement> & { variant?: Variant; children: ReactNode }) {
  return (
    <a
      {...props}
      className={`group inline-flex h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-medium tracking-tight transition-all duration-500 hover:-translate-y-0.5 ${styles[variant]} ${className}`}
    >
      {children}
    </a>
  );
}
