import type { Metadata } from "next";
import Link from "next/link";
import { PageContainer } from "@/components/PageContainer";
import { TEAMS } from "@/content/site";

export const metadata: Metadata = { title: "Teams" };

export default function TeamsPage() {
  return (
    <PageContainer title="Teams" intro="Swindon Hunters run three teams in the WCCL.">
      <ul className="grid gap-4 sm:grid-cols-3">
        {TEAMS.map((team) => (
          <li key={team.slug} className="rounded border border-slate-200 p-4">
            <h2 className="text-xl font-semibold">
              <Link href={`/teams/${team.slug}`} className="hover:underline">
                {team.name}
              </Link>
            </h2>
            <p className="mt-1 text-sm">{team.division}</p>
          </li>
        ))}
      </ul>
    </PageContainer>
  );
}
