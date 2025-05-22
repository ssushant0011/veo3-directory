import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatRelativeTime(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  
  // Round to nearest second to ensure consistency between server and client
  const roundedNow = new Date(Math.floor(now.getTime() / 1000) * 1000);
  const roundedDate = new Date(Math.floor(date.getTime() / 1000) * 1000);
  
  const differenceInSeconds = Math.floor((roundedNow.getTime() - roundedDate.getTime()) / 1000);

  if (differenceInSeconds < 60) {
    return `${differenceInSeconds} 秒前`;
  }

  const differenceInMinutes = Math.floor(differenceInSeconds / 60);
  if (differenceInMinutes < 60) {
    return `${differenceInMinutes} 分钟前`;
  }

  const differenceInHours = Math.floor(differenceInMinutes / 60);
  if (differenceInHours < 24) {
    return `${differenceInHours} 小时前`;
  }

  const differenceInDays = Math.floor(differenceInHours / 24);
  if (differenceInDays < 30) {
    return `${differenceInDays} 天前`;
  }

  const differenceInMonths = Math.floor(differenceInDays / 30);
  if (differenceInMonths < 12) {
    return `${differenceInMonths} 个月前`;
  }

  const differenceInYears = Math.floor(differenceInMonths / 12);
  return `${differenceInYears} 年前`;
}

// Format view counts in a readable way
export function formatViewCount(count: number): string {
  if (count >= 1000000) {
    return `${(count / 1000000).toFixed(1)}M 次观看`;
  } else if (count >= 1000) {
    return `${(count / 1000).toFixed(1)}K 次观看`;
  } else {
    return `${count} 次观看`;
  }
}

// Format duration in mm:ss format
export function formatDuration(seconds: number): string {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  
  return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
}

export async function generateThumbnail(title: string, authorName: string, videoUrl?: string): Promise<string> {
  // 如果提供了视频URL，尝试从视频中获取缩略图
  if (videoUrl) {
    try {
      const video = document.createElement('video');
      video.crossOrigin = 'anonymous';
      video.src = videoUrl;
      
      // 等待视频加载
      await new Promise((resolve, reject) => {
        video.onloadeddata = resolve;
        video.onerror = reject;
        video.load();
      });
      
      // 设置视频到第一帧
      video.currentTime = 1;
      
      // 等待视频跳转到指定时间点
      await new Promise((resolve) => {
        video.onseeked = resolve;
      });
      
      const canvas = document.createElement('canvas');
      canvas.width = 1280;
      canvas.height = 720;
      const ctx = canvas.getContext('2d');
      
      if (ctx) {
        // 绘制视频帧
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        
        // 添加半透明渐变遮罩
        const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
        gradient.addColorStop(0, 'rgba(79, 70, 229, 0.3)');
        gradient.addColorStop(1, 'rgba(124, 58, 237, 0.3)');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        // 添加文字
        ctx.fillStyle = 'white';
        ctx.textAlign = 'center';
        
        // 添加文字阴影
        ctx.shadowColor = 'rgba(0, 0, 0, 0.5)';
        ctx.shadowBlur = 4;
        ctx.shadowOffsetX = 2;
        ctx.shadowOffsetY = 2;
        
        // 标题
        ctx.font = 'bold 48px system-ui';
        const titleLines = wrapText(ctx, title, canvas.width - 100, 48);
        let y = canvas.height / 2 - (titleLines.length * 60) / 2;
        titleLines.forEach(line => {
          ctx.fillText(line, canvas.width / 2, y);
          y += 60;
        });
        
        // 作者名称
        ctx.font = '32px system-ui';
        ctx.fillText(`by ${authorName}`, canvas.width / 2, y + 40);
        
        return canvas.toDataURL('image/jpeg', 0.8);
      }
    } catch (error) {
      console.error('Failed to generate thumbnail from video:', error);
      // 如果从视频生成缩略图失败，回退到生成缩略图
    }
  }
  
  // 回退到生成缩略图
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  // Set canvas size
  canvas.width = 1280;
  canvas.height = 720;

  // Fill background with gradient
  const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
  gradient.addColorStop(0, '#4f46e5');
  gradient.addColorStop(1, '#7c3aed');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Add text
  ctx.fillStyle = 'white';
  ctx.textAlign = 'center';
  
  // Title
  ctx.font = 'bold 48px system-ui';
  const titleLines = wrapText(ctx, title, canvas.width - 100, 48);
  let y = canvas.height / 2 - (titleLines.length * 60) / 2;
  titleLines.forEach(line => {
    ctx.fillText(line, canvas.width / 2, y);
    y += 60;
  });

  // Author name
  ctx.font = '32px system-ui';
  ctx.fillText(`by ${authorName}`, canvas.width / 2, y + 40);

  return canvas.toDataURL('image/jpeg', 0.8);
}

function wrapText(ctx: CanvasRenderingContext2D, text: string, maxWidth: number, fontSize: number): string[] {
  const words = text.split(' ');
  const lines: string[] = [];
  let currentLine = words[0];

  for (let i = 1; i < words.length; i++) {
    const word = words[i];
    const width = ctx.measureText(currentLine + ' ' + word).width;
    if (width < maxWidth) {
      currentLine += ' ' + word;
    } else {
      lines.push(currentLine);
      currentLine = word;
    }
  }
  lines.push(currentLine);
  return lines;
}