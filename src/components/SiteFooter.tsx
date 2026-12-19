import Link from "next/link";
import { FOOTER_ITEMS } from "@/content/site";

export function SiteFooter({ siteName }: { siteName: string }) {
  return (
    <footer className="mt-16 border-t border-slate-200">
      <div className="mx-auto flex max-w-5xl flex-col gap-2 px-4 py-6 text-sm sm:flex-row sm:justify-between">
        <p>&copy; {siteName}</p>
        <nav aria-label="Footer">
          <ul className="flex gap-5">
            {FOOTER_ITEMS.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="inline-block py-2 hover:underline">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
