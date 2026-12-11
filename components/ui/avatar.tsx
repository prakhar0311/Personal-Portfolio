import Image from "next/image";
import { site } from "@/data/site";

/** Small round avatar (navbar badge). */
export function Avatar({ className = "" }: { className?: string }) {
  return (
    <span className={`relative block overflow-hidden rounded-full ${className}`}>
      <Image src={site.avatar.src} alt="" fill sizes="40px" className="object-cover" priority />
      <span className="sr-only">{site.avatar.alt}</span>
    </span>
  );
}
