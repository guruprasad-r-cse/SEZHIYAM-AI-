import type { Metadata } from "next";
import SectionPage from "@/components/section-page";

export const metadata: Metadata = {
  title: "Government Schemes | SEZHIYAM AI",
  description:
    "Explore starting points for central and Tamil Nadu government support.",
};

export default function GovernmentSchemesPage() {
  return <SectionPage page="government" />;
}
