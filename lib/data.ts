import { Video, VideoStats } from '@/types/video';

// Mock video data
export const videos: Video[] = [
  {
    id: '1',
    title: 'Counter-Strike combat',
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
    title: 'The giraffe\'s flow! ',
    videoUrl: 'https://video.twimg.com/amplify_video/1924918878695501824/vid/avc1/1280x720/S9k5ivTNA7oHnRI8.mp4?tag=14',
    duration: 8,
    views: 41000,
    likes: 406,
    createdAt: '2025-05-21T04:35:00Z',
    author: {
      id: 'a2',
      name: 'Emanuele Bugliarello',
      avatarUrl: 'https://pbs.twimg.com/profile_images/1158598580900208641/LvXYHTn-_bigger.jpg'
    },
  },
  {
    id: '3',
    title: 'Man reading a comic book',
    videoUrl: 'https://video.twimg.com/amplify_video/1924959781036687363/vid/avc1/1280x720/xD-IBCdvTsq-3eYA.mp4?tag=14',
    duration: 8,
    views: 16000,
    likes: 256,
    createdAt: '2025-05-21T06:46:00Z',
    author: {
      id: 'a3',
      name: 'Hernan Moraldo',
      avatarUrl: 'https://pbs.twimg.com/profile_images/469964600624939008/QtMG_xI1_bigger.jpeg'
    },
  },
  {
    id: '4',
    title: 'Live from the Auto Show',
    videoUrl: 'https://video.twimg.com/amplify_video/1925093725648322560/vid/avc1/1280x720/SOuI4R9eNSrjrREl.mp4',
    duration: 71,
    views: 568000,
    likes: 2734,
    createdAt: '2025-05-21T15:40:00Z',
    author: {
      id: 'a4',
      name: 'László Gaál',
      avatarUrl: 'https://pbs.twimg.com/profile_images/1871905183179096064/WIyQDfzG_bigger.jpg'
    },
  },
  {
    id: '5',
    title: 'A college professor doing a class on Gen Z slang',
    videoUrl: 'https://video.twimg.com/amplify_video/1925044931212582913/vid/avc1/1280x720/nm-xKN8bbTBFUDHE.mp4?tag=14',
    duration: 8,
    views: 211000,
    likes: 1426,
    createdAt: '2025-05-21T12:24:00Z',
    author: {
      id: 'a5',
      name: 'justin',
      avatarUrl: '	https://pbs.twimg.com/profile_images/1723919476884684800/aTamIaZH_bigger.jpg'
    },
  },
  {
    id: '6',
    title: 'A man raps to the camera',
    videoUrl: 'https://video.twimg.com/amplify_video/1924928834954043392/vid/avc1/1280x720/Z8weJLlMECIdByCD.mp4',
    duration: 8,
    views: 200000,
    likes: 1961,
    createdAt: '2025-05-21T16:43:00Z',
    author: {
      id: 'a6',
      name: 'fofr',
      avatarUrl: 'https://pbs.twimg.com/profile_images/1732174612178350080/X1uR3MvQ_bigger.jpg'
    },
  },
  {
    id: '7',
    title: 'Fast-moving camera effect in a cave',
    videoUrl: 'https://video.twimg.com/amplify_video/1925079938392375296/vid/avc1/1280x720/RnDX07ib-8AByHuk.mp4?tag=14',
    duration: 8,
    views: 362000,
    likes: 1455,
    createdAt: '2025-05-21T14:43:00Z',
    author: {
      id: 'a7',
      name: 'Alex Patrascu',
      avatarUrl: 'https://pbs.twimg.com/profile_images/1843194994531729408/M28jiKHy_bigger.jpg'
    },
  },
  {
    id: '8',
    title: 'A tesla coil inspired rap',
    videoUrl: 'https://video.twimg.com/amplify_video/1924955198054612992/vid/avc1/1280x720/1oEtYFkAQZeYaSW3.mp4',
    duration: 8,
    views: 53000,
    likes: 434,
    createdAt: '2025-05-21T06:28:00Z',
    author: {
      id: 'a8',
      name: 'Amar Singh',
      avatarUrl: 'https://pbs.twimg.com/profile_images/1910523511573008384/HahG8fkO_bigger.jpg'
    }
  },
  {
    id: '9',
    title: 'A man doing stand up comedy',
    videoUrl: 'https://video.twimg.com/amplify_video/1924924586908356608/vid/avc1/1280x720/Ubv4nLr8gX5flSYB.mp4',
    duration: 8,
    views: 2122000,
    likes: 6915,
    createdAt: '2025-05-21T04:26:00Z',
    author: {
      id: 'a9',
      name: 'fofr',
      avatarUrl: 'https://pbs.twimg.com/profile_images/1732174612178350080/X1uR3MvQ_bigger.jpg'
    },
  },
  {
    id: '10',
    title: 'Fortnite game play',
    videoUrl: 'https://video.twimg.com/amplify_video/1924994209540395009/vid/avc1/1280x720/DHa6MLb1AK6orQhp.mp4',
    duration: 8,
    views: 916000,
    likes: 6159,
    createdAt: '2025-05-21T09:02:00Z',
    author: {
      id: 'a10',
      name: 'Matt Shumer',
      avatarUrl: 'https://pbs.twimg.com/profile_images/1490950574090571778/BtgOaqUP_bigger.jpg'
    }
  },
  {
    id: '11',
    title: 'A woman singing to the camera',
    videoUrl: 'https://video.twimg.com/amplify_video/1924934364938338304/vid/avc1/1280x720/Q7AJQ-m8Yzen-HWn.mp4',
    duration: 8,
    views: 8328,
    likes: 126,
    createdAt: '2025-05-21T05:07:00Z',
    author: {
      id: 'a11',
      name: 'Allen T.',
      avatarUrl: 'https://pbs.twimg.com/profile_images/1796874187140661248/0SlJeIV9_bigger.jpg'
    }
  },
  {
    id: '12',
    title: 'A boxing match between a dachshund and a miniature giraffe',
    videoUrl: 'https://video.twimg.com/amplify_video/1924987766540058625/vid/avc1/1280x720/CEZedN5D3lxoiKSr.mp4',
    duration: 8,
    views: 39000,
    likes: 530,
    createdAt: '2025-05-21T08:37:00Z',
    author: {
      id: 'a12',
      name: 'Matt Shumer',
      avatarUrl: 'https://pbs.twimg.com/profile_images/1490950574090571778/BtgOaqUP_bigger.jpg'
    }
  },
  {
    id: '13',
    title: 'Singing and music videos',
    videoUrl: 'https://video.twimg.com/amplify_video/1924934236995534848/vid/avc1/1280x720/5W47czTzo5ioUQmy.mp4',
    duration: 24,
    views: 948000,
    likes: 1935,
    createdAt: '2025-05-21T05:05:00Z',
    author: {
      id: 'a13',
      name: 'Jerrod Lew',
      avatarUrl: 'https://pbs.twimg.com/profile_images/1846614433381949441/7KcA-eG-_bigger.jpg'
    }
  },
  {
    id: '14',
    title: 'A dog runs from indoors to outdoors with camera tracking',
    videoUrl: 'https://video.twimg.com/amplify_video/1924931800700452864/vid/avc1/1280x720/3Iqr7nbjrS5Du9bv.mp4?tag=14',
    duration: 8,
    views: 116000,
    likes: 980,
    createdAt: '2025-05-21T04:54:00Z',
    author: {
      id: 'a14',
      name: 'Nick Matarese',
      avatarUrl: 'https://pbs.twimg.com/profile_images/1487942563701018626/mqPvTuYI_bigger.jpg'
    }
  },
  {
    id: '15',
    title: 'ASMR audio and video',
    videoUrl: 'https://video.twimg.com/amplify_video/1925045321308237824/vid/avc1/1280x720/mxHjn1AXJHOc2Unt.mp4',
    duration: 8,
    views: 155000,
    likes: 479,
    createdAt: '2025-05-21T12:28:00Z',
    author: {
      id: 'a15',
      name: 'Justine Moore',
      avatarUrl: 'https://pbs.twimg.com/profile_images/1886921978269081600/3lv4xyfC_bigger.jpg'
    }
  },
  {
    id: '16',
    title: 'Olympic post-medal interviews',
    videoUrl: 'https://video.twimg.com/amplify_video/1924926133986103296/vid/avc1/1280x720/4eE97B88YQSmbSkM.mp4',
    duration: 8,
    views: 89000,
    likes: 550,
    createdAt: '2025-05-21T04:35:00Z',
    author: {
      id: 'a16',
      name: 'Justine Moore',
      avatarUrl: 'https://pbs.twimg.com/profile_images/1886921978269081600/3lv4xyfC_bigger.jpg'
    }
  },
  {
    id: '17',
    title: 'Dancing',
    videoUrl: 'https://video.twimg.com/amplify_video/1924917891658362880/vid/avc1/1280x720/H0fwLH7K3r4y6-4k.mp4?tag=14',
    duration: 8,
    views: 3598,
    likes: 115,
    createdAt: '2025-05-21T03:59:00Z',
    author: {
      id: 'a17',
      name: 'Ruben Villegas',
      avatarUrl: 'https://pbs.twimg.com/profile_images/1081568376072388608/h36CS5BV_bigger.jpg'
    }
  },
  {
    id: '18',
    title: 'iPhone unboxing',
    videoUrl: 'https://video.twimg.com/amplify_video/1925017260621455360/vid/avc1/1280x720/DYtzQRKxKvdbBpDO.mp4',
    duration: 8,
    views: 158000,
    likes: 705,
    createdAt: '2025-05-21T10:35:00Z',
    author: {
      id: 'a18',
      name: 'Matt Shumer',
      avatarUrl: 'https://pbs.twimg.com/profile_images/1490950574090571778/BtgOaqUP_bigger.jpg'
    }
  },
  {
    id: '19',
    title: '100 men vs a gorilla at a rave dance',
    videoUrl: 'https://video.twimg.com/amplify_video/1924916948598501376/vid/avc1/1280x720/aQCYq5LgDoSZSrc5.mp4?tag=14',
    duration: 8,
    views: 124000,
    likes: 916,
    createdAt: '2025-05-21T03:55:00Z',
    author: {
      id: 'a19',
      name: 'Ruben Villegas',
      avatarUrl: 'https://pbs.twimg.com/profile_images/1081568376072388608/h36CS5BV_bigger.jpg'
    }
  },
  {
    id: '20',
    title: 'cooking video',
    videoUrl: 'https://video.twimg.com/amplify_video/1925055746401869824/vid/avc1/1280x720/EwJMtjIE3Bl4iB6t.mp4',
    duration: 8,
    views: 1137,
    likes: 25,
    createdAt: '2025-05-21T20:00:00Z',
    author: {
      id: 'a20',
      name: 'Jerrod Lew',
      avatarUrl: 'https://pbs.twimg.com/profile_images/1846614433381949441/7KcA-eG-_bigger.jpg'
    }
  },
  {
    id: '21',
    title: 'Bigfoot vloggin',
    videoUrl: 'https://video.twimg.com/amplify_video/1925193976132296704/vid/avc1/1280x720/Ua1NMZo6-sycwjZH.mp4',
    duration: 8,
    views: 178000,
    likes: 1778,
    createdAt: '2025-05-21T10:16:00Z',
    author: {
      id: 'a21',
      name: 'MattVidPro AI',
      avatarUrl: 'https://pbs.twimg.com/profile_images/1841993687863070720/cuVW63Dx_bigger.jpg'
    }
  },
  {
    id: '22',
    title: 'A giraffe pulls a wheelie on a dirt bike in the streets of NYC',
    videoUrl: 'https://video.twimg.com/amplify_video/1925198864753287168/vid/avc1/1280x720/hlZi2mHoQlFHNv5G.mp4?tag=14',
    duration: 8,
    views: 37000,
    likes: 179,
    createdAt: '2025-05-21T22:36:00Z',
    author: {
      id: 'a22',
      name: 'Nick Matarese',
      avatarUrl: 'https://pbs.twimg.com/profile_images/1487942563701018626/mqPvTuYI_bigger.jpg'
    }
  },
  {
    id: '23',
    title: 'A horse walks into a bar',
    videoUrl: 'https://video.twimg.com/amplify_video/1925004646805839873/vid/avc1/1280x720/TnMOecxfxCT3Fw2e.mp4',
    duration: 8,
    views: 283000,
    likes: 1297,
    createdAt: '2025-05-21T09:44:00Z',
    author: {
      id: 'a23',
      name: 'Boji',
      avatarUrl: 'https://pbs.twimg.com/profile_images/1307078687012073472/Z9Ce6rIZ_bigger.jpg'
    }
  },
  {
    id: '24',
    title: 'In other languages',
    videoUrl: 'https://video.twimg.com/amplify_video/1924920654949974017/vid/avc1/1280x720/UwTQy5m8mMRaKf4a.mp4',
    duration: 8,
    views: 224000,
    likes: 685,
    createdAt: '2025-05-21T04:24:00Z',
    author: {
      id: 'a24',
      name: 'Aleksander Holynski',
      avatarUrl: 'https://pbs.twimg.com/profile_images/1829359026901049344/yMR3I0xI_bigger.jpg'
    }
  },
  {
    id: '25',
    title: 'Hollywood level VFX',
    videoUrl: 'https://video.twimg.com/amplify_video/1924994628547444736/vid/avc1/1280x720/s4FSxuIXcgl33lT5.mp4',
    duration: 8,
    views: 229000,
    likes: 489,
    createdAt: '2025-05-21T09:06:00Z',
    author: {
      id: 'a25',
      name: 'Mentor',
      avatarUrl: 'https://pbs.twimg.com/profile_images/1920740155641790464/LhL2skzF_bigger.jpg'
    }
  },
];

// Mock statistics
export const videoStats: VideoStats = {
  totalVideos: 25,
  newTodayVideos: 15,
  lastUpdated: '10 minutes ago' // This will be "just now"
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