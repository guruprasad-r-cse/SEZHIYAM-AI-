import type { Metadata } from "next";
import SectionPage from "@/components/section-page";

export const metadata: Metadata = {
  title: "About SEZHIYAM AI",
  description:
    "Learn about SEZHIYAM AI and its people-first approach to assistance.",
};

export default function AboutPage() {
  return <SectionPage page="about" />;
}
