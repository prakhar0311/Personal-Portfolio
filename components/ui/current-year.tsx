import { cacheLife } from "next/cache";

/** The current year, cached so the page can stay prerendered. */
export async function CurrentYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}
