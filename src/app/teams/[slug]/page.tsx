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
      <p>
        <Link href="/fixtures" className="underline">
          View fixtures and results
        </Link>
      </p>
    </PageContainer>
  );
}
