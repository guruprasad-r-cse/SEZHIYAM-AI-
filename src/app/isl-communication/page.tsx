import type { Metadata } from "next";
import SectionPage from "@/components/section-page";

export const metadata: Metadata = {
  title: "ISL Communication Assistant | SEZHIYAM AI",
  description:
    "Open the Indian Sign Language communication assistant prototype.",
};

export default function IslCommunicationPage() {
  return <SectionPage page="isl" />;
}
