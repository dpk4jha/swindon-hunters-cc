export type AppConfig = {
  siteName: string;
  siteUrl: string;
  logLevel: "debug" | "info" | "warn" | "error";
};

const LOG_LEVELS = ["debug", "info", "warn", "error"] as const;

export function loadConfig(env: Record<string, string | undefined> = process.env): AppConfig {
  const level = env.LOG_LEVEL as AppConfig["logLevel"] | undefined;
  return {
    siteName: env.NEXT_PUBLIC_SITE_NAME || "Swindon Hunters Cricket Club",
    siteUrl: env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
    logLevel: level && LOG_LEVELS.includes(level) ? level : "info",
  };
}
