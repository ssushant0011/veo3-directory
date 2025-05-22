import { Video, VideoStats } from '@/types/video';

// Mock video data
export const videos: Video[] = [
  {
    id: '1',
    title: '梦幻般的山脉日出场景',
    videoUrl: 'https://video.twimg.com/amplify_video/1925113495659728896/vid/avc1/1920x1080/M-k2g0-rTnUCoVfh.mp4',
    duration: 62,
    views: 14540000,
    likes: 10000,
    createdAt: '2025-05-21T17:00:00Z',
    author: {
      id: 'a1',
      name: 'Dave Clark',
      avatarUrl: 'https://pbs.twimg.com/profile_images/1861572229462663171/uOKNu7TX_normal.jpg'
    }
  },
  {
    id: '2',
    title: '未来城市交通系统概念',
    videoUrl: 'https://player.vimeo.com/external/308162286.hd.mp4?s=fea539ddbc6a63a75e673ad9464555fe64202b7f&profile_id=175&oauth2_token_id=57447761',
    duration: 93,
    views: 890450,
    likes: 21900,
    createdAt: '2023-11-20T14:35:00Z',
    author: {
      id: 'a2',
      name: '未来科技影像',
      avatarUrl: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
    },
  },
  {
    id: '3',
    title: '深海奇幻世界探索',
    videoUrl: 'https://player.vimeo.com/external/370467553.hd.mp4?s=ce49c8c6d8e28a89298ffb4c53a2e842df9a24b7&profile_id=175&oauth2_token_id=57447761',
    duration: 75,
    views: 678300,
    likes: 18700,
    createdAt: '2023-11-25T09:48:00Z',
    author: {
      id: 'a3',
      name: '深海影像',
      avatarUrl: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
    },
  },
  {
    id: '4',
    title: '四季变换的森林风光',
    videoUrl: 'https://player.vimeo.com/external/368780222.hd.mp4?s=145e7d79a403d9a7c8f6deeb2813e433c9fdf4f6&profile_id=175&oauth2_token_id=57447761',
    duration: 128,
    views: 542700,
    likes: 15600,
    createdAt: '2023-11-28T16:22:00Z',
    author: {
      id: 'a4',
      name: '自然时光',
      avatarUrl: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
    },
  },
  {
    id: '5',
    title: '抽象艺术动态可视化',
    videoUrl: 'https://player.vimeo.com/external/299968768.hd.mp4?s=b0f53db9322d8f49d2ef75eec152cddd2898ddc6&profile_id=175&oauth2_token_id=57447761',
    duration: 65,
    views: 487900,
    likes: 12800,
    createdAt: '2023-12-01T11:05:00Z',
    author: {
      id: 'a5',
      name: '数字艺术工作室',
      avatarUrl: 'https://images.pexels.com/photos/697509/pexels-photo-697509.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
    },
  },
  {
    id: '6',
    title: '太空探索模拟场景',
    videoUrl: 'https://player.vimeo.com/external/317812033.hd.mp4?s=75ad5b6595bf1c1e5368bd44b989adeed9a5750f&profile_id=175&oauth2_token_id=57447761',
    duration: 102,
    views: 421500,
    likes: 11200,
    createdAt: '2023-12-05T18:40:00Z',
    author: {
      id: 'a6',
      name: '太空影像',
      avatarUrl: 'https://images.pexels.com/photos/1499327/pexels-photo-1499327.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
    },
  },
  {
    id: '7',
    title: '古代文明建筑重现',
    videoUrl: 'https://player.vimeo.com/external/330209282.hd.mp4?s=64440662656df0b1e73a4b3204c37d5505acae7f&profile_id=175&oauth2_token_id=57447761',
    duration: 115,
    views: 389600,
    likes: 9800,
    createdAt: '2023-12-10T08:15:00Z',
    author: {
      id: 'a7',
      name: '历史重现',
      avatarUrl: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
    },
  },
  {
    id: '8',
    title: '微观世界: 细胞的奇妙旅程',
    videoUrl: 'https://player.vimeo.com/external/398520588.hd.mp4?s=f5fee9ed3e6e9ff1b9a92cf5daa3ed964bcb9bec&profile_id=175&oauth2_token_id=57447761',
    duration: 86,
    views: 356700,
    likes: 8500,
    createdAt: '2023-12-15T13:28:00Z',
    author: {
      id: 'a8',
      name: '科学视觉工作室',
      avatarUrl: 'https://images.pexels.com/photos/834863/pexels-photo-834863.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
    }
  },
];

// Mock statistics
export const videoStats: VideoStats = {
  totalVideos: 1258,
  newTodayVideos: 42,
  lastUpdated: new Date().toISOString() // This will be "just now"
};

// Get a single video by ID
export function getVideoById(id: string): Video | undefined {
  return videos.find(video => video.id === id);
}

// Get related videos (exclude current video and limit results)
export function getRelatedVideos(currentVideoId: string, limit: number = 4): Video[] {
  return videos
    .filter(video => video.id !== currentVideoId)
    .slice(0, limit);
}