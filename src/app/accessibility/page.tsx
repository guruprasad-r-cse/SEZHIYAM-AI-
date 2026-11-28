import type { Metadata } from "next";
import SectionPage from "@/components/section-page";

export const metadata: Metadata = {
  title: "Accessibility | SEZHIYAM AI",
  description:
    "Learn about language support, accessibility features and limitations.",
};

export default function AccessibilityPage() {
  return <SectionPage page="accessibility" />;
}
