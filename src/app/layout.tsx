import type { Metadata } from 'next';
import './globals.css';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { WhatsAppButton } from '@/components/WhatsAppButton';

export const metadata: Metadata = {
  title: {
    default: 'ZenX Security | Cybersecurity & Security Testing',
    template: '%s | ZenX Security',
  },
  description:
    'ZenX Security provides professional cybersecurity services, authorized penetration testing, web application security, technical support, security research, and cybersecurity education.',
  keywords: [
    'Cybersecurity',
    'Penetration Testing',
    'Web Application Security',
    'Network Security',
    'Security Consulting',
    'IT Support',
    'Zen Academy',
    'OWASP Top 10',
    'Security Research',
  ],
  authors: [{ name: 'ZenX Security Team' }],
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://zenxsecurity.in'),
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon-32x32.png', type: 'image/png', sizes: '32x32' },
      { url: '/favicon-16x16.png', type: 'image/png', sizes: '16x16' },
      { url: '/icon-192.png', type: 'image/png', sizes: '192x192' },
      { url: '/icon-512.png', type: 'image/png', sizes: '512x512' },
    ],
    shortcut: ['/favicon.ico'],
    apple: [{ url: '/apple-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://zenxsecurity.in',
    siteName: 'ZenX Security',
    title: 'ZenX Security | Cybersecurity & Security Testing',
    description:
      'Find the Weakness. Fix It Before It Matters. Scoped penetration testing, web security, technical research, and cybersecurity education.',
    images: [
      {
        url: '/icon-512.png',
        width: 512,
        height: 512,
        alt: 'ZenX Security - Secure. Test. Strengthen.',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ZenX Security | Cybersecurity & Security Testing',
    description: 'Find the Weakness. Fix It Before It Matters.',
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
    <html lang="en" className="dark scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#080A0C] text-[#F4F7F4] flex flex-col font-sans antialiased selection:bg-[#B7FF3C] selection:text-[#080A0C]">
        <Navbar />
        <main className="flex-1 w-full">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
