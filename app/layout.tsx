import type { Metadata } from 'next';
import './globals.css';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { TawkToChat } from '@/components/TawkToChat';
import { siteConfig } from '@/lib/site';

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.companyName} | Finance & Loan Brokerage`,
    template: `%s | ${siteConfig.companyName}`
  },
  description: siteConfig.tagline,
  keywords: [
    'Finance Brokerage',
    'Business Loans',
    'Asset Finance',
    'Property Finance',
    'Refinancing',
    'Invoice Finance',
    'Commercial Finance Broker',
    'Loan Sourcing',
    'Funding Solutions',
    'Summit Commercial Partners'
  ],
  openGraph: {
    title: `${siteConfig.companyName} | Finance & Loan Brokerage`,
    description: siteConfig.tagline,
    url: siteConfig.url,
    siteName: siteConfig.companyName,
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: '/assets/og-default.svg',
        width: 1200,
        height: 630,
        alt: 'Summit Commercial Partners business finance brokerage'
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: `${siteConfig.companyName} | Finance & Loan Brokerage`,
    description: siteConfig.tagline,
    images: ['/assets/og-default.svg']
  },
  icons: {
    icon: '/assets/dark-logo-only.png',
    shortcut: '/assets/dark-logo-only.png',
    apple: '/assets/dark-logo-only.png'
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-[var(--font-manrope)]">
        <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-white focus:px-3 focus:py-2">
          Skip to content
        </a>
        <Navbar />
        <main id="main-content">{children}</main>
        <Footer />
        <TawkToChat />
      </body>
    </html>
  );
}
