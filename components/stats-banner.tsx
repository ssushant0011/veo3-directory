"use client";

import { useState, useEffect } from 'react';
import { motion } from '@/lib/motion';
import { formatRelativeTime } from '@/lib/utils';
import { Disc, FilePlus } from 'lucide-react';
import { useTranslations } from 'next-intl';

type StatsBannerProps = {
  totalVideos: number;
  newTodayVideos: number;
  lastUpdated: string;
};

export default function StatsBanner({ 
  totalVideos, 
  newTodayVideos, 
  lastUpdated 
}: StatsBannerProps) {
  const t = useTranslations('stats');
  const [count, setCount] = useState(0);
  const [newCount, setNewCount] = useState(0);
  
  useEffect(() => {
    const duration = 2000; // 2 seconds animation
    const totalFrames = 60;
    const interval = duration / totalFrames;
    
    let currentFrame = 0;
    
    const timer = setInterval(() => {
      currentFrame++;
      const progress = currentFrame / totalFrames;
      
      // Easing function - easeOutExpo
      const easeProgress = 1 - Math.pow(1 - progress, 3);
      
      setCount(Math.floor(totalVideos * easeProgress));
      setNewCount(Math.floor(newTodayVideos * easeProgress));
      
      if (currentFrame === totalFrames) {
        clearInterval(timer);
        setCount(totalVideos);
        setNewCount(newTodayVideos);
      }
    }, interval);
    
    return () => clearInterval(timer);
  }, [totalVideos, newTodayVideos]);
  
  return (
    <div className="w-full bg-gradient-to-r from-blue-950/10 via-purple-900/10 to-blue-950/10 dark:from-blue-950/40 dark:via-purple-900/40 dark:to-blue-950/40 backdrop-blur-lg rounded-xl overflow-hidden">
      <div className="container py-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-0"
        >
          <div className="flex flex-col items-center md:items-start md:border-r border-border/50 px-4">
            <div className="flex items-center space-x-2 text-primary">
              <Disc className="h-5 w-5" />
              <h3 className="font-noto-serif font-medium">{t('totalVideos')}</h3>
            </div>
            <p className="mt-1 text-3xl font-bold">{count.toLocaleString()}</p>
          </div>
          
          <div className="flex flex-col items-center md:border-r border-border/50 px-4">
            <div className="flex items-center space-x-2 text-emerald-500">
              <FilePlus className="h-5 w-5" />
              <h3 className="font-noto-serif font-medium">{t('newTodayVideos')}</h3>
            </div>
            <p className="mt-1 text-3xl font-bold">{newCount.toLocaleString()}</p>
          </div>
          
          <div className="flex flex-col items-center md:items-end px-4">
            <h3 className="font-noto-serif font-medium text-muted-foreground">{t('lastUpdated')}</h3>
            <p className="mt-1 text-lg font-medium">{formatRelativeTime(lastUpdated)}</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}