import { Video, VideoStats } from '@/types/video';

// Mock video data
export const videos: Video[] = [
  {
    id: '1',
    title: 'Look and sound of walking in snow',
    videoUrl: 'https://video.twimg.com/amplify_video/1924875499907538944/vid/avc1/1280x720/OH5kUk8A-JVE621X.mp4',
    duration: 8,
    views: 60000,
    likes: 510,
    createdAt: '2025-05-21T02:22:00Z',
    author: {
      id: 'a1',
      name: 'Google DeepMind',
      avatarUrl: 'https://pbs.twimg.com/profile_images/1695024885070737408/-M-HSH5P_bigger.jpg'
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
  {
    id: '26',
    title: 'Armored vehicle hits sign',
    videoUrl: 'https://video.twimg.com/amplify_video/1925120614093721600/vid/avc1/1280x720/6Yr6hB3rdpHBrzf6.mp4',
    duration: 8,
    views: 41000,
    likes: 284,
    createdAt: '2025-05-21T17:26:00Z',
    author: {
      id: 'a26',
      name: 'Rife',
      avatarUrl: 'https://pbs.twimg.com/profile_images/1658074254758297600/EgsJvnek_bigger.jpg'
    }
  },
  {
    id: '27',
    title: 'A man and a woman are sitting at the table talking',
    videoUrl: 'https://video.twimg.com/amplify_video/1924934361738313733/vid/avc1/1280x720/Dy-zbbx67Hyv3Fi5.mp4?tag=14',
    duration: 8,
    views: 412000,
    likes: 1122,
    createdAt: '2025-05-21T05:35:00Z',
    author: {
      id: 'a27',
      name: 'MBZ',
      avatarUrl: 'https://pbs.twimg.com/profile_images/954727635720003584/uGX4dMPc_bigger.jpg'
    }
  },
  {
    id: '28',
    title: 'Cutting A Felt Kiwi',
    videoUrl: 'https://video.twimg.com/amplify_video/1925396901425451008/vid/avc1/1280x720/XT3pSjGwkoqHwMfd.mp4',
    duration: 8,
    views: 9948,
    likes: 105,
    createdAt: '2025-05-21T11:43:00Z',
    author: {
      id: 'a28',
      name: 'Mentor',
      avatarUrl: 'https://pbs.twimg.com/profile_images/1920740155641790464/LhL2skzF_bigger.jpg'
    }
  },
  {
    id: '29',
    title: 'Live action Ratatouille',
    videoUrl: 'https://video.twimg.com/amplify_video/1925221314035605504/vid/avc1/1280x720/STWKfcqJcdvko25U.mp4',
    duration: 8,
    views: 148000,
    likes: 799,
    createdAt: '2025-05-21T12:05:00Z',
    author: {
      id: 'a29',
      name: 'Justine Moore',
      avatarUrl: 'https://pbs.twimg.com/profile_images/1886921978269081600/3lv4xyfC_bigger.jpg'
    }
  },
  {
    id: '30',
    title: 'Recipe for a vodka pasta right (minus the vodka)',
    videoUrl: 'https://video.twimg.com/amplify_video/1925039772667359232/vid/avc1/1280x720/giIFtH4nF080SjPN.mp4',
    duration: 8,
    views: 59000,
    likes: 783,
    createdAt: '2025-05-21T12:04:00Z',
    author: {
      id: 'a30',
      name: 'Matt Shumer',
      avatarUrl: 'https://pbs.twimg.com/profile_images/1490950574090571778/BtgOaqUP_bigger.jpg'
    }
  },
  {
    id: '31',
    title: 'Two women walk towards the cliff by the seaside',
    videoUrl: 'https://video.twimg.com/amplify_video/1925212470823542784/vid/avc1/1280x720/g6QOEBM6OVTiq_t2.mp4',
    duration: 8,
    views: 54000,
    likes: 643,
    createdAt: '2025-05-21T23:53:00Z',
    author: {
      id: 'a31',
      name: 'Fake History Hunter',
      avatarUrl: 'https://pbs.twimg.com/profile_images/1576554860547395584/O_tovUze_bigger.jpg'
    }
  },
  {
    id: '32',
    title: 'Counter-Strike combat',
    videoUrl: 'https://video.twimg.com/amplify_video/1925113495659728896/vid/avc1/1920x1080/M-k2g0-rTnUCoVfh.mp4',
    duration: 62,
    views: 14540000,
    likes: 10000,
    createdAt: '2025-05-21T17:00:00Z',
    author: {
      id: 'a32',
      name: 'Dave Clark',
      avatarUrl: 'https://pbs.twimg.com/profile_images/1861572229462663171/uOKNu7TX_normal.jpg'
    }
  },
  {
    id: '33',
    title: 'A man is looking at a map and talking',
    videoUrl: 'https://video.twimg.com/amplify_video/1925216205066928129/vid/avc1/1280x720/rEHhuxUtdQaS96k1.mp4',
    duration: 8,
    views: 2769,
    likes: 50,
    createdAt: '2025-05-21T23:53:00Z',
    author: {
      id: 'a33',
      name: 'Fake History Hunter',
      avatarUrl: 'https://pbs.twimg.com/profile_images/1576554860547395584/O_tovUze_bigger.jpg'
    }
  },
  {
    id: '34',
    title: 'A woman is playing the violin',
    videoUrl: 'https://video.twimg.com/amplify_video/1925217948198719488/vid/avc1/1280x720/6wJvAXoQ2-QPVbMY.mp4',
    duration: 8,
    views: 2534,
    likes: 42,
    createdAt: '2025-05-21T23:53:00Z',
    author: {
      id: 'a34',
      name: 'Fake History Hunter',
      avatarUrl: 'https://pbs.twimg.com/profile_images/1576554860547395584/O_tovUze_bigger.jpg'
    }
  },
  {
    id: '35',
    title: 'Time for some Udon Noodles',
    videoUrl: 'https://video.twimg.com/amplify_video/1925671764815708160/vid/avc1/1270x720/rLsHOSsB74rldH3_.mp4',
    duration: 8,
    views: 397,
    likes: 5,
    createdAt: '2025-05-23T05:55:00Z',
    author: {
      id: 'a35',
      name: 'Slime',
      avatarUrl: 'https://pbs.twimg.com/profile_images/1925347689044045824/T1UTaRKH_bigger.jpg'
    }
  },
  {
    id: '36',
    title: 'Fakemon battles',
    videoUrl: 'https://video.twimg.com/amplify_video/1925178425779597312/vid/avc1/1280x720/SJbhD2H6i-QghTuQ.mp4',
    duration: 8,
    views: 1096,
    likes: 6,
    createdAt: '2025-05-21T21:15:00Z',
    author: {
      id: 'a36',
      name: 'Magus Wazir',
      avatarUrl: 'https://pbs.twimg.com/profile_images/1871019742359597056/chscn_on_bigger.png'
    }
  },
  {
    id: '37',
    title: 'A British knight playing game against a Viking warrior',
    videoUrl: 'https://video.twimg.com/amplify_video/1925001882751152128/vid/avc1/1280x720/1j_PT0U-jDZrKziL.mp4',
    duration: 8,
    views: 15000,
    likes: 58,
    createdAt: '2025-05-21T09:33:00Z',
    author: {
      id: 'a37',
      name: 'WildPaul',
      avatarUrl: 'https://pbs.twimg.com/profile_images/1653800147451621378/b41xBNCF_bigger.jpg'
    }
  },
  {
    id: '38',
    title: 'Asmr creator typing on a noisy keyboard',
    videoUrl: 'https://video.twimg.com/amplify_video/1925045321308237824/vid/avc1/1280x720/mxHjn1AXJHOc2Unt.mp4',
    duration: 8,
    views: 465000,
    likes: 566,
    createdAt: '2025-05-21T12:28:00Z',
    author: {
      id: 'a38',
      name: 'Justine Moore',
      avatarUrl: 'https://pbs.twimg.com/profile_images/1886921978269081600/3lv4xyfC_bigger.jpg'
    }
  },
  {
    id: '39',
    title: 'Pelican riding a bicycle',
    videoUrl: 'https://video.twimg.com/amplify_video/1925332520733655040/vid/avc1/1280x720/Hm-w0CIZy28tef15.mp4',
    duration: 8,
    views: 1548,
    likes: 10,
    createdAt: '2025-05-22T07:31:00Z',
    author: {
      id: 'a39',
      name: 'Alexander Chen',
      avatarUrl: 'https://pbs.twimg.com/profile_images/1155206337/3646787986_a8a07ce5d2_o_600px_bigger.jpg'
    }
  },
  {
    id: '40',
    title: 'A person walks inside of an incredible futuristic city',
    videoUrl: 'https://video.twimg.com/amplify_video/1924982122504462336/vid/avc1/1280x720/rISMYpZQv-5XOuI8.mp4?tag=14',
    duration: 8,
    views: 1494000,
    likes: 371,
    createdAt: '2025-05-21T08:14:00Z',
    author: {
      id: 'a40',
      name: 'Hernan Moraldo',
      avatarUrl: 'https://pbs.twimg.com/profile_images/469964600624939008/QtMG_xI1_bigger.jpeg'
    }
  },
  {
    id: '41',
    title: 'The noise and movement of water',
    videoUrl: 'https://video.twimg.com/amplify_video/1924875500754776064/vid/avc1/1280x720/KGLpexiN9fpgj0ML.mp4',
    duration: 8,
    views: 60000,
    likes: 510,
    createdAt: '2025-05-21T02:22:00Z',
    author: {
      id: 'a41',
      name: 'Google DeepMind',
      avatarUrl: 'https://pbs.twimg.com/profile_images/1695024885070737408/-M-HSH5P_bigger.jpg'
    }
  },
  {
    id: '42',
    title: 'A man talking to a little yellow duck',
    videoUrl: 'https://video.twimg.com/amplify_video/1924875499903373312/vid/avc1/1280x720/nHNJUVp6QCi8JOy7.mp4',
    duration: 8,
    views: 60000,
    likes: 510,
    createdAt: '2025-05-21T02:22:00Z',
    author: {
      id: 'a42',
      name: 'Google DeepMind',
      avatarUrl: 'https://pbs.twimg.com/profile_images/1695024885070737408/-M-HSH5P_bigger.jpg'
    }
  },
];

// Mock statistics
export const videoStats: VideoStats = {
  totalVideos: 42,
  newTodayVideos: 16,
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