"use client";

import { useState, useEffect, useRef } from 'react';
import { useRouter } from '@/i18n/navigation';
import { motion, AnimatePresence } from '@/lib/motion';
import { formatViewCount, generateThumbnail } from '@/lib/utils';
import { ChevronUp, ChevronDown, Calendar, ThumbsUp, User } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { getVideoById, getRelatedVideos } from '@/lib/data';
import type { Video } from '@/types/video';
import { useTranslations } from 'next-intl';

type VideoPlayerProps = {
  videoId: string;
};

export default function VideoPlayer({ videoId }: VideoPlayerProps) {
  const t = useTranslations('videoPlayer');
  const router = useRouter();
  const containerRef = useRef<HTMLDivElement>(null);
  const [video, setVideo] = useState<Video | undefined>(getVideoById(videoId));
  const [relatedVideos, setRelatedVideos] = useState<Video[]>([]);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);
  const [swiping, setSwiping] = useState(false);
  const [swipeDirection, setSwipeDirection] = useState<'up' | 'down' | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [thumbnailUrl, setThumbnailUrl] = useState<string>('');
  const videoRef = useRef<HTMLVideoElement>(null);
  
  // Set up related videos and current video index
  useEffect(() => {
    if (video) {
      const allVideos = [video, ...getRelatedVideos(video.id)];
      setRelatedVideos(allVideos);
      setCurrentIndex(0);
    }
  }, [video, videoId]);
  
  // Cleanup video on unmount
  useEffect(() => {
    return () => {
      if (videoRef.current) {
        videoRef.current.pause();
        videoRef.current.src = '';
        videoRef.current.load();
      }
    };
  }, []);
  
  // Generate thumbnail for current video
  useEffect(() => {
    if (relatedVideos.length > 0 && currentIndex >= 0 && currentIndex < relatedVideos.length) {
      const currentVideo = relatedVideos[currentIndex];
      const generateThumb = async () => {
        const url = await generateThumbnail(currentVideo.title, currentVideo.author.name, currentVideo.videoUrl);
        setThumbnailUrl(url);
      };
      
      generateThumb();
    }
  }, [relatedVideos, currentIndex]);
  
  // Handle URL changes when navigating videos
  useEffect(() => {
    if (relatedVideos.length > 0 && currentIndex >= 0 && currentIndex < relatedVideos.length) {
      const currentVideo = relatedVideos[currentIndex];
      if (currentVideo.id !== videoId) {
        router.replace(`/video/${currentVideo.id}`, { scroll: false });
      }
    }
  }, [currentIndex, relatedVideos, router, videoId]);
  
  // Format date
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };
  
  // Touch event handlers
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientY);
    setTouchEnd(null);
    setSwiping(true);
  };
  
  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientY);
    
    if (touchStart && touchEnd) {
      const diff = touchStart - touchEnd;
      if (diff > 50) {
        setSwipeDirection('up');
      } else if (diff < -50) {
        setSwipeDirection('down');
      } else {
        setSwipeDirection(null);
      }
    }
  };
  
  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    
    const diff = touchStart - touchEnd;
    const minSwipeDistance = 100;
    
    if (diff > minSwipeDistance && currentIndex < relatedVideos.length - 1) {
      // Swipe up - next video
      setCurrentIndex(prevIndex => prevIndex + 1);
    } else if (diff < -minSwipeDistance && currentIndex > 0) {
      // Swipe down - previous video
      setCurrentIndex(prevIndex => prevIndex - 1);
    }
    
    setTouchStart(null);
    setTouchEnd(null);
    setSwiping(false);
    setSwipeDirection(null);
  };
  
  // Navigation buttons
  const handlePrevVideo = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prevIndex => prevIndex - 1);
    }
  };
  
  const handleNextVideo = () => {
    if (currentIndex < relatedVideos.length - 1) {
      setCurrentIndex(prevIndex => prevIndex + 1);
    }
  };
  
  if (!video || relatedVideos.length === 0) {
    return <div className="container py-20">{t('loading')}</div>;
  }
  
  const currentVideo = relatedVideos[currentIndex];
  
  return (
    <div 
      ref={containerRef}
      className="swipe-container bg-background"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={currentVideo.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="h-full flex flex-col"
        >
          <div className="relative flex-1 flex items-center justify-center bg-black">
            <video
              ref={videoRef}
              src={currentVideo.videoUrl}
              poster={thumbnailUrl}
              controls
              autoPlay
              playsInline
              className="max-h-full max-w-full"
            />
          </div>
          
          <div className="relative z-10 bg-background border-t">
            <div className="container py-6 space-y-4">
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-2 flex-1">
                  <h1 className="font-noto-serif text-2xl font-bold text-balance">
                    {currentVideo.title}
                  </h1>
                </div>
                
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={handlePrevVideo}
                    disabled={currentIndex === 0}
                    className="rounded-full"
                  >
                    <ChevronUp className="h-4 w-4" />
                    <span className="sr-only">{t('previousVideo')}</span>
                  </Button>
                  
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={handleNextVideo}
                    disabled={currentIndex === relatedVideos.length - 1}
                    className="rounded-full"
                  >
                    <ChevronDown className="h-4 w-4" />
                    <span className="sr-only">{t('nextVideo')}</span>
                  </Button>
                </div>
              </div>
              
              <div className="flex items-center space-x-4">
                <Avatar className="h-10 w-10 border">
                  <AvatarImage src={currentVideo.author.avatarUrl} alt={currentVideo.author.name} />
                  <AvatarFallback><User className="h-5 w-5" /></AvatarFallback>
                </Avatar>
                
                <div>
                  <p className="font-medium">{currentVideo.author.name}</p>
                  <p className="text-sm text-muted-foreground">{t('creator')}</p>
                </div>
              </div>
              
              <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                <div className="flex items-center space-x-1">
                  <Calendar className="h-4 w-4" />
                  <span>{formatDate(currentVideo.createdAt)}</span>
                </div>
                
                <div className="flex items-center space-x-1">
                  <ThumbsUp className="h-4 w-4" />
                  <span>{currentVideo.likes.toLocaleString()} {t('likes')}</span>
                </div>
                
                <div>
                  <span>{formatViewCount(currentVideo.views)} {t('views')}</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
      
      {/* Swipe indicators */}
      {swiping && swipeDirection === 'up' && (
        <div className="fixed top-1/2 right-4 transform -translate-y-1/2 bg-background/80 backdrop-blur-sm p-2 rounded-full shadow-lg">
          <ChevronDown className="h-6 w-6 text-muted-foreground" />
        </div>
      )}
      
      {swiping && swipeDirection === 'down' && (
        <div className="fixed top-1/2 right-4 transform -translate-y-1/2 bg-background/80 backdrop-blur-sm p-2 rounded-full shadow-lg">
          <ChevronUp className="h-6 w-6 text-muted-foreground" />
        </div>
      )}
      
      {/* Navigation hint */}
      <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 bg-background/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg text-sm text-muted-foreground">
        <span>{t('swipeToSwitch')}</span>
      </div>
    </div>
  );
}