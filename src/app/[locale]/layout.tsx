import type { Metadata } from "next";
import { Geist, Geist_Mono, JetBrains_Mono } from "next/font/google";
import { NextIntlClientProvider, hasLocale } from 'next-intl';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/routing';
import { ThemeProvider } from 'next-themes'
import "../globals.css";
import { cn } from "@/lib/utils";
import { brand } from "@/lib/siteConfig";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

const jetbrainsMono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono' });

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(brand.seo.url),
  title: {
    template: `%s — ${brand.seo.title}`,
    default: brand.seo.title,
  },
  description: brand.seo.description,
  keywords: brand.seo.keywords,
  authors: [{ name: brand.name }],
  openGraph: {
    type: 'website',
    locale: 'cs_CZ',
    url: brand.seo.url,
    siteName: brand.seo.title,
    title: brand.seo.title,
    description: brand.seo.description,
    images: [
      {
        url: brand.seo.image,
        width: 800,
        height: 850,
        alt: brand.seo.title,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: brand.seo.title,
    description: brand.seo.description,
    images: [brand.seo.image],
    creator: '@ValkyriaHLL',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    other: {
      ['seznam-wmt']: 'mJMmOoDxwspnAlTjLFW7rC6czyD2qXMg',
    },
  },
};

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export default async function RootLayout({ children, params }: Props) {
  // Ensure that the incoming `locale` is valid
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  return (
    <html
      suppressHydrationWarning
      lang={locale}
      className={cn("h-full", "antialiased", geistSans.variable, geistMono.variable, "font-mono", jetbrainsMono.variable)}
    >
      <body className="min-h-full flex flex-col">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <NextIntlClientProvider>
            <div className="px-0 relative flex flex-col bg-background">
              <div className="flex min-h-screen flex-col grow">
                <Navbar />
                {children}
              </div>
              <Footer />
            </div>
          </NextIntlClientProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
