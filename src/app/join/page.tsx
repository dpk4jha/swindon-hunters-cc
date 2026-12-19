import type { Metadata } from "next";
import { PageContainer } from "@/components/PageContainer";
import { loadConfig } from "@/config/env";

export const metadata: Metadata = { title: "Join Us" };

export default function JoinPage() {
  const { contactEmail, siteName } = loadConfig();

  return (
    <PageContainer title="Join Us" intro={`New and returning players of all abilities are welcome at ${siteName}.`}>
      <p>
        To find out about playing, training and membership, get in touch and a club officer will reply. Please do not
        include sensitive personal details in your first message.
      </p>
      {contactEmail ? (
        <a
          href={`mailto:${contactEmail}?subject=${encodeURIComponent("Joining Swindon Hunters")}`}
          className="inline-block rounded bg-slate-900 px-6 py-3 font-semibold text-white hover:bg-slate-700"
        >
          Email the club
        </a>
      ) : (
        <p role="status">The club contact address is not available yet. Please check back soon.</p>
      )}
    </PageContainer>
  );
}
