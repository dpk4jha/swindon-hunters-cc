import { revalidatePath } from "next/cache";
import { db } from "@/prisma/db";

export const dynamic = "force-dynamic";

type StatusOption = "AVAILABLE" | "MAYBE" | "UNAVAILABLE";

interface AvailabilityPageProps {
  searchParams: Promise<{ matchId?: string }>;
}

async function saveAvailability(formData: FormData) {
  "use server";

  const userId = String(formData.get("userId") ?? "").trim();
  const matchDateRaw = String(formData.get("matchDate") ?? "").trim();
  const matchId = String(formData.get("matchId") ?? "").trim();
  const statusRaw = String(formData.get("status") ?? "AVAILABLE").trim();
  const noteRaw = String(formData.get("note") ?? "").trim();

  if (!userId || !matchDateRaw) return;

  const allowedStatuses: StatusOption[] = ["AVAILABLE", "MAYBE", "UNAVAILABLE"];
  const status: StatusOption = allowedStatuses.includes(statusRaw as StatusOption)
    ? (statusRaw as StatusOption)
    : "AVAILABLE";

  const matchDate = new Date(matchDateRaw);
  if (Number.isNaN(matchDate.getTime())) return;

  const note = noteRaw.length > 0 ? noteRaw.slice(0, 190) : null;

  await db.orm.Availability.upsert({
    create: {
      matchDate,
      userId,
      status,
      note,
    },
    update: {
      status,
      note,
    },
    conflictOn: {
      matchDate,
      userId,
    },
  });

  revalidatePath("/availability");
  revalidatePath("/selection");
  if (matchId) {
    revalidatePath(`/selection?matchId=${encodeURIComponent(matchId)}`);
  }
}

export default async function AvailabilityPage({ searchParams }: AvailabilityPageProps) {
  const params = await searchParams;

  const [players, matches, allAvailability] = await Promise.all([
    db.orm.User.all(),
    db.orm.Match.all(),
    db.orm.Availability.all(),
  ]);

  const sortedPlayers = [...players].sort((a, b) => a.name.localeCompare(b.name));
  const sortedMatches = [...matches].sort(
    (a, b) => new Date(a.matchDate).getTime() - new Date(b.matchDate).getTime()
  );

  const selectedMatch =
    sortedMatches.find((m) => m.id === params.matchId) ?? sortedMatches[0] ?? null;

  const activeDate = selectedMatch
    ? new Date(selectedMatch.matchDate)
    : new Date(`${new Date().toISOString().slice(0, 10)}T00:00:00.000Z`);

  const activeDayKey = activeDate.toISOString().slice(0, 10);
  const matchAvailability = allAvailability.filter(
    (entry) => new Date(entry.matchDate).toISOString().slice(0, 10) === activeDayKey
  );

  const availabilityByUser = new Map(
    matchAvailability.map((entry) => [entry.userId, entry])
  );

  const availableCount = matchAvailability.filter((e) => e.status === "AVAILABLE").length;
  const maybeCount = matchAvailability.filter((e) => e.status === "MAYBE").length;
  const unavailableCount = matchAvailability.filter((e) => e.status === "UNAVAILABLE").length;

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-wider font-semibold text-emerald-700">
            Swindon Hunters CC • Matchday Availability
          </p>
          <h1 className="text-3xl font-bold text-slate-900 mt-1">
            Saturday Match Availability
          </h1>
          <p className="text-slate-600 mt-1 text-sm">
            Update your status so 1st XI, 2nd XI, and 3rd XI captains can plan squads early.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 text-xs font-semibold">
          <span className="px-3 py-1.5 rounded-full bg-emerald-100 text-emerald-900">
            Available: {availableCount}
          </span>
          <span className="px-3 py-1.5 rounded-full bg-amber-100 text-amber-900">
            Maybe: {maybeCount}
          </span>
          <span className="px-3 py-1.5 rounded-full bg-rose-100 text-rose-900">
            Unavailable: {unavailableCount}
          </span>
        </div>
      </div>

      {/* Fixture Selector */}
      {sortedMatches.length > 0 && (
        <div className="bg-white border border-slate-200 rounded-xl p-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-3">
            Select Fixture Date
          </p>
          <div className="flex flex-wrap gap-2">
            {sortedMatches.map((match) => {
              const isSelected = selectedMatch?.id === match.id;
              const dateLabel = new Date(match.matchDate).toLocaleDateString("en-GB", {
                weekday: "short",
                day: "numeric",
                month: "short",
                year: "numeric",
              });
              return (
                <a
                  key={match.id}
                  href={`/availability?matchId=${encodeURIComponent(match.id)}`}
                  className={`px-3.5 py-2 rounded-lg text-sm font-medium border transition-colors ${
                    isSelected
                      ? "bg-slate-900 text-white border-slate-900"
                      : "bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-400"
                  }`}
                >
                  {dateLabel} — vs {match.opponent} ({match.venue})
                </a>
              );
            })}
          </div>
        </div>
      )}

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Submit / Update Form */}
        <form
          action={saveAvailability}
          className="bg-white border border-slate-200 rounded-xl p-6 space-y-4 h-fit"
        >
          <h2 className="text-lg font-bold text-slate-900">Update Your Status</h2>

          {selectedMatch && (
            <input type="hidden" name="matchId" value={selectedMatch.id} />
          )}

          <div>
            <label htmlFor="userId" className="block text-sm font-medium text-slate-700 mb-1">
              Player
            </label>
            <select
              id="userId"
              name="userId"
              required
              defaultValue={sortedPlayers[0]?.id ?? ""}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white"
            >
              {sortedPlayers.map((player) => (
                <option key={player.id} value={player.id}>
                  {player.name} {player.primaryTeam ? `(${player.primaryTeam})` : ""}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="matchDate" className="block text-sm font-medium text-slate-700 mb-1">
              Match Date
            </label>
            <input
              id="matchDate"
              name="matchDate"
              type="date"
              required
              defaultValue={activeDayKey}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label htmlFor="status" className="block text-sm font-medium text-slate-700 mb-1">
              Availability
            </label>
            <select
              id="status"
              name="status"
              defaultValue="AVAILABLE"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white"
            >
              <option value="AVAILABLE">Available</option>
              <option value="MAYBE">Maybe</option>
              <option value="UNAVAILABLE">Unavailable</option>
            </select>
          </div>

          <div>
            <label htmlFor="note" className="block text-sm font-medium text-slate-700 mb-1">
              Note (optional)
            </label>
            <input
              id="note"
              name="note"
              type="text"
              placeholder="e.g., Available after 12:30pm or work trip"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-semibold py-2.5 text-sm transition-colors"
          >
            Save Availability
          </button>
        </form>

        {/* Club Availability Roster */}
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-xl p-6">
          <h2 className="text-lg font-bold text-slate-900 mb-4">
            Squad Responses ({activeDayKey})
          </h2>

          {sortedPlayers.length === 0 ? (
            <p className="text-sm text-slate-500">
              No players found in the database yet. Seed players first to track availability.
            </p>
          ) : (
            <div className="divide-y divide-slate-100">
              {sortedPlayers.map((player) => {
                const entry = availabilityByUser.get(player.id);
                const status = entry?.status ?? "UNSET";

                const badgeClasses =
                  status === "AVAILABLE"
                    ? "bg-emerald-100 text-emerald-800"
                    : status === "MAYBE"
                    ? "bg-amber-100 text-amber-800"
                    : status === "UNAVAILABLE"
                    ? "bg-rose-100 text-rose-800"
                    : "bg-slate-100 text-slate-600";

                return (
                  <div
                    key={player.id}
                    className="py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2"
                  >
                    <div>
                      <p className="font-medium text-slate-900 text-sm">{player.name}</p>
                      <p className="text-xs text-slate-500">
                        {player.playingRole ?? "Squad Player"}
                        {player.primaryTeam ? ` • ${player.primaryTeam}` : ""}
                        {entry?.note ? ` • "${entry.note}"` : ""}
                      </p>
                    </div>
                    <span
                      className={`self-start sm:self-center px-2.5 py-1 rounded-full text-xs font-semibold ${badgeClasses}`}
                    >
                      {status}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}