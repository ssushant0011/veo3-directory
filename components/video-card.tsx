"use client";

import { useState } from 'react';
import { Link } from '@/i18n/navigation';
import Image from 'next/image';
import { motion } from '@/lib/motion';
import { formatViewCount, formatDuration } from '@/lib/utils';
import { Video, Play } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import type { Video as VideoType } from '@/types/video';

type VideoCardProps = {
  video: VideoType;
  priority?: boolean;
  size?: 'default' | 'large';
};

export default function VideoCard({ 
  video, 
  priority = false,
  size = 'default' 
}: VideoCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  
  return (
    <motion.div
      initial="rest"
      whileHover="hover"
      animate={isHovered ? "hover" : "rest"}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className={cn(
        "group rounded-xl overflow-hidden bg-card transition-all duration-300",
        size === 'large' ? 'h-full' : ''
      )}
    >
      <Link href={`/video/${video.id}`}>
        <div className="relative aspect-video overflow-hidden rounded-t-xl">
          <Image
            src={video.thumbnailUrl}
            alt={video.title}
            fill
            priority={priority}
            className="object-cover transition-all duration-500 group-hover:scale-105"
          />
          
          <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-all duration-300" />
          
          <div className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
            {formatDuration(video.duration)}
          </div>
          
          <motion.div
            variants={{
              rest: { opacity: 0, scale: 0.8 },
              hover: { opacity: 1, scale: 1 }
            }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0 flex items-center justify-center"
          >
            <div className="rounded-full bg-primary/90 p-4 text-white">
              <Play className="h-6 w-6 fill-current" />
            </div>
          </motion.div>
        </div>
        
        <div className={cn(
          "p-4",
          size === 'large' ? 'space-y-3' : 'space-y-2'
        )}>
          <div className="flex space-x-3">
            <Avatar className="h-10 w-10 border">
              <AvatarImage src={video.author.avatarUrl} alt={video.author.name} />
              <AvatarFallback>
                <Video className="h-5 w-5 text-muted-foreground" />
              </AvatarFallback>
            </Avatar>
            
            <div className="space-y-1 flex-1">
              <h3 className={cn(
                "font-noto-serif font-medium line-clamp-2 text-balance",
                size === 'large' ? 'text-xl' : 'text-base'
              )}>
                {video.title}
              </h3>
              
              <div className="flex items-center text-sm text-muted-foreground">
                <span>{video.author.name}</span>
                <span className="mx-1">•</span>
                <span>{formatViewCount(video.views)}</span>
              </div>
            </div>
          </div>
          
          {size === 'large' && (
            <p className="text-sm text-muted-foreground line-clamp-2">
              {video.description}
            </p>
          )}
          
          <div className="flex flex-wrap gap-2">
            {video.tags.slice(0, size === 'large' ? 3 : 2).map(tag => (
              <Badge key={tag.id} variant="secondary" className="text-xs">
                {tag.name}
              </Badge>
            ))}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}