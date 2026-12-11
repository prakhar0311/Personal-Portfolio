import { Mail } from "lucide-react";
import type { ComponentType, SVGProps } from "react";
import { socials, type SocialLink } from "@/data/site";
import { GitHubIcon, LinkedInIcon } from "./brand-icons";

const icons: Record<SocialLink["label"], ComponentType<SVGProps<SVGSVGElement>>> = {
  GitHub: GitHubIcon,
  LinkedIn: LinkedInIcon,
  Email: Mail,
};

export function SocialLinks({
  className = "",
  size = "md",
}: {
  className?: string;
  size?: "sm" | "md";
}) {
  const box = size === "sm" ? "size-9" : "size-11";
  return (
    <ul className={`flex items-center gap-2.5 ${className}`}>
      {socials.map(({ label, href }) => {
        const Icon = icons[label];
        const external = href.startsWith("http");
        return (
          <li key={label}>
            <a
              href={href}
              aria-label={label}
              title={label}
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className={`glass grid ${box} place-items-center rounded-full text-fg-muted transition-all duration-300 hover:-translate-y-0.5 hover:text-fg hover:shadow-[0_0_24px_var(--glow-purple)]`}
            >
              <Icon className="size-[18px]" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
