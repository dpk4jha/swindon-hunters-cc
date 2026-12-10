import { revalidatePath } from "next/cache";
import { db } from "@/prisma/db";
import {
  findDuplicatePlayerIds,
  normalizeSquad,
  type SquadMap,
} from "@/lib/selection";
import SelectionBoardClient, {
  type SelectionPlayer,
} from "./SelectionBoardClient";

export const dynamic = "force-dynamic";

interface SelectionPageProps {
  searchParams: Promise<{ matchId?: string }>;
}

async function saveSelectionAction(payload: {
  matchId: string;
  squad: SquadMap;
  published: boolean;
}): Promise<{ ok: boolean; error?: string }> {
  "use server";

  const cleanSquad = normalizeSquad(payload.squad);
  const duplicates = findDuplicatePlayerIds(cleanSquad);

  if (duplicates.length > 0) {
    return {
      ok: false,
      error: "Duplicate player detected across 1st XI, 2nd XI, and 3rd XI.",
    };
  }

  await db.orm.Match.where({ id: payload.matchId }).update({
    squadJson: cleanSquad,
    published: Boolean(payload.published),
  });

  revalidatePath("/selection");
  revalidatePath(`/selection?matchId=${encodeURIComponent(payload.matchId)}`);
  revalidatePath("/teams/1st-xi");
  revalidatePath("/teams/2nd-xi");
  revalidatePath("/teams/3rd-xi");

  return { ok: true };
}

export default async function SelectionPage({ searchParams }: SelectionPageProps) {
  const params = await searchParams;

  const [players, matches, allAvailability] = await Promise.all([
    db.orm.User.all(),
    db.orm.Match.all(),
    db.orm.Availability.all(),
  ]);

  const sortedMatches = [...matches].sort(
    (a, b) => new Date(a.matchDate).getTime() - new Date(b.matchDate).getTime()
  );

  const selectedMatch =
    sortedMatches.find((m) => m.id === params.matchId) ?? sortedMatches[0] ?? null;

  if (!selectedMatch) {
    return (
      <div className="bg-white border border-slate-200 rounded-xl p-8 space-y-2">
        <h1 className="text-2xl font-bold text-slate-900">Team Selection</h1>
        <p className="text-sm text-slate-600">
          No fixtures found yet. Add or seed Saturday matches first to pick 1st XI, 2nd XI, and 3rd XI squads.
        </p>
      </div>
    );
  }

  const matchDayKey = new Date(selectedMatch.matchDate).toISOString().slice(0, 10);
  const dayAvailability = new Map(
    allAvailability
      .filter((entry) => new Date(entry.matchDate).toISOString().slice(0, 10) === matchDayKey)
      .map((entry) => [entry.userId, entry])
  );

  const enrichedPlayers: SelectionPlayer[] = [...players]
    .sort((a, b) => a.name.localeCompare(b.name))
    .map((p) => {
      const avail = dayAvailability.get(p.id);
      return {
        id: p.id,
        name: p.name,
        primaryTeam: p.primaryTeam ?? null,
        playingRole: p.playingRole ?? null,
        availabilityStatus:
          (avail?.status as SelectionPlayer["availabilityStatus"]) ?? "UNSET",
        availabilityNote: avail?.note ?? null,
      };
    });

  const matchDateFormatted = new Date(selectedMatch.matchDate).toLocaleDateString("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs uppercase tracking-wider font-semibold text-emerald-700">
          Swindon Hunters CC • Captain Selection Desk
        </p>
        <h1 className="text-3xl font-bold text-slate-900 mt-1">
          1st XI, 2nd XI &amp; 3rd XI Selection
        </h1>
        <p className="text-slate-600 mt-1 text-sm">
          Assign available club players to each Saturday side with automatic cross-team duplicate protection.
        </p>
      </div>

      {sortedMatches.length > 1 && (
        <div className="flex flex-wrap gap-2">
          {sortedMatches.map((m) => {
            const active = m.id === selectedMatch.id;
            const d = new Date(m.matchDate).toLocaleDateString("en-GB", {
              day: "numeric",
              month: "short",
            });
            return (
              <a
                key={m.id}
                href={`/selection?matchId=${encodeURIComponent(m.id)}`}
                className={`px-3.5 py-2 rounded-lg text-sm font-medium border ${
                  active
                    ? "bg-slate-900 text-white border-slate-900"
                    : "bg-white text-slate-700 border-slate-200 hover:border-slate-400"
                }`}
              >
                {d} — vs {m.opponent}
              </a>
            );
          })}
        </div>
      )}

      <SelectionBoardClient
        matchId={selectedMatch.id}
        matchLabel={`${matchDateFormatted} — vs ${selectedMatch.opponent} (${selectedMatch.venue})`}
        initialSquad={selectedMatch.squadJson}
        initialPublished={Boolean(selectedMatch.published)}
        players={enrichedPlayers}
        onSaveSelection={saveSelectionAction}
      />
    </div>
  );
}