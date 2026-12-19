import Link from "next/link";

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "Teams", href: "#teams" },
  { label: "Fixtures & Results", href: "#fixtures" },
  { label: "About", href: "#about" },
  { label: "Join Us", href: "#join" },
];

export function SiteHeader({ siteName }: { siteName: string }) {
  return (
    <header className="border-b border-slate-200">
      <div className="mx-auto flex max-w-5xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
        <span className="text-lg font-bold">{siteName}</span>
        <nav aria-label="Main">
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {NAV_ITEMS.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className="inline-block py-2 text-sm font-medium hover:underline focus-visible:outline-2 focus-visible:outline-offset-2"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
