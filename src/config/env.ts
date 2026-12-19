export type AppConfig = {
  siteName: string;
  siteUrl: string;
  contactEmail: string | null;
  playCricketUrl: string | null;
  logLevel: "debug" | "info" | "warn" | "error";
};

const LOG_LEVELS = ["debug", "info", "warn", "error"] as const;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validEmail(value: string | undefined): string | null {
  return value && EMAIL_PATTERN.test(value) ? value : null;
}

// Only http(s) URLs are accepted so configuration cannot inject javascript: links.
function validHttpUrl(value: string | undefined): string | null {
  if (!value) return null;
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:" ? url.toString() : null;
  } catch {
    return null;
  }
}

export function loadConfig(env: Record<string, string | undefined> = process.env): AppConfig {
  const level = env.LOG_LEVEL as AppConfig["logLevel"] | undefined;
  return {
    siteName: env.NEXT_PUBLIC_SITE_NAME || "Swindon Hunters Cricket Club",
    siteUrl: env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
    contactEmail: validEmail(env.CONTACT_EMAIL),
    playCricketUrl: validHttpUrl(env.PLAY_CRICKET_URL),
    logLevel: level && LOG_LEVELS.includes(level) ? level : "info",
  };
}
