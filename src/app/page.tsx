import Link from "next/link";
import { loadConfig } from "@/config/env";
import { latestNews } from "@/content/site";

export default function HomePage() {
  const { siteName } = loadConfig();

  return (
    <main id="main" className="mx-auto max-w-5xl px-4 py-12">
      <h1 className="text-3xl font-bold sm:text-5xl">{siteName}</h1>
      <p className="mt-4 max-w-2xl text-lg">
        Welcome to the home of Swindon Hunters. Find our teams, fixtures and results, and see how to join the club.
      </p>
      <Link
        href="/join"
        className="mt-6 inline-block rounded bg-slate-900 px-6 py-3 font-semibold text-white hover:bg-slate-700"
      >
        Join Us
      </Link>

      <section aria-labelledby="latest-news" className="mt-12">
        <h2 id="latest-news" className="text-2xl font-semibold">
          Latest news
        </h2>
        <ul className="mt-4 grid gap-4 sm:grid-cols-2">
          {latestNews(2).map((post) => (
            <li key={post.slug} className="rounded border border-slate-200 p-4">
              <h3 className="font-semibold">
                <Link href={`/news/${post.slug}`} className="hover:underline">
                  {post.title}
                </Link>
              </h3>
              <p className="mt-1 text-sm">{post.summary}</p>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
