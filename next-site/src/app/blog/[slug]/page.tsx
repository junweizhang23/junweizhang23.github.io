import { getPostData, getAllPostSlugs } from '@/lib/blog';
import Link from 'next/link';
import type { Metadata } from 'next';
import { SiteFooter, SiteHeader, formatDate } from '../../site';

const SITE = 'https://junweizhang23.github.io';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllPostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostData(slug);
  return {
    title: `${post.title} · Junwei Zhang`,
    description: post.excerpt,
    alternates: { canonical: `/blog/${slug}/` },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: 'article',
      publishedTime: post.date,
      authors: ['Junwei Zhang'],
    },
  };
}

export default async function BlogPost({ params }: PageProps) {
  const { slug } = await params;
  const post = await getPostData(slug);

  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-[680px] px-6 pb-20 pt-14 md:pt-20">
        <article>
          <header className="mb-10">
            <time className="text-[13.5px] text-faint">{formatDate(post.date)}</time>
            <h1 className="mt-2 text-balance font-serif text-[36px] font-medium leading-[1.15] text-fg md:text-[42px]">
              {post.title}
            </h1>
          </header>
          <div
            className="prose-apple"
            dangerouslySetInnerHTML={{ __html: post.contentHtml || '' }}
          />
        </article>

        <div className="mt-14 border-t border-line pt-6 text-[15px]">
          <Link href="/blog/" className="link">← All writing</Link>
        </div>
      </main>
      <SiteFooter />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BlogPosting',
            headline: post.title,
            datePublished: post.date,
            author: { '@type': 'Person', name: 'Junwei Zhang', url: SITE },
            description: post.excerpt,
            url: `${SITE}/blog/${slug}/`,
          }),
        }}
      />
    </>
  );
}
