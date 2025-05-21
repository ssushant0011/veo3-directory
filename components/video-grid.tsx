"use client";

import { motion, staggerContainer } from '@/lib/motion';
import VideoCard from './video-card';
import type { Video } from '@/types/video';

type VideoGridProps = {
  videos: Video[];
  title?: string;
};

export default function VideoGrid({ videos, title }: VideoGridProps) {
  return (
    <div className="py-8">
      {title && (
        <h2 className="font-noto-serif text-2xl font-bold mb-6">{title}</h2>
      )}
      
      <motion.div 
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
      >
        {videos.map((video, index) => (
          <motion.div
            key={video.id}
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { 
                opacity: 1, 
                y: 0,
                transition: { duration: 0.5, delay: index * 0.1 }
              }
            }}
          >
            <VideoCard 
              video={video} 
              priority={index < 8}
            />
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}