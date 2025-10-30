import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { cn } from '@/lib/utils';
import { Toaster } from '@/components/ui/toaster';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  weight: ['400', '600', '700', '800'],
});

export const metadata: Metadata = {
  title: "FERMOR Trust Authority | India's Digital Trust Infrastructure",
  description: "Building India's verification layer for digital businesses. Get verified, earn trust scores, join 1,000+ founding members building the trust infrastructure.",
  keywords: 'digital trust, business verification, trust score, cybersecurity, India, founding member',
  openGraph: {
    title: 'FERMOR Trust Authority',
    description: "Building India's Digital Trust Infrastructure",
    type: 'website',
    locale: 'en_IN',
    url: 'https://fermor.example.com', // Replace with actual URL
    images: [
      {
        url: 'https://fermor.example.com/og-image.png', // Replace with actual OG image URL
        width: 1200,
        height: 630,
        alt: 'FERMOR Trust Authority',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'FERMOR Trust Authority',
    description: "Building India's Digital Trust Infrastructure",
    // images: ['https://fermor.example.com/twitter-image.png'], // Replace with actual Twitter image URL
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={cn('font-sans antialiased bg-background', inter.variable)}>
        {children}
        <Toaster />
      </body>
    </html>
  );
}
