export type SquadMap = {
  "1st XI": string[];
  "2nd XI": string[];
  "3rd XI": string[];
};

export const XI_TEAMS: Array<keyof SquadMap> = ["1st XI", "2nd XI", "3rd XI"];

export function emptySquad(): SquadMap {
  return {
    "1st XI": [],
    "2nd XI": [],
    "3rd XI": [],
  };
}

export function normalizeSquad(raw: unknown): SquadMap {
  const base = emptySquad();
  if (!raw || typeof raw !== "object") return base;

  const obj = raw as Record<string, unknown>;
  for (const xi of XI_TEAMS) {
    const list = obj[xi];
    if (Array.isArray(list)) {
      base[xi] = Array.from(new Set(list.filter((id): id is string => typeof id === "string")));
    }
  }
  return base;
}

export function findDuplicatePlayerIds(squad: SquadMap): string[] {
  const seen = new Set<string>();
  const duplicates = new Set<string>();

  for (const xi of XI_TEAMS) {
    for (const playerId of squad[xi]) {
      if (seen.has(playerId)) {
        duplicates.add(playerId);
      } else {
        seen.add(playerId);
      }
    }
  }
  return Array.from(duplicates);
}

export function getPlayerAssignedXi(squad: SquadMap, playerId: string): keyof SquadMap | null {
  for (const xi of XI_TEAMS) {
    if (squad[xi].includes(playerId)) {
      return xi;
    }
  }
  return null;
}