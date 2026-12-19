import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageContainer } from "@/components/PageContainer";
import { NEWS_POSTS, getNewsPost } from "@/content/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return NEWS_POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getNewsPost((await params).slug);
  return { title: post?.title ?? "News", description: post?.summary };
}

export default async function NewsPostPage({ params }: Props) {
  const post = getNewsPost((await params).slug);
  if (!post) notFound();

  return (
    <PageContainer title={post.title}>
      <p className="text-sm">
        <time dateTime={post.date}>{post.date}</time>
      </p>
      {post.body.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
      <p>
        <Link href="/news" className="underline">
          Back to news
        </Link>
      </p>
    </PageContainer>
  );
}
