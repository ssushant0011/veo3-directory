import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import { getVideoById } from '@/lib/data';
import VideoPlayer from '@/components/video-player';

type VideoPageProps = {
  params: {
    id: string;
  };
};

export async function generateMetadata({ params }: VideoPageProps): Promise<Metadata> {
  const video = getVideoById(params.id);
  
  if (!video) {
    return {
      title: '视频未找到 - Veo3',
      description: '请求的视频不存在或已被删除。'
    };
  }
  
  return {
    title: `${video.title} - Veo3`,
    description: video.description
  };
}

export default function VideoPage({ params }: VideoPageProps) {
  const video = getVideoById(params.id);
  
  if (!video) {
    notFound();
  }
  
  return (
    <div className="min-h-screen pt-16">
      <VideoPlayer videoId={params.id} />
    </div>
  );
}