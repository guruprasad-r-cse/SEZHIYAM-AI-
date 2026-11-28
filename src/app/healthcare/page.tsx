import type { Metadata } from "next";
import SectionPage from "@/components/section-page";

export const metadata: Metadata = {
  title: "Healthcare | SEZHIYAM AI",
  description:
    "Find reliable starting points for public healthcare services and care.",
};

export default function HealthcarePage() {
  return <SectionPage page="healthcare" />;
}
