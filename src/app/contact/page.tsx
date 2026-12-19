import type { Metadata } from "next";
import { PageContainer } from "@/components/PageContainer";
import { loadConfig } from "@/config/env";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  const { contactEmail } = loadConfig();

  return (
    <PageContainer title="Contact" intro="Questions about the club, teams or sponsorship? Get in touch.">
      {contactEmail ? (
        <p>
          Email:{" "}
          <a href={`mailto:${contactEmail}`} className="underline">
            {contactEmail}
          </a>
        </p>
      ) : (
        <p role="status">The club contact address is not available yet. Please check back soon.</p>
      )}
    </PageContainer>
  );
}
