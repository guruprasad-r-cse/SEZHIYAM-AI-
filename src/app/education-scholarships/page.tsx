import type { Metadata } from "next";
import SectionPage from "@/components/section-page";

export const metadata: Metadata = {
  title: "Education and Scholarships | SEZHIYAM AI",
  description:
    "Explore scholarship information and prepare for education opportunities.",
};

export default function EducationScholarshipsPage() {
  return <SectionPage page="education" />;
}
