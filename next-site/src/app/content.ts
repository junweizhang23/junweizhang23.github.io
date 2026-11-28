// All copy on the home page lives here. Edit this file to update the site.

export const SCHOLAR_URL = 'https://scholar.google.com/citations?user=FkAGB3MAAAAJ&hl=en';
export const EMAIL = 'junweizhang23@gmail.com';

export const links = [
  { label: 'Email', href: `mailto:${EMAIL}` },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/junweizhangcs/' },
  { label: 'Google Scholar', href: SCHOLAR_URL },
  { label: 'GitHub', href: 'https://github.com/junweizhang23' },
  { label: 'X', href: 'https://x.com/JDI_LINK' },
];

export const channels = [
  { label: 'YouTube', href: 'https://www.youtube.com/@junweizhang' },
  { label: 'Bilibili', href: 'https://www.bilibili.com/video/BV1QfoGYgERZ/' },
];

// `period` is optional; add years (e.g. '2021 – 2023') when you want them shown.
export const experience: { org: string; detail: string; period?: string }[] = [
  {
    org: 'Meta',
    detail: 'Multimodal generative AI for smart glasses',
    period: 'Present',
  },
  {
    org: 'DoorDash · Microsoft Azure · Uber',
    detail: 'Large-scale distributed systems and AI infrastructure',
  },
  {
    org: 'Stony Brook University',
    detail: 'Ph.D. · Computational geometry and optimal mass transport',
  },
];

export const currentFocus = {
  title: 'Multimodal AI for smart glasses',
  body:
    'I build generative AI systems for smart glasses that combine computer vision and ' +
    'language models to understand what the wearer sees and respond in real time.',
};

export const earlierResearch = [
  {
    title: 'Computational geometry',
    body: 'Area- and volume-preserving mesh parameterization based on optimal mass transport.',
  },
  {
    title: 'Distributed systems',
    body: 'Coflow scheduling, routing, and bandwidth allocation in data center networks.',
  },
  {
    title: '3D computer vision',
    body: 'Geometric methods for 3D shape analysis, with applications in neuroimaging.',
  },
];

export const service = [
  {
    role: 'Associate Editor',
    org: 'IEEE Transactions on Circuits and Systems for Video Technology (T-CSVT)',
  },
  { role: 'Senior Member', org: 'IEEE' },
  { role: 'Member', org: 'TGO, an invitation-only community of technology executives' },
];

export const publications = [
  {
    title:
      'Area-preserving mesh parameterization for poly-annulus surfaces based on optimal mass transportation',
    authors: 'K. Su, L. Cui, K. Qian, N. Lei, J. Zhang, M. Zhang, X. D. Gu',
    venue: 'Computer Aided Geometric Design',
    year: 2016,
    pdf: 'https://drive.google.com/file/d/1KbYDlDd96Q8urhNlwDun5_yURABOMZFH/view?usp=sharing',
  },
  {
    title: 'Volume preserving mesh parameterization based on optimal mass transportation',
    authors: 'K. Su, W. Chen, N. Lei, J. Zhang, K. Qian, X. Gu',
    venue: 'Computer-Aided Design',
    year: 2017,
    pdf: 'https://drive.google.com/file/d/1Jmfwtsdgnh8JgM3tEcz6QlUZF30d-T1o/view?usp=sharing',
  },
  {
    title: 'Coflow scheduling in data centers: Routing and bandwidth allocation',
    authors: 'L. Shi, Y. Liu, J. Zhang, T. G. Robertazzi',
    venue: 'IEEE Transactions on Parallel and Distributed Systems',
    year: 2021,
    pdf: 'https://drive.google.com/file/d/1X4zaNWwazyJcqGZWfixwguQL65zqEocO/view?usp=sharing',
  },
];
