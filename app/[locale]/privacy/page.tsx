import { siteConfig } from "@/config/site";
import { Metadata } from "next"
import { getTranslations, setRequestLocale } from "next-intl/server";

export async function generateMetadata({ params: { locale } }: { params: { locale: 'en' | 'zh' } }): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'privacy' });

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
      canonical: locale === 'en' ? '/privacy' : `/${locale}/privacy`,
      languages: {
        'en': '/privacy',
        'zh': '/zh/privacy',
        'zh-TW': '/zh-TW/privacy',
        'ja': '/ja/privacy',
        'ru': '/ru/privacy',
        'pt': '/pt/privacy',  
        'es': '/es/privacy',
        'ko': '/ko/privacy',
        'ar': '/ar/privacy',
        'hi': '/hi/privacy',
        'fr': '/fr/privacy',
        'de': '/de/privacy',
      },
    },
    openGraph: {
      title: ogTitle,
      description: ogDescription,
      url: `${siteConfig.url}/privacy`,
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

export default async function PrivacyPage({ params: { locale } }: { params: { locale: 'en' | 'zh' } }) {
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'privacy' });
  
  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <h1 className="text-3xl font-bold mb-6">{t('title')}</h1>
      
      <div className="prose prose-lg">
        <p className="mb-4">{t('lastUpdated', { date: new Date().toLocaleDateString() })}</p>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">{t('sections.information.title')}</h2>
          <p>{t('sections.information.content')}</p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">{t('sections.usage.title')}</h2>
          <p>{t('sections.usage.content')}</p>
          <ul className="list-disc pl-6 mt-2">
            {t.raw('sections.usage.items').map((item: string, index: number) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">{t('sections.sharing.title')}</h2>
          <p>{t('sections.sharing.content')}</p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">{t('sections.security.title')}</h2>
          <p>{t('sections.security.content')}</p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">{t('sections.cookies.title')}</h2>
          <p>{t('sections.cookies.content')}</p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">{t('sections.rights.title')}</h2>
          <p>{t('sections.rights.content')}</p>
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
