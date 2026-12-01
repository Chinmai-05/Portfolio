/* eslint-disable @next/next/no-page-custom-font */
import './globals.css';
import type { Metadata } from 'next';
import { ModeProvider } from '@/components/ModeContext';
import site from '@/content/site.json';

export const metadata: Metadata = {
  metadataBase: new URL('https://chinmai.dev'),
  title: `${site.name} | Portfolio`,
  description: site.taglines.developer,
  keywords: [
    'Chinmai Goutham K V',
    'Software Developer',
    'Video Editor',
    'Shny Fx',
    'Full Stack Engineer',
    'PyTorch',
    'Graph ML',
    'Motion Graphics',
    'Premiere Pro',
  ],
  authors: [{ name: site.name, url: site.social.github }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://chinmai.dev',
    title: `${site.name} | Software Developer & Video Editor`,
    description: site.taglines.developer,
    siteName: site.name,
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: `${site.name} Portfolio`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${site.name} | Developer & Video Editor`,
    description: site.taglines.developer,
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
        {/* Person Schema JSON-LD */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Person',
              name: site.name,
              alternateName: site.brand,
              jobTitle: ['Software Developer', 'Video Editor'],
              url: 'https://chinmai.dev',
              sameAs: [
                site.social.linkedin,
                site.social.github,
                site.social.leetcode,
                site.social.youtube,
                site.social.instagram,
                site.social.fiverr,
              ],
              alumniOf: {
                '@type': 'EducationalOrganization',
                name: 'Don Bosco Institute of Technology (VTU)',
              },
            }),
          }}
        />
      </head>
      <body className="min-h-screen bg-[#0a0d14] text-slate-100 font-sans transition-colors duration-500 overflow-x-hidden">
        <ModeProvider>{children}</ModeProvider>
      </body>
    </html>
  );
}
