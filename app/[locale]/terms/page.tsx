import { siteConfig } from "@/config/site";
import { Metadata } from "next"
import { getTranslations, setRequestLocale } from "next-intl/server";

export async function generateMetadata({ params: { locale } }: { params: { locale: 'en' | 'zh' } }): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'terms' });

  const title = t('metadata.title');
  const description = t('metadata.description');
  const ogTitle = t('metadata.ogTitle') || title;
  const ogDescription = t('metadata.ogDescription') || description;
  const twitterTitle = t('metadata.twitterTitle') || title;
  const twitterDescription = t('metadata.twitterDescription') || description;

  return {
    metadataBase: new URL(siteConfig.url),
    title,
    description,
    icons: {  
      icon: siteConfig.favicon,
    },
    alternates: {
      canonical: locale === 'en' ? '/terms' : `/${locale}/terms`,
      languages: {
        'en': '/terms',
        'zh': '/zh/terms',
        'zh-TW': '/zh-TW/terms',
        'ja': '/ja/terms',
        'ru': '/ru/terms',
        'pt': '/pt/terms',  
        'es': '/es/terms',
        'ko': '/ko/terms',
        'ar': '/ar/terms',
        'hi': '/hi/terms',
        'fr': '/fr/terms',
        'de': '/de/terms',
      },
    },
    openGraph: {
      title: ogTitle,
      description: ogDescription,
      url: `${siteConfig.url}/terms`,
      siteName: siteConfig.name,
      locale: locale === 'en' ? 'en_US' : 'zh_CN',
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

export default async function TermsPage({ params: { locale } }: { params: { locale: 'en' | 'zh' } }) {
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'terms' });
  
  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <h1 className="text-3xl font-bold mb-6">{t('title')}</h1>
      
      <div className="prose prose-lg">
        <p className="mb-4">{t('lastUpdated', { date: new Date().toLocaleDateString() })}</p>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">{t('sections.acceptance.title')}</h2>
          <p>{t('sections.acceptance.content')}</p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">{t('sections.license.title')}</h2>
          <p>{t('sections.license.content')}</p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">{t('sections.disclaimer.title')}</h2>
          <p>{t('sections.disclaimer.content')}</p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">{t('sections.limitations.title')}</h2>
          <p>{t('sections.limitations.content')}</p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">{t('sections.revisions.title')}</h2>
          <p>{t('sections.revisions.content')}</p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">{t('sections.links.title')}</h2>
          <p>{t('sections.links.content')}</p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">{t('sections.modifications.title')}</h2>
          <p>{t('sections.modifications.content')}</p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">{t('sections.contact.title')}</h2>
          <p>{t('sections.contact.content')}</p>
        </section>
      </div>
    </div>
  )
} 
export const runtime = 'edge';
