// Header, footer, and small helpers shared by the home page and the blog.
import Link from 'next/link';
import { channels } from './content';

const nav = [
  { href: '/#experience', label: 'Experience' },
  { href: '/#research', label: 'Research' },
  { href: '/#publications', label: 'Publications' },
  { href: '/blog/', label: 'Writing' },
  { href: '/#contact', label: 'Contact' },
];

export function ExternalLink({ href, children, className = '' }: {
  href: string; children: React.ReactNode; className?: string;
}) {
  const external = href.startsWith('http');
  return (
    <a
      href={href}
      className={className}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {children}
    </a>
  );
}

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-[color-mix(in_srgb,var(--bg)_85%,transparent)] backdrop-blur-md">
      <nav className="mx-auto flex h-14 max-w-page items-center justify-between px-6">
        <Link href="/" className="font-serif text-[18px] font-medium text-fg">Junwei Zhang</Link>
        <div className="flex gap-1 text-[14px]">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="hidden rounded-md px-3 py-1.5 text-muted transition-colors hover:text-fg sm:block"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-page flex-col gap-3 px-6 py-8 text-[13.5px] text-faint sm:flex-row sm:justify-between">
        <span>© {new Date().getFullYear()} Junwei Zhang</span>
        <div className="flex gap-5">
          {channels.map((c) => (
            <ExternalLink key={c.label} href={c.href} className="hover:text-fg">{c.label}</ExternalLink>
          ))}
          <a href="/feed.xml" className="hover:text-fg">RSS</a>
        </div>
      </div>
    </footer>
  );
}

// Post dates are calendar days ("2026-02-26"); format in UTC so the day never
// shifts with the build machine's time zone.
export function formatDate(date: string) {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC',
  });
}
