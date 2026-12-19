import type { Metadata } from "next";
import { PageContainer } from "@/components/PageContainer";
import { loadConfig } from "@/config/env";

export const metadata: Metadata = { title: "Fixtures & Results" };

export default function FixturesPage() {
  const { playCricketUrl } = loadConfig();

  return (
    <PageContainer
      title="Fixtures & Results"
      intro="Official fixtures, results, scorecards and league tables are published on Play-Cricket."
    >
      {playCricketUrl ? (
        <a
          href={playCricketUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block rounded bg-slate-900 px-6 py-3 font-semibold text-white hover:bg-slate-700"
        >
          View on Play-Cricket
        </a>
      ) : (
        <p role="status">The Play-Cricket link is not available yet. Please check back soon.</p>
      )}
    </PageContainer>
  );
}
