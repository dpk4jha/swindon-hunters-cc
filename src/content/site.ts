// Placeholder content. Replace with approved club copy; team names and branding are unconfirmed.

export type NavItem = { label: string; href: string };

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Teams", href: "/teams" },
  { label: "Fixtures & Results", href: "/fixtures" },
  { label: "News", href: "/news" },
  { label: "Join Us", href: "/join" },
  { label: "Contact", href: "/contact" },
];

export const FOOTER_ITEMS: NavItem[] = [
  { label: "Privacy", href: "/privacy" },
  { label: "Contact", href: "/contact" },
];

export type Team = { slug: string; name: string; division: string; summary: string };

export const TEAMS: Team[] = [
  { slug: "first-xi", name: "1st XI", division: "WCCL division to be confirmed", summary: "Placeholder team description." },
  { slug: "second-xi", name: "2nd XI", division: "WCCL division to be confirmed", summary: "Placeholder team description." },
  { slug: "third-xi", name: "3rd XI", division: "WCCL division to be confirmed", summary: "Placeholder team description." },
];

export type NewsPost = { slug: string; title: string; date: string; summary: string; body: string[] };

export const NEWS_POSTS: NewsPost[] = [
  {
    slug: "sample-season-welcome",
    title: "Sample post: welcome to the new club website",
    date: "2026-12-19",
    summary: "Sample content showing how club news will appear.",
    body: [
      "This is a sample news post using synthetic content.",
      "Real news and match reports will be published here after editorial review.",
    ],
  },
  {
    slug: "sample-new-players-welcome",
    title: "Sample post: new players welcome",
    date: "2026-12-18",
    summary: "Sample content about recruiting players.",
    body: ["This is a sample post using synthetic content.", "Visit the Join Us page to find out how to get involved."],
  },
];

export function getTeam(slug: string): Team | undefined {
  return TEAMS.find((t) => t.slug === slug);
}

export function getNewsPost(slug: string): NewsPost | undefined {
  return NEWS_POSTS.find((p) => p.slug === slug);
}

export function latestNews(count: number): NewsPost[] {
  return [...NEWS_POSTS].sort((a, b) => b.date.localeCompare(a.date)).slice(0, count);
}
