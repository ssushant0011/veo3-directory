import { siteConfig } from "@/config/site";
import { Metadata } from "next"
import { getTranslations, setRequestLocale } from "next-intl/server";

export async function generateMetadata({ params: { locale } }: { params: { locale: 'en' | 'zh' } }): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'copyright' });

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
      canonical: locale === 'en' ? '/copyright' : `/${locale}/copyright`,
      languages: {
        'en': '/copyright',
        'zh': '/zh/copyright',
        'zh-TW': '/zh-TW/copyright',
        'ja': '/ja/copyright',
        'ru': '/ru/copyright',
        'pt': '/pt/copyright',  
        'es': '/es/copyright',
        'ko': '/ko/copyright',
        'ar': '/ar/copyright',
        'hi': '/hi/copyright',
        'fr': '/fr/copyright',
        'de': '/de/copyright',
      },
    },
    openGraph: {
      title: ogTitle,
      description: ogDescription,
      url: `${siteConfig.url}/copyright`,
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

export default async function CopyrightPage({ params: { locale } }: { params: { locale: 'en' | 'zh' } }) {
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'copyright' });
  
  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <h1 className="text-3xl font-bold mb-6">{t('title')}</h1>
      
      <div className="prose prose-lg">
        <p className="mb-4">{t('lastUpdated', { date: new Date().toLocaleDateString() })}</p>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">{t('sections.protection.title')}</h2>
          <p>{t('sections.protection.content')}</p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">{t('sections.use.title')}</h2>
          <p>{t('sections.use.content')}</p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">{t('sections.userContent.title')}</h2>
          <p>{t('sections.userContent.content')}</p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">{t('sections.infringement.title')}</h2>
          <p>{t('sections.infringement.content')}</p>
          <ul className="list-disc pl-6 mt-2">
            {t.raw('sections.infringement.items').map((item: string, index: number) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">{t('sections.fairUse.title')}</h2>
          <p>{t('sections.fairUse.content')}</p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">{t('sections.changes.title')}</h2>
          <p>{t('sections.changes.content')}</p>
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
