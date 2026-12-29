import type { Metadata } from 'next';
import './globals.css';

const title = 'Claude Mastery 2027: A New Year Resolution Series';
const description =
  'With Mahesh Yadav, AI Product Leader (Google, Meta, Microsoft, AWS). Jan 4: 10x with multi-agents. Jan 6: your Claude certification path. Jan 8: how 100 students got certified.';

export const metadata: Metadata = {
  metadataBase: new URL('https://claude-mastery-2027.vercel.app'),
  title,
  description,
  authors: [{ name: 'Mahesh Yadav', url: 'https://www.linkedin.com/in/initmahesh/' }],
  openGraph: { title, description, url: '/', siteName: 'Agentic AI Institute', type: 'website' },
  twitter: { card: 'summary_large_image', title, description },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600&family=Geist+Mono&family=Golos+Text:wght@400;500;600&family=Newsreader:opsz,wght@6..72,400&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}
