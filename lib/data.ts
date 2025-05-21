import { Video, VideoStats } from '@/types/video';

// Mock video data
export const videos: Video[] = [
  {
    id: '1',
    title: '梦幻般的山脉日出场景',
    description: '由 Veo3 AI 生成的令人惊叹的日出场景，展示了阳光洒在山峰上的壮丽景色。这段视频展示了 AI 生成视频的真实感和艺术性。',
    thumbnailUrl: 'https://images.pexels.com/photos/933054/pexels-photo-933054.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    videoUrl: 'https://player.vimeo.com/external/455711369.hd.mp4?s=bf5a9e196829d653c19a11304e29d67b1c4127b4&profile_id=175&oauth2_token_id=57447761',
    duration: 118,
    views: 1243560,
    likes: 35200,
    createdAt: '2023-11-15T08:12:00Z',
    author: {
      id: 'a1',
      name: 'AI 影像实验室',
      avatarUrl: 'https://images.pexels.com/photos/7148384/pexels-photo-7148384.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
    },
    tags: [
      { id: 't1', name: '自然' },
      { id: 't2', name: '日出' },
      { id: 't3', name: '山脉' }
    ]
  },
  {
    id: '2',
    title: '未来城市交通系统概念',
    description: 'Veo3 生成的未来主义城市景观，展示了悬浮汽车和先进的交通系统。这段视频展示了 AI 如何想象未来城市的运作方式。',
    thumbnailUrl: 'https://images.pexels.com/photos/1707820/pexels-photo-1707820.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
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
    tags: [
      { id: 't4', name: '未来' },
      { id: 't5', name: '科技' },
      { id: 't6', name: '城市' }
    ]
  },
  {
    id: '3',
    title: '深海奇幻世界探索',
    description: 'AI 生成的深海世界，展示了各种奇异的海洋生物和光影效果。这段视频展示了 Veo3 在创建不易拍摄的场景中的能力。',
    thumbnailUrl: 'https://images.pexels.com/photos/3157890/pexels-photo-3157890.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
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
    tags: [
      { id: 't7', name: '海洋' },
      { id: 't8', name: '生物' },
      { id: 't9', name: '探索' }
    ]
  },
  {
    id: '4',
    title: '四季变换的森林风光',
    description: 'Veo3 创建的森林景观，从春季到冬季的无缝转换。这段视频展示了 AI 在创建时间流逝效果方面的能力。',
    thumbnailUrl: 'https://images.pexels.com/photos/1261728/pexels-photo-1261728.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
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
    tags: [
      { id: 't10', name: '森林' },
      { id: 't11', name: '四季' },
      { id: 't12', name: '自然' }
    ]
  },
  {
    id: '5',
    title: '抽象艺术动态可视化',
    description: '由 AI 创建的流动抽象艺术形式，展示了 Veo3 模型在艺术创作方面的能力。这段视频展示了技术与艺术的融合。',
    thumbnailUrl: 'https://images.pexels.com/photos/2156881/pexels-photo-2156881.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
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
    tags: [
      { id: 't13', name: '艺术' },
      { id: 't14', name: '抽象' },
      { id: 't15', name: '创意' }
    ]
  },
  {
    id: '6',
    title: '太空探索模拟场景',
    description: 'Veo3 生成的太空探索场景，展示宇航员在未知行星上的探索。这段视频展示了 AI 在创建科幻场景方面的能力。',
    thumbnailUrl: 'https://images.pexels.com/photos/1169754/pexels-photo-1169754.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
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
    tags: [
      { id: 't16', name: '太空' },
      { id: 't17', name: '探索' },
      { id: 't18', name: '科幻' }
    ]
  },
  {
    id: '7',
    title: '古代文明建筑重现',
    description: 'AI 重现的古代文明建筑和生活场景。这段视频展示了 Veo3 在历史重建方面的应用潜力。',
    thumbnailUrl: 'https://images.pexels.com/photos/1619317/pexels-photo-1619317.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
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
    tags: [
      { id: 't19', name: '历史' },
      { id: 't20', name: '文明' },
      { id: 't21', name: '建筑' }
    ]
  },
  {
    id: '8',
    title: '微观世界: 细胞的奇妙旅程',
    description: 'Veo3 模拟的细胞内部世界，展示细胞内各种结构和过程的精细动态。这段视频展示了 AI 在科学可视化方面的应用。',
    thumbnailUrl: 'https://images.pexels.com/photos/3735709/pexels-photo-3735709.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    videoUrl: 'https://player.vimeo.com/external/398520588.hd.mp4?s=f5fee9ed3e6e9ff1b9a92cf5daa3ed964bcb9bec&profile_id=175&oauth2_token_id=57447761',
    duration: 86,
    views: 356700,
    likes: 8500,
    createdAt: '2023-12-15T13:28:00Z',
    author: {
      id: 'a8',
      name: '科学视觉工作室',
      avatarUrl: 'https://images.pexels.com/photos/834863/pexels-photo-834863.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
    },
    tags: [
      { id: 't22', name: '科学' },
      { id: 't23', name: '微观' },
      { id: 't24', name: '生物学' }
    ]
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