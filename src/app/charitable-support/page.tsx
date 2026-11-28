import type { Metadata } from "next";
import SectionPage from "@/components/section-page";

export const metadata: Metadata = {
  title: "Charitable Support | SEZHIYAM AI",
  description:
    "Learn how to explore community organisations and charitable assistance.",
};

export default function CharitableSupportPage() {
  return <SectionPage page="charity" />;
}
