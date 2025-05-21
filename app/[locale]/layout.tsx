import '../globals.css';
import type { Metadata } from 'next';
import { Inter, Noto_Serif_SC } from 'next/font/google';
import { ThemeProvider } from '@/components/theme-provider';
import Header from '@/components/header';
import Footer from '@/components/footer';
import { routing } from '@/i18n/routing';
import { siteConfig } from '@/config/site';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { hasLocale, NextIntlClientProvider } from 'next-intl';
import { redirect } from '@/i18n/navigation';
import GoogleAnalytics from '@/components/GoogleAnalytics';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const notoSerifSC = Noto_Serif_SC({ 
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-noto-serif'
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({locale}));
}

export async function generateMetadata({ params: { locale } }: { params: { locale: 'en' | 'zh' } }): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'Metadata' });


  const title = t('veo3.title');
  const description = t('veo3.description');
  const ogTitle = t('veo3.ogTitle') || title;
  const ogDescription = t('veo3.ogDescription') || description;
  const twitterTitle = t('veo3.twitterTitle') || title;
  const twitterDescription = t('veo3.twitterDescription') || description;

  return {
    metadataBase: new URL(siteConfig.url),
    title,
    description,
    icons: {
      icon: siteConfig.favicon,
    },
    alternates: {
      canonical: locale === 'en' ? '/' : `/${locale}`,
      languages: {
        'en': '/',
        'zh': '/zh',
        'zh-TW': '/zh-TW',
        'ja': '/ja',
        'ru': '/ru',
        'pt': '/pt',
        'es': '/es',
        'ko': '/ko',
        'ar': '/ar',
        'hi': '/hi',
        'fr': '/fr',
        'de': '/de',
      },
    },
    openGraph: {
      title: ogTitle,
      description: ogDescription,
      url: siteConfig.url,
      siteName: siteConfig.name,
      locale: 'en_US',
      type: 'website',
      images: [
        {
          url: siteConfig.ogImage.veo3,
          width: 1200,
          height: 630,
          alt: ogTitle,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: twitterTitle,
      description: twitterDescription,
      images: [
        {
          url: siteConfig.ogImage.veo3,
          width: 1200,
          height: 630,
          alt: ogTitle,
        },
      ],
    },
  };
}


export default async function RootLayout({
  children,
  params: { locale },
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  // 验证语言参数
  if (!hasLocale(routing.locales, locale)) redirect({ href: '/not-found', locale: locale });
  setRequestLocale(locale);

  let messages;
  try {
    messages = (await import(`../../messages/${locale}.json`)).default;
  } catch (error) {
    console.error('Failed to load messages:', error);
    messages = {};
  }
  return (
    <html lang={locale} suppressHydrationWarning>
      <body className={`${inter.variable} ${notoSerifSC.variable} font-sans`}>
      <NextIntlClientProvider locale={locale} messages={messages} timeZone="Asia/Shanghai">
      <GoogleAnalytics />
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <div className="flex min-h-screen flex-col">
            <Header />
            <main className="flex-1">
              <div className="container mx-auto px-4 max-w-7xl">
                {children}
              </div>
            </main>
            <Footer />
          </div>
        </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}