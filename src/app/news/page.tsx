import type { Metadata } from "next";
import Link from "next/link";
import { PageContainer } from "@/components/PageContainer";
import { latestNews } from "@/content/site";

export const metadata: Metadata = { title: "News" };

export default function NewsPage() {
  const posts = latestNews(50);

  return (
    <PageContainer title="News" intro="Club news and match reports.">
      {posts.length === 0 ? (
        <p role="status">No news yet.</p>
      ) : (
        <ul className="space-y-4">
          {posts.map((post) => (
            <li key={post.slug} className="rounded border border-slate-200 p-4">
              <h2 className="text-xl font-semibold">
                <Link href={`/news/${post.slug}`} className="hover:underline">
                  {post.title}
                </Link>
              </h2>
              <p className="text-sm">
                <time dateTime={post.date}>{post.date}</time>
              </p>
              <p className="mt-2">{post.summary}</p>
            </li>
          ))}
        </ul>
      )}
    </PageContainer>
  );
}
