import { getSortedPostsData } from '@/lib/blog';
import Link from 'next/link';
import { SiteFooter, SiteHeader, formatDate } from '../site';

export const metadata = {
  title: 'Writing · Junwei Zhang',
  description: 'Notes on smart glasses, AI systems, and moving between research and industry.',
  alternates: { canonical: '/blog/' },
};

export default function BlogPage() {
  const posts = getSortedPostsData();

  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-[680px] px-6 pb-20 pt-14 md:pt-20">
        <h1 className="font-serif text-[40px] font-medium leading-tight text-fg md:text-[46px]">Writing</h1>
        <p className="mt-3 text-[16.5px] leading-[1.7] text-muted">
          Notes on smart glasses, AI systems, and moving between research and industry.
        </p>

        <ul className="mt-12 divide-y divide-line border-t border-line">
          {posts.map((post) => (
            <li key={post.slug}>
              <Link href={`/blog/${post.slug}/`} className="group block py-7">
                <time className="text-[13px] text-faint">{formatDate(post.date)}</time>
                <h2 className="mt-1 font-serif text-[23px] font-medium leading-snug text-fg group-hover:text-accent">
                  {post.title}
                </h2>
                {post.excerpt && (
                  <p className="mt-2 text-[15.5px] leading-[1.65] text-muted">{post.excerpt}</p>
                )}
              </Link>
            </li>
          ))}
        </ul>
      </main>
      <SiteFooter />
    </>
  );
}
