import type { Metadata } from "next";
import { PageContainer } from "@/components/PageContainer";

export const metadata: Metadata = { title: "Privacy" };

export default function PrivacyPage() {
  return (
    <PageContainer title="Privacy" intro="Draft privacy notice. This must be reviewed and approved by the club before launch.">
      <p>
        This website does not currently collect personal data through forms, accounts or analytics. If you email the
        club, your message and address are handled by the club&apos;s email provider and used only to reply to you.
      </p>
      <p>
        When member accounts, enquiry forms or payments are added, this notice will be updated to explain what data is
        collected, why, how long it is kept, and how to request access or deletion under UK GDPR.
      </p>
    </PageContainer>
  );
}
