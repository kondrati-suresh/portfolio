import type { Metadata } from "next";
import { EditorialSubpageShell } from "@/components/EditorialSubpageShell";
import { ContactFooter } from "@/components/ContactFooter";

export const metadata: Metadata = {
  title: "Contact — Kondrati Suresh",
  description:
    "Get in touch with Kondrati Suresh for remote internships in AI/ML, Python, or backend development.",
};

export default function ContactPage() {
  return (
    <EditorialSubpageShell
      eyebrow="GET IN TOUCH"
      title="CONTACT"
      subtitle="Seeking remote internships in AI/ML, Python, and backend engineering. Reach out directly via email or connect on GitHub and LinkedIn."
    >
      <ContactFooter hideFooterBar />
    </EditorialSubpageShell>
  );
}
