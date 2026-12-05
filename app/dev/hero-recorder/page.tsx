import { notFound } from "next/navigation";
import HeroRecorder from "@/components/home/hero-video/HeroRecorder";

// Dev-only: renders the hero scene for scripts/record-hero.js. Not served in production.
export const metadata = { robots: { index: false, follow: false } };

export default function Page() {
  if (process.env.NODE_ENV === "production") notFound();
  return <HeroRecorder />;
}
