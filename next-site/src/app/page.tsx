import Link from 'next/link';
import scholar from '../../public/scholar-metadata.json';
import {
  SCHOLAR_URL, EMAIL, links, channels, experience, currentFocus,
  earlierResearch, service, publications,
} from './content';

const nav = [
  { href: '#experience', label: 'Experience' },
  { href: '#research', label: 'Research' },
  { href: '#publications', label: 'Publications' },
  { href: '#contact', label: 'Contact' },
];

function ExternalLink({ href, children, className = '' }: {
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

function Section({ id, title, children }: {
  id: string; title: string; children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-20 border-t border-line py-12 md:grid md:grid-cols-[150px_1fr] md:gap-10">
      <h2 className="mb-6 text-[12.5px] font-medium uppercase tracking-[0.08em] text-faint md:mb-0 md:pt-1">
        {title}
      </h2>
      <div>{children}</div>
    </section>
  );
}

// Bold the site owner's name in an author list.
function Authors({ list }: { list: string }) {
  const names = list.split(', ');
  return (
    <>
      {names.map((name, i) => (
        <span key={name}>
          {name === 'J. Zhang' ? <strong className="font-medium text-fg">{name}</strong> : name}
          {i < names.length - 1 ? ', ' : ''}
        </span>
      ))}
    </>
  );
}

export default function Home() {
  const stats = [
    { value: scholar.citations.toLocaleString('en-US'), label: 'citations' },
    { value: scholar.hIndex, label: 'h-index' },
    { value: scholar.i10Index, label: 'i10-index' },
  ];

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-line bg-[color-mix(in_srgb,var(--bg)_85%,transparent)] backdrop-blur-md">
        <nav className="mx-auto flex h-14 max-w-page items-center justify-between px-6">
          <a href="#" className="font-serif text-[18px] font-medium text-fg">Junwei Zhang</a>
          <div className="flex gap-1 text-[14px]">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="hidden rounded-md px-3 py-1.5 text-muted transition-colors hover:text-fg sm:block"
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      </header>

      <main className="mx-auto max-w-page px-6">
        {/* Intro */}
        <section id="about" className="flex flex-col-reverse gap-10 pb-14 pt-12 md:flex-row md:items-start md:justify-between md:pt-20">
          <div className="max-w-[600px]">
            <h1 className="font-serif text-[44px] font-medium leading-[1.05] tracking-[-0.015em] text-fg md:text-[54px]">
              Junwei Zhang
            </h1>
            <p className="mt-4 text-balance font-serif text-[23px] leading-snug text-fg">
              Engineer at Meta, building multimodal generative AI for smart glasses.
            </p>
            <div className="mt-6 space-y-4 text-[16.5px] leading-[1.7] text-muted">
              <p>
                Before Meta, I worked on large-scale distributed systems and AI infrastructure
                at DoorDash, Microsoft Azure, and Uber. I hold a Ph.D. from Stony Brook University,
                where my research focused on computational geometry and optimal mass transport.
              </p>
              <p>
                I also serve as an Associate Editor of <em>IEEE Transactions on Circuits and
                Systems for Video Technology</em> and am an IEEE Senior Member.
              </p>
            </div>

            <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-[15px]">
              {links.map((l) => (
                <ExternalLink key={l.label} href={l.href} className="link">
                  {l.label}
                </ExternalLink>
              ))}
            </div>
          </div>

          {/* eslint-disable-next-line @next/next/no-img-element -- static export, no image optimizer */}
          <img
            src="/junwei.jpg"
            alt="Portrait of Junwei Zhang"
            width={200}
            height={200}
            className="h-36 w-36 rounded-2xl object-cover shadow-[0_1px_3px_rgba(0,0,0,0.08),0_8px_24px_rgba(0,0,0,0.06)] md:mt-2 md:h-[200px] md:w-[200px]"
          />
        </section>

        <Section id="experience" title="Experience">
          <ul className="space-y-6">
            {experience.map((e) => (
              <li key={e.org} className="flex items-baseline justify-between gap-6">
                <div>
                  <div className="font-medium text-fg">{e.org}</div>
                  <div className="mt-0.5 text-[15px] text-muted">{e.detail}</div>
                </div>
                {e.period && (
                  <div className="shrink-0 text-[14px] tabular-nums text-faint">{e.period}</div>
                )}
              </li>
            ))}
          </ul>
        </Section>

        <Section id="research" title="Research">
          <div className="rounded-xl border border-line bg-card p-6">
            <div className="text-[12px] font-medium uppercase tracking-[0.08em] text-accent">
              Current focus
            </div>
            <h3 className="mt-2 font-serif text-[22px] font-medium text-fg">
              {currentFocus.title}
            </h3>
            <p className="mt-2 text-[15.5px] leading-[1.65] text-muted">{currentFocus.body}</p>
          </div>

          <div className="mt-8 text-[13px] font-medium text-faint">Earlier work</div>
          <ul className="mt-3 grid gap-5 sm:grid-cols-3">
            {earlierResearch.map((r) => (
              <li key={r.title}>
                <div className="font-medium text-fg">{r.title}</div>
                <p className="mt-1 text-[14.5px] leading-[1.6] text-muted">{r.body}</p>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="service" title="Service">
          <ul className="space-y-4">
            {service.map((s) => (
              <li key={s.org}>
                <span className="font-medium text-fg">{s.role}</span>
                <span className="text-muted"> · {s.org}</span>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="publications" title="Selected Publications">
          <div className="mb-9 flex flex-wrap items-baseline gap-x-8 gap-y-3">
            {stats.map((s) => (
              <div key={s.label}>
                <span className="font-serif text-[32px] font-medium tabular-nums text-fg">{s.value}</span>
                <span className="ml-2 text-[14px] text-muted">{s.label}</span>
              </div>
            ))}
            <span className="text-[12.5px] text-faint">Synced daily from Google Scholar</span>
          </div>
          <ul className="space-y-7">
            {publications.map((p) => (
              <li key={p.title}>
                <ExternalLink href={p.pdf} className="font-medium leading-snug text-fg hover:text-accent">
                  {p.title}
                </ExternalLink>
                <div className="mt-1 text-[14.5px] text-muted">
                  <Authors list={p.authors} />
                </div>
                <div className="mt-0.5 text-[14.5px] text-faint">
                  <em>{p.venue}</em>, {p.year}
                </div>
              </li>
            ))}
          </ul>
          <ExternalLink href={SCHOLAR_URL} className="link mt-8 inline-block text-[15px]">
            Full list on Google Scholar ↗
          </ExternalLink>
        </Section>

        <Section id="contact" title="Contact">
          <p className="max-w-[520px] text-[16.5px] leading-[1.7] text-muted">
            Email is the best way to reach me. I&rsquo;m always glad to hear about research
            collaborations, editorial work, and anything at the intersection of AI and wearables.
          </p>
          <a
            href={`mailto:${EMAIL}`}
            className="mt-6 inline-flex items-center rounded-lg bg-fg px-4 py-2.5 text-[15px] font-medium text-bg transition-opacity hover:opacity-85"
          >
            {EMAIL}
          </a>
        </Section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-page flex-col gap-3 px-6 py-8 text-[13.5px] text-faint sm:flex-row sm:justify-between">
          <span>© {new Date().getFullYear()} Junwei Zhang</span>
          <div className="flex gap-5">
            {channels.map((c) => (
              <ExternalLink key={c.label} href={c.href} className="hover:text-fg">{c.label}</ExternalLink>
            ))}
            <Link href="/blog/" className="hover:text-fg">Writing</Link>
          </div>
        </div>
      </footer>
    </>
  );
}
