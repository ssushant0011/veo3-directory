"use client";

import { Link } from '@/i18n/navigation';
import Image from 'next/image';
import { motion } from '@/lib/motion';
import { formatViewCount, formatDuration, generateThumbnail } from '@/lib/utils';
import { Play, Calendar, ThumbsUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import type { Video } from '@/types/video';
import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';

type FeaturedVideoProps = {
  video: Video;
};

export default function FeaturedVideo({ video }: FeaturedVideoProps) {
  const t = useTranslations('featuredVideo');
  const [thumbnailUrl, setThumbnailUrl] = useState<string>('');
  
  useEffect(() => {
    const generateThumb = async () => {
      const url = await generateThumbnail(video.title, video.author.name, video.videoUrl);
      setThumbnailUrl(url);
    };
    
    generateThumb();
  }, [video.title, video.author.name, video.videoUrl]);

  const createdDate = new Date(video.createdAt).toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
  
  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-primary/10 to-accent/10 backdrop-blur">
      <div className="container mx-auto px-4 max-w-7xl relative z-10 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col space-y-6"
          >
            <div className="space-y-2">
              
              <h1 className="font-noto-serif text-3xl lg:text-4xl font-bold tracking-tight text-balance">
                {video.title}
              </h1>
            </div>
            
            <div className="flex items-center space-x-4">
              <Avatar className="h-12 w-12 border">
                <AvatarImage src={video.author.avatarUrl} alt={video.author.name} />
                <AvatarFallback>{video.author.name.charAt(0)}</AvatarFallback>
              </Avatar>
              
              <div>
                <p className="font-medium">{video.author.name}</p>
                <p className="text-sm text-muted-foreground">{t('creator')}</p>
              </div>
            </div>
            
            <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
              <div className="flex items-center space-x-1">
                <Calendar className="h-4 w-4" />
                <span>{createdDate}</span>
              </div>
              
              <div className="flex items-center space-x-1">
                <ThumbsUp className="h-4 w-4" />
                <span>{video.likes.toLocaleString()} {t('likes')}</span>
              </div>
              
              <div>
                <span>{formatViewCount(video.views)} {t('views')}</span>
              </div>
            </div>
            
            <div>
              <Link href={`/video/${video.id}`}>
                <Button size="lg" className="rounded-full gap-2">
                  <Play className="h-5 w-5 fill-current" /> 
                  {t('watchNow')}
                </Button>
              </Link>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="relative aspect-video rounded-xl overflow-hidden group"
          >
            {thumbnailUrl && (
              <Image
                src={thumbnailUrl}
                alt={video.title}
                fill
                priority
                className="object-cover transition-all duration-500 group-hover:scale-105"
              />
            )}
            
            <Link href={`/video/${video.id}`}>
              <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="rounded-full bg-primary/90 p-4 text-white transform scale-75 group-hover:scale-100 transition-all duration-300">
                  <Play className="h-8 w-8 fill-current" />
                </div>
              </div>
            </Link>
            
            <div className="absolute bottom-3 right-3 bg-black/70 text-white text-xs px-2 py-1 rounded">
              {formatDuration(video.duration)}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}