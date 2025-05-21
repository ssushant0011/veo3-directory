export interface VideoTag {
  id: string;
  name: string;
}

export interface VideoAuthor {
  id: string;
  name: string;
  avatarUrl: string;
}

export interface Video {
  id: string;
  title: string;
  description: string;
  thumbnailUrl: string;
  videoUrl: string;
  duration: number; // in seconds
  views: number;
  likes: number;
  createdAt: string;
  author: VideoAuthor;
  tags: VideoTag[];
}

export interface VideoStats {
  totalVideos: number;
  newTodayVideos: number;
  lastUpdated: string;
}