import type { Metadata, Viewport } from 'next';
import { Newsreader } from 'next/font/google';
import Script from 'next/script';
import './globals.css';

const serif = Newsreader({ subsets: ['latin'], variable: '--font-serif', display: 'swap' });

const SITE = 'https://junweizhang23.github.io';
const TITLE = 'Junwei Zhang · Multimodal AI for Smart Glasses at Meta';
const DESCRIPTION =
  'Junwei Zhang builds multimodal generative AI for smart glasses at Meta. ' +
  'Ph.D., Stony Brook University. Associate Editor, IEEE T-CSVT. IEEE Senior Member.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: TITLE,
  description: DESCRIPTION,
  authors: [{ name: 'Junwei Zhang' }],
  alternates: { canonical: '/' },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: SITE,
    siteName: 'Junwei Zhang',
    type: 'profile',
    locale: 'en_US',
    images: [{ url: '/junwei.jpg', width: 640, height: 640, alt: 'Junwei Zhang' }],
  },
  twitter: { card: 'summary', title: TITLE, description: DESCRIPTION, images: ['/junwei.jpg'] },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#faf9f6' },
    { media: '(prefers-color-scheme: dark)', color: '#131311' },
  ],
};

const person = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Junwei Zhang',
  url: SITE,
  image: `${SITE}/junwei.jpg`,
  jobTitle: 'Engineer, Multimodal Generative AI for Smart Glasses',
  worksFor: { '@type': 'Organization', name: 'Meta' },
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'Stony Brook University' },
  memberOf: { '@type': 'Organization', name: 'IEEE' },
  knowsAbout: [
    'Multimodal AI', 'Smart glasses', 'Computer vision',
    'Computational geometry', 'Optimal transport', 'Distributed systems',
  ],
  sameAs: [
    'https://scholar.google.com/citations?user=FkAGB3MAAAAJ',
    'https://www.linkedin.com/in/junweizhangcs/',
    'https://github.com/junweizhang23',
    'https://www.youtube.com/@junweizhang',
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={serif.variable}>
      <head>
        <link rel="alternate" type="application/rss+xml" title="Junwei Zhang" href="/feed.xml" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}
        />
      </head>
      <body className="antialiased">
        {children}
        <Script
          defer
          data-domain="junweizhang23.github.io"
          src="https://plausible.io/js/script.js"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
