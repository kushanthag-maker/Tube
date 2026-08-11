export type ViewType = 
  | 'home'
  | 'shorts'
  | 'watch'
  | 'subscriptions'
  | 'library'
  | 'history'
  | 'liked'
  | 'watch-later'
  | 'playlists'
  | 'playlist-detail'
  | 'channel'
  | 'trending'
  | 'search';

export interface Chapter {
  time: string; // e.g. "01:20"
  seconds: number;
  title: string;
}

export interface Comment {
  id: string;
  author: string;
  avatar: string;
  text: string;
  likes: number;
  timestamp: string;
  isLiked?: boolean;
  isDisliked?: boolean;
  pinned?: boolean;
  replies?: Comment[];
}

export interface Channel {
  id: string;
  name: string;
  handle: string;
  avatar: string;
  banner?: string;
  subscribers: string;
  subscriberCount: number;
  isVerified?: boolean;
  isSubscribed?: boolean;
  hasBellNotification?: boolean;
  description: string;
  joinedDate: string;
}

export interface Video {
  id: string;
  title: string;
  description: string;
  videoUrl: string;
  thumbnailUrl: string;
  duration: string; // e.g. "12:34"
  durationSeconds: number;
  views: string;
  viewsCount: number;
  uploadedAt: string;
  category: string;
  channel: Channel;
  likes: number;
  likesFormatted: string;
  isLiked?: boolean;
  isDisliked?: boolean;
  isShort?: boolean;
  tags?: string[];
  chapters?: Chapter[];
  comments: Comment[];
  transcript?: string;
}

export interface Playlist {
  id: string;
  title: string;
  description: string;
  thumbnailUrl: string;
  videoIds: string[];
  createdAt: string;
  isPrivate?: boolean;
}

export interface NotificationItem {
  id: string;
  channelName: string;
  avatar: string;
  title: string;
  time: string;
  thumbnail: string;
  videoId: string;
  read: boolean;
}
