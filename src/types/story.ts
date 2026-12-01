export interface LockNotificationItem {
  id: string;
  storyId: string;
  appName: string;
  title: string;
  body: string;
  timeLabel: string;
  order: number;
}

export interface ContactItem {
  id: string;
  storyId: string;
  name: string;
  phone: string;
  avatar: string;
  relationship: string;
  bio: string;
}

export interface ChatMessageItem {
  id: string;
  threadId: string;
  senderName: string;
  isFromOwner: boolean;
  text: string;
  imageUrl: string;
  timeLabel: string;
  dateDivider: string;
  order: number;
}

export interface ChatThreadItem {
  id: string;
  storyId: string;
  name: string;
  avatar: string;
  isGroup: boolean;
  unreadCount: number;
  lastTimeLabel: string;
  order: number;
  messages: ChatMessageItem[];
}

export interface PhotoItem {
  id: string;
  storyId: string;
  imageUrl: string;
  caption: string;
  dateLabel: string;
  album: string;
  order: number;
}

export interface NoteItem {
  id: string;
  storyId: string;
  title: string;
  content: string;
  dateLabel: string;
  isLocked: boolean;
  lockPin: string;
  order: number;
}

export interface CallLogItem {
  id: string;
  storyId: string;
  contactName: string;
  phoneLabel: string;
  callType: string;
  timeLabel: string;
  duration: string;
  order: number;
}

export interface TweetItem {
  id: string;
  storyId: string;
  authorName: string;
  authorHandle: string;
  authorAvatar: string;
  content: string;
  imageUrl: string;
  timeLabel: string;
  likesCount: number;
  retweetsCount: number;
  repliesCount: number;
  isOwner: boolean;
  order: number;
}

export interface IgComment {
  username: string;
  text: string;
}

export interface IgPostItem {
  id: string;
  storyId: string;
  imageUrl: string;
  caption: string;
  likesCount: number;
  dateLabel: string;
  commentsJson: string;
  order: number;
}

export interface VoiceMemoItem {
  id: string;
  storyId: string;
  title: string;
  dateLabel: string;
  durationLabel: string;
  audioUrl: string;
  transcript: string;
  order: number;
}

export interface CctvCameraItem {
  id: string;
  storyId: string;
  cameraCode: string;
  locationName: string;
  status: string;
  timestampLabel: string;
  mediaUrl: string;
  mediaType: string;
  nightVision: boolean;
  caption: string;
  isLocked: boolean;
  lockPin: string;
  order: number;
}

export interface FullStory {
  id: string;
  slug: string;
  title: string;
  description: string;
  ownerName: string;
  isPublished: boolean;
  lockWallpaper: string;
  homeWallpaper: string;
  statusTime: string;
  statusDate: string;
  batteryLevel: number;
  carrierName: string;
  passcodeEnabled: boolean;
  passcodeLength: number;
  passcode: string;
  passcodeClue: string;
  hiddenAlbumPin: string;
  xDisplayName: string;
  xHandle: string;
  xBio: string;
  xAvatar: string;
  xFollowers: string;
  xFollowing: string;
  igUsername: string;
  igDisplayName: string;
  igBio: string;
  igAvatar: string;
  igFollowers: string;
  igFollowing: string;
  lockNotifications: LockNotificationItem[];
  contacts: ContactItem[];
  chats: ChatThreadItem[];
  photos: PhotoItem[];
  notes: NoteItem[];
  callLogs: CallLogItem[];
  tweets: TweetItem[];
  igPosts: IgPostItem[];
  voiceMemos: VoiceMemoItem[];
  cctvCameras: CctvCameraItem[];
}
