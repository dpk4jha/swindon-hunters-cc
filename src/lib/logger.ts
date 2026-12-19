import { loadConfig, type AppConfig } from "@/config/env";

type Level = AppConfig["logLevel"];

const ORDER: Record<Level, number> = { debug: 10, info: 20, warn: 30, error: 40 };

// One JSON line per event on stdout/stderr so any host or Cloud Run can collect it. Callers must not pass secrets or personal data.
export function createLogger(level: Level = loadConfig().logLevel, sink: (line: string) => void = console.log) {
  const log = (at: Level, message: string, fields: Record<string, unknown> = {}) => {
    if (ORDER[at] < ORDER[level]) return;
    sink(JSON.stringify({ time: new Date().toISOString(), level: at, message, ...fields }));
  };
  return {
    debug: (m: string, f?: Record<string, unknown>) => log("debug", m, f),
    info: (m: string, f?: Record<string, unknown>) => log("info", m, f),
    warn: (m: string, f?: Record<string, unknown>) => log("warn", m, f),
    error: (m: string, f?: Record<string, unknown>) => log("error", m, f),
  };
}

export const logger = createLogger();
