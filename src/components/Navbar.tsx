import Link from "next/link";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/teams/1st-xi", label: "1st XI" },
  { href: "/teams/2nd-xi", label: "2nd XI" },
  { href: "/teams/3rd-xi", label: "3rd XI" },
  { href: "/availability", label: "Availability" },
  { href: "/selection", label: "Team Selection" },
  { href: "/players", label: "Players & Stats" },
  { href: "/gallery-events", label: "Gallery & Events" },
  { href: "/join-us", label: "Join Us" },
];

export default function Navbar() {
  return (
    <header className="bg-slate-900 text-white border-b border-slate-800">
      <div className="max-w-6xl mx-auto px-4 py-4 flex flex-wrap items-center justify-between gap-4">
        <Link href="/" className="font-bold text-lg tracking-tight text-emerald-400">
          Swindon Hunters CC
        </Link>
        <nav className="flex flex-wrap items-center gap-4 text-sm">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-slate-200 hover:text-emerald-400 transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}