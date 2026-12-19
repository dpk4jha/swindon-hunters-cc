import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageContainer } from "@/components/PageContainer";
import { TEAMS, getTeam } from "@/content/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return TEAMS.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const team = getTeam((await params).slug);
  return { title: team?.name ?? "Team" };
}

export default async function TeamPage({ params }: Props) {
  const team = getTeam((await params).slug);
  if (!team) notFound();

  return (
    <PageContainer title={team.name} intro={team.division}>
      <p>{team.summary}</p>
      <section aria-labelledby="squad-placeholder">
        <h2 id="squad-placeholder" className="text-xl font-semibold">
          Squad placeholders
        </h2>
        <p className="mt-1 text-sm">
          Synthetic placeholders only. Names and details will be added after
          approval.
        </p>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {team.members.map((member) => (
            <li key={member.name} className="rounded border border-slate-200 p-3">
              <p className="font-medium">{member.name}</p>
              <p className="text-sm">{member.role}</p>
            </li>
          ))}
        </ul>
      </section>
      <p>
        <Link href="/fixtures" className="underline">
          View fixtures and results
        </Link>
      </p>
    </PageContainer>
  );
}
