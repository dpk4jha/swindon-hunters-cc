"use client";

import { useMemo, useState, useTransition } from "react";
import {
  emptySquad,
  findDuplicatePlayerIds,
  getPlayerAssignedXi,
  normalizeSquad,
  type SquadMap,
  XI_TEAMS,
} from "@/lib/selection";

export interface SelectionPlayer {
  id: string;
  name: string;
  primaryTeam: string | null;
  playingRole: string | null;
  availabilityStatus: "AVAILABLE" | "MAYBE" | "UNAVAILABLE" | "UNSET";
  availabilityNote: string | null;
}

interface SelectionBoardClientProps {
  matchId: string;
  matchLabel: string;
  initialSquad: unknown;
  initialPublished: boolean;
  players: SelectionPlayer[];
  onSaveSelection: (payload: {
    matchId: string;
    squad: SquadMap;
    published: boolean;
  }) => Promise<{ ok: boolean; error?: string }>;
}

export default function SelectionBoardClient({
  matchId,
  matchLabel,
  initialSquad,
  initialPublished,
  players,
  onSaveSelection,
}: SelectionBoardClientProps) {
  const [squad, setSquad] = useState<SquadMap>(() => normalizeSquad(initialSquad));
  const [activeXi, setActiveXi] = useState<keyof SquadMap>("1st XI");
  const [published, setPublished] = useState<boolean>(initialPublished);
  const [search, setSearch] = useState("");
  const [feedback, setFeedback] = useState<{ type: "success" | "error"; text: string } | null>(
    null
  );
  const [isPending, startTransition] = useTransition();

  const playerMap = useMemo(
    () => new Map(players.map((p) => [p.id, p])),
    [players]
  );

  const duplicateIds = useMemo(() => findDuplicatePlayerIds(squad), [squad]);

  const filteredPlayers = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return players;
    return players.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        (p.playingRole ?? "").toLowerCase().includes(q) ||
        (p.primaryTeam ?? "").toLowerCase().includes(q)
    );
  }, [players, search]);

  function addPlayerToActiveXi(playerId: string) {
    setFeedback(null);

    // Block adding a player already selected in ANY XI
    const existingXi = getPlayerAssignedXi(squad, playerId);
    if (existingXi) {
      const playerName = playerMap.get(playerId)?.name ?? "Player";
      setFeedback({
        type: "error",
        text: `${playerName} is already selected in ${existingXi}. Remove them from ${existingXi} first to prevent duplicate selection.`,
      });
      return;
    }

    setSquad((prev) => {
      const next = normalizeSquad(prev);
      if (next[activeXi].includes(playerId)) return next;
      next[activeXi] = [...next[activeXi], playerId];
      return next;
    });
  }

  function removePlayerFromXi(xi: keyof SquadMap, playerId: string) {
    setFeedback(null);
    setSquad((prev) => {
      const next = normalizeSquad(prev);
      next[xi] = next[xi].filter((id) => id !== playerId);
      return next;
    });
  }

  function handleClearAll() {
    setFeedback(null);
    setSquad(emptySquad());
  }

  function handleSave() {
    setFeedback(null);
    const dupes = findDuplicatePlayerIds(squad);
    if (dupes.length > 0) {
      const names = dupes.map((id) => playerMap.get(id)?.name ?? id).join(", ");
      setFeedback({
        type: "error",
        text: `Cannot save: duplicate player(s) detected across sides (${names}).`,
      });
      return;
    }

    startTransition(async () => {
      const result = await onSaveSelection({ matchId, squad, published });
      if (result.ok) {
        setFeedback({
          type: "success",
          text: `Selection saved for ${matchLabel}.`,
        });
      } else {
        setFeedback({
          type: "error",
          text: result.error ?? "Failed to save team selection.",
        });
      }
    });
  }

  return (
    <div className="space-y-6">
      {/* Top Action Bar */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Selected Fixture
          </p>
          <p className="font-bold text-slate-900">{matchLabel}</p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <label className="inline-flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
            <input
              type="checkbox"
              checked={published}
              onChange={(e) => setPublished(e.target.checked)}
              className="rounded border-slate-300"
            />
            Publish team sheet
          </label>

          <button
            type="button"
            onClick={handleClearAll}
            className="px-3 py-2 rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-50 text-xs font-semibold"
          >
            Clear All XIs
          </button>

          <button
            type="button"
            disabled={isPending || duplicateIds.length > 0}
            onClick={handleSave}
            className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white text-sm font-semibold transition-colors"
          >
            {isPending ? "Saving..." : "Save 1st / 2nd / 3rd XI"}
          </button>
        </div>
      </div>

      {feedback && (
        <div
          className={`rounded-xl px-4 py-3 text-sm font-medium border ${
            feedback.type === "error"
              ? "bg-rose-50 border-rose-200 text-rose-800"
              : "bg-emerald-50 border-emerald-200 text-emerald-800"
          }`}
        >
          {feedback.text}
        </div>
      )}

      {/* Three XI Columns */}
      <div className="grid md:grid-cols-3 gap-5">
        {XI_TEAMS.map((xi) => {
          const isTarget = activeXi === xi;
          const ids = squad[xi];

          return (
            <div
              key={xi}
              className={`bg-white rounded-xl border p-5 flex flex-col justify-between transition-colors ${
                isTarget ? "border-emerald-500 ring-2 ring-emerald-500/20" : "border-slate-200"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100">
                  <div>
                    <h2 className="font-bold text-slate-900 text-lg">{xi}</h2>
                    <p className="text-xs text-slate-500">{ids.length} / 11 selected</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveXi(xi)}
                    className={`px-2.5 py-1 rounded-md text-xs font-semibold ${
                      isTarget
                        ? "bg-emerald-600 text-white"
                        : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                    }`}
                  >
                    {isTarget ? "Adding Here" : "Select Target"}
                  </button>
                </div>

                {ids.length === 0 ? (
                  <p className="text-xs text-slate-400 py-6 text-center">
                    No players assigned to {xi} yet.
                  </p>
                ) : (
                  <ul className="divide-y divide-slate-100 mt-2">
                    {ids.map((playerId, index) => {
                      const player = playerMap.get(playerId);
                      return (
                        <li
                          key={playerId}
                          className="py-2.5 flex items-center justify-between gap-2 text-sm"
                        >
                          <div>
                            <span className="text-xs font-mono text-slate-400 mr-2">
                              {index + 1}.
                            </span>
                            <span className="font-medium text-slate-900">
                              {player?.name ?? "Unknown Player"}
                            </span>
                            {player?.playingRole && (
                              <span className="block text-xs text-slate-500 pl-5">
                                {player.playingRole}
                              </span>
                            )}
                          </div>
                          <button
                            type="button"
                            onClick={() => removePlayerFromXi(xi, playerId)}
                            className="text-xs font-semibold text-rose-600 hover:text-rose-800"
                          >
                            Remove
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Player Pool (Duplicate-Protected) */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Club Player Pool (Target: {activeXi})
            </h2>
            <p className="text-xs text-slate-500">
              Players already picked in another XI are locked so nobody is selected twice.
            </p>
          </div>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search player or role..."
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm w-full sm:w-64"
          />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {filteredPlayers.map((player) => {
            const assignedXi = getPlayerAssignedXi(squad, player.id);
            const isAlreadyPicked = assignedXi !== null;

            const statusBadge =
              player.availabilityStatus === "AVAILABLE"
                ? "bg-emerald-100 text-emerald-800"
                : player.availabilityStatus === "MAYBE"
                ? "bg-amber-100 text-amber-800"
                : player.availabilityStatus === "UNAVAILABLE"
                ? "bg-rose-100 text-rose-800"
                : "bg-slate-100 text-slate-600";

            return (
              <div
                key={player.id}
                className={`rounded-lg border p-3.5 flex items-center justify-between gap-3 ${
                  isAlreadyPicked ? "bg-slate-50 border-slate-200 opacity-75" : "bg-white border-slate-200"
                }`}
              >
                <div className="min-w-0">
                  <p className="font-semibold text-sm text-slate-900 truncate">{player.name}</p>
                  <p className="text-xs text-slate-500 truncate">
                    {player.playingRole ?? "Player"}
                    {player.primaryTeam ? ` • ${player.primaryTeam}` : ""}
                  </p>
                  <span
                    className={`mt-1.5 inline-block px-2 py-0.5 rounded-full text-[11px] font-semibold ${statusBadge}`}
                  >
                    {player.availabilityStatus}
                  </span>
                </div>

                {isAlreadyPicked ? (
                  <span className="shrink-0 px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 text-xs font-semibold">
                    In {assignedXi}
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => addPlayerToActiveXi(player.id)}
                    className="shrink-0 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-emerald-600 text-white text-xs font-semibold transition-colors"
                  >
                    + {activeXi}
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}