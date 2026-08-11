import { Video, Channel, Playlist, NotificationItem } from '../types';

export const CHANNELS: Record<string, Channel> = {
  mkbhd: {
    id: 'mkbhd',
    name: 'Marques Brownlee',
    handle: '@mkbhd',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
    banner: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=1200',
    subscribers: '18.4M',
    subscriberCount: 18400000,
    isVerified: true,
    description: 'Quality tech videos | YouTuber | Geek | Podcaster',
    joinedDate: 'Mar 21, 2008'
  },
  fireship: {
    id: 'fireship',
    name: 'Fireship',
    handle: '@fireship',
    avatar: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?auto=format&fit=crop&q=80&w=200',
    banner: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=1200',
    subscribers: '3.1M',
    subscriberCount: 3100000,
    isVerified: true,
    description: 'High-intensity code tutorials to help you build apps faster.',
    joinedDate: 'Oct 28, 2017'
  },
  veritasium: {
    id: 'veritasium',
    name: 'Veritasium',
    handle: '@veritasium',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
    banner: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1200',
    subscribers: '15.8M',
    subscriberCount: 15800000,
    isVerified: true,
    description: 'An element of truth - videos about science, education, and anything interesting.',
    joinedDate: 'Jul 21, 2010'
  },
  xtubestudio: {
    id: 'xtubestudio',
    name: 'XTube Official',
    handle: '@xtube_official',
    avatar: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=200',
    banner: 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?auto=format&fit=crop&q=80&w=1200',
    subscribers: '850K',
    subscriberCount: 850000,
    isVerified: true,
    description: 'Welcome to the official XTube channel for tech news, tutorials, and music streams.',
    joinedDate: 'Jan 1, 2024'
  },
  lofiGirl: {
    id: 'lofiGirl',
    name: 'Lofi Girl',
    handle: '@LofiGirl',
    avatar: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&q=80&w=200',
    banner: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&q=80&w=1200',
    subscribers: '14.2M',
    subscriberCount: 14200000,
    isVerified: true,
    description: 'Peaceful lofi hip hop beats to relax/study to.',
    joinedDate: 'Mar 18, 2015'
  }
};

export const INITIAL_VIDEOS: Video[] = [
  {
    id: 'v1',
    title: 'Building Next-Gen Web Apps with React 19 & Tailwind CSS v4',
    description: 'In this full masterclass, explore the groundbreaking features in React 19 including Server Actions, useActionState, useOptimistic, and the lightning-fast Tailwind v4 compiler. Learn step-by-step how to build production-ready applications with seamless state management and zero unnecessary re-renders.',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    thumbnailUrl: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=1000',
    duration: '09:56',
    durationSeconds: 596,
    views: '1.2M',
    viewsCount: 1240000,
    uploadedAt: '2 days ago',
    category: 'Coding',
    channel: CHANNELS.fireship,
    likes: 98400,
    likesFormatted: '98K',
    tags: ['React', 'JavaScript', 'Tailwind', 'Web Development', 'Frontend'],
    chapters: [
      { time: '00:00', seconds: 0, title: 'Introduction to React 19' },
      { time: '02:15', seconds: 135, title: 'Server Actions Deep Dive' },
      { time: '05:40', seconds: 340, title: 'Tailwind CSS v4 Integration' },
      { time: '08:10', seconds: 490, title: 'Production Performance Tips' }
    ],
    comments: [
      {
        id: 'c1',
        author: 'DevGuru99',
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=100',
        text: 'React 19 Server Actions completely changed how I build full-stack apps! Great video as always.',
        likes: 342,
        timestamp: '1 day ago',
        pinned: true,
        replies: [
          {
            id: 'c1-1',
            author: 'Fireship',
            avatar: CHANNELS.fireship.avatar,
            text: 'Glad it helped! Tailwind v4 speed is also insane.',
            likes: 128,
            timestamp: '1 day ago'
          }
        ]
      },
      {
        id: 'c2',
        author: 'CodeWithSarah',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100',
        text: 'The explanation at 05:40 was crystal clear. Subscribed!',
        likes: 89,
        timestamp: '18 hours ago'
      }
    ],
    transcript: 'Welcome back to the channel. Today we are looking at React 19 and Tailwind CSS version 4. First, Server Actions allow you to mutate data seamlessly without boilerplates...'
  },
  {
    id: 'v2',
    title: 'Future Tech 2026: The AI Hardware Revolution Explained',
    description: 'We tested the newest AI neural chips, quantum computing handhelds, and next-gen display tech. Is traditional hardware dead? Here is our full hands-on review.',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
    thumbnailUrl: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=1000',
    duration: '10:53',
    durationSeconds: 653,
    views: '2.8M',
    viewsCount: 2800000,
    uploadedAt: '4 days ago',
    category: 'Tech',
    channel: CHANNELS.mkbhd,
    likes: 185000,
    likesFormatted: '185K',
    tags: ['Tech', 'AI Hardware', 'Gadgets', 'Future Tech', 'MKBHD'],
    chapters: [
      { time: '00:00', seconds: 0, title: 'Unboxing Neural Hardware' },
      { time: '03:10', seconds: 190, title: 'Benchmarks vs Standard Chips' },
      { time: '07:25', seconds: 445, title: 'Battery & Thermal Limits' },
      { time: '09:40', seconds: 580, title: 'The Verdict' }
    ],
    comments: [
      {
        id: 'c3',
        author: 'TechGeek_Alex',
        avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&q=80&w=100',
        text: 'The camera work in these MKBHD videos is on another level.',
        likes: 512,
        timestamp: '3 days ago'
      }
    ]
  },
  {
    id: 'v3',
    title: 'The Bizarre Physics of Quantum Entanglement',
    description: 'How can two particles separated by light-years communicate instantaneously? Einstein called it spooky action at a distance. Here is what modern physics tells us.',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    thumbnailUrl: 'https://images.unsplash.com/photo-1507499739999-097706ad8914?auto=format&fit=crop&q=80&w=1000',
    duration: '15:18',
    durationSeconds: 918,
    views: '4.5M',
    viewsCount: 4500000,
    uploadedAt: '1 week ago',
    category: 'Science',
    channel: CHANNELS.veritasium,
    likes: 310000,
    likesFormatted: '310K',
    tags: ['Physics', 'Science', 'Quantum', 'Veritasium', 'Space'],
    chapters: [
      { time: '00:00', seconds: 0, title: 'Einstein vs Bohr' },
      { time: '04:30', seconds: 270, title: 'The Bell Inequality Experiment' },
      { time: '10:15', seconds: 615, title: 'Quantum Teleportation Explained' }
    ],
    comments: []
  },
  {
    id: 'v4',
    title: '4K Lofi Study Beats - Chill Ambient Beats to Relax & Focus',
    description: 'Continuous relaxing lofi hip hop beats for studying, working, coding, or sleeping. Enjoy high quality audio with calming animations.',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
    thumbnailUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&q=80&w=1000',
    duration: '12:14',
    durationSeconds: 734,
    views: '8.9M',
    viewsCount: 8900000,
    uploadedAt: '3 weeks ago',
    category: 'Music',
    channel: CHANNELS.lofiGirl,
    likes: 450000,
    likesFormatted: '450K',
    tags: ['Lofi', 'Music', 'Study Beats', 'Chill', 'Relaxing'],
    comments: []
  },
  {
    id: 'v5',
    title: 'XTube App Showcase: Modern Video Streaming Engine',
    description: 'Welcome to XTube! Discover lightning-fast video playback, vertical Shorts reel, custom playlists, AI video summaries, live comments, and subscriber notifications.',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4',
    thumbnailUrl: 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?auto=format&fit=crop&q=80&w=1000',
    duration: '08:42',
    durationSeconds: 522,
    views: '420K',
    viewsCount: 420000,
    uploadedAt: '5 hours ago',
    category: 'AI',
    channel: CHANNELS.xtubestudio,
    likes: 38000,
    likesFormatted: '38K',
    tags: ['XTube', 'App', 'Streaming', 'AI', 'Fullstack'],
    comments: []
  },
  {
    id: 'v6',
    title: 'Top 10 Unreal Engine 5.5 Games Coming in 2026',
    description: 'Photorealistic graphics, Nanite geometry, Lumen lighting and neural physics are revolutionizing gaming. Here are the top 10 most anticipated titles.',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4',
    thumbnailUrl: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=1000',
    duration: '14:20',
    durationSeconds: 860,
    views: '950K',
    viewsCount: 950000,
    uploadedAt: '5 days ago',
    category: 'Gaming',
    channel: CHANNELS.fireship,
    likes: 72000,
    likesFormatted: '72K',
    tags: ['Gaming', 'Unreal Engine', 'UE5', 'Graphics', '4K'],
    comments: []
  }
];

export const INITIAL_SHORTS: Video[] = [
  {
    id: 's1',
    title: 'CSS Anchor Positioning in 30 Seconds! ⚡️ #shorts #css',
    description: 'Forget complex Javascript tooltip position math! CSS anchor positioning is natively supported now.',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
    thumbnailUrl: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&q=80&w=600',
    duration: '00:30',
    durationSeconds: 30,
    views: '1.8M',
    viewsCount: 1800000,
    uploadedAt: '1 day ago',
    category: 'Coding',
    channel: CHANNELS.fireship,
    likes: 142000,
    likesFormatted: '142K',
    isShort: true,
    comments: [
      {
        id: 'sc1',
        author: 'WebDevSam',
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=100',
        text: 'This CSS feature saved me 200 lines of JavaScript!',
        likes: 1420,
        timestamp: '1 day ago'
      }
    ]
  },
  {
    id: 's2',
    title: 'Crazy Tech Trick You Didn’t Know Existed! 📱 #shorts',
    description: 'Did you know your phone has a hidden diagnostic radar mode?',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
    thumbnailUrl: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&q=80&w=600',
    duration: '00:45',
    durationSeconds: 45,
    views: '3.4M',
    viewsCount: 3400000,
    uploadedAt: '3 days ago',
    category: 'Tech',
    channel: CHANNELS.mkbhd,
    likes: 290000,
    likesFormatted: '290K',
    isShort: true,
    comments: []
  },
  {
    id: 's3',
    title: 'Why Do Mirrors Flip Left to Right but NOT Up to Down? 🤔',
    description: 'The illusion of mirrors explained in under 60 seconds!',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyplays.mp4',
    thumbnailUrl: 'https://images.unsplash.com/photo-1507499739999-097706ad8914?auto=format&fit=crop&q=80&w=600',
    duration: '00:58',
    durationSeconds: 58,
    views: '5.2M',
    viewsCount: 5200000,
    uploadedAt: '4 days ago',
    category: 'Science',
    channel: CHANNELS.veritasium,
    likes: 480000,
    likesFormatted: '480K',
    isShort: true,
    comments: []
  }
];

export const INITIAL_PLAYLISTS: Playlist[] = [
  {
    id: 'pl-coding',
    title: 'Web Dev & AI Masterclasses',
    description: 'Best tutorials for modern full-stack web development with React, Node, and AI SDKs.',
    thumbnailUrl: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=600',
    videoIds: ['v1', 'v5'],
    createdAt: '2026-02-01'
  },
  {
    id: 'pl-science',
    title: 'Quantum Physics & Universe Wonders',
    description: 'Fascinating science documentaries and physics deep dives.',
    thumbnailUrl: 'https://images.unsplash.com/photo-1507499739999-097706ad8914?auto=format&fit=crop&q=80&w=600',
    videoIds: ['v3'],
    createdAt: '2026-02-10'
  }
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'n1',
    channelName: 'Fireship',
    avatar: CHANNELS.fireship.avatar,
    title: 'Building Next-Gen Web Apps with React 19 & Tailwind CSS v4',
    time: '2 hours ago',
    thumbnail: INITIAL_VIDEOS[0].thumbnailUrl,
    videoId: 'v1',
    read: false
  },
  {
    id: 'n2',
    channelName: 'Marques Brownlee',
    avatar: CHANNELS.mkbhd.avatar,
    title: 'Future Tech 2026: The AI Hardware Revolution Explained',
    time: '1 day ago',
    thumbnail: INITIAL_VIDEOS[1].thumbnailUrl,
    videoId: 'v2',
    read: false
  }
];
