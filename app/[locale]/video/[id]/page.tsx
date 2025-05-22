import { Metadata } from 'next';
import { getVideoById } from '@/lib/data';
import VideoPlayer from '@/components/video-player';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { siteConfig } from '@/config/site';
import NotFound from '../../not-found';

type VideoPageProps = {
  params: {
    id: string;
    locale: string;
  };
};

export async function generateMetadata({ params: { locale, id } }: VideoPageProps): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'Metadata-svg-category' });
  const video = getVideoById(id);

  const title = video?.title || '';
  const description = video?.title || '';
  const ogTitle = title;  
  const ogDescription = title;
  const twitterTitle = title;
  const twitterDescription = title;

  return {
    metadataBase: new URL(siteConfig.url),
    title,
    description,
    icons: {
      icon: siteConfig.favicon,
    },
    alternates: {
      canonical: locale === 'en' ? `/video/${id}` : `/${locale}/video/${id}`,
      languages: {
        'en': `/video/${id}`,
        'zh': `/zh/video/${id}`,
        'zh-TW': `/zh-TW/video/${id}`,
        'ja': `/ja/video/${id}`,
        'ru': `/ru/video/${id}`,
        'pt': `/pt/video/${id}`,
        'es': `/es/video/${id}`,
        'ko': `/ko/video/${id}`,
        'ar': `/ar/video/${id}`,
        'hi': `/hi/video/${id}`,
        'fr': `/fr/video/${id}`,
        'de': `/de/video/${id}`,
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
export default function VideoPage({ params }: VideoPageProps) {
  setRequestLocale(params.locale);

  const video = getVideoById(params.id);
  
  if (!video) {
    return <NotFound />;
  }
  
  return (
    <div className="min-h-screen pt-16">
      <VideoPlayer videoId={params.id} />
    </div>
  );
}