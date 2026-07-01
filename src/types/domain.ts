export type Presence = "online" | "away" | "offline";

export interface UserProfile {
  id: string;
  name: string;
  title: string;
  companyId: string;
  company: string;
  location: string;
  avatar: string;
  cover: string;
  presence: Presence;
  connections: number;
  skills: string[];
  experience: Experience[];
  education: Education[];
  certifications: string[];
  projects: Project[];
  portfolio: PortfolioItem[];
}

export interface Experience {
  role: string;
  company: string;
  years: string;
}

export interface Education {
  school: string;
  degree: string;
}

export interface Project {
  name: string;
  summary: string;
}

export interface PortfolioItem {
  title: string;
  metric: string;
}

export interface Company {
  id: string;
  name: string;
  industry: string;
  location: string;
  size: string;
  banner: string;
  logo: string;
  followers: number;
}

export interface JobListing {
  id: string;
  title: string;
  companyId: string;
  company: string;
  location: string;
  type: string;
  salary: string;
  posted: string;
  applicants: number;
  skills: string[];
  saved: boolean;
}

export interface FeedPost {
  id: string;
  authorId: string;
  author: string;
  title: string;
  company: string;
  avatar: string;
  time: string;
  topic: string;
  body: string;
  image: string;
  reactions: number;
  comments: Comment[];
  saved: boolean;
  liked?: boolean;
  reposted?: boolean;
  // New optional engagement metrics
  likes?: number;
  shares?: number;
  commentsCount?: number;
}





export interface Comment {
  id: string;
  author: string;
  body: string;
  time: string;
}

export interface MessageThread {
  id: string;
  userId: string;
  name: string;
  avatar: string;
  presence: Presence;
  unread: number;
  typing: boolean;
  messages: Message[];
}

export interface Message {
  id: string;
  fromMe: boolean;
  body: string;
  time: string;
  read: boolean;
}

export interface NotificationItem {
  id: string;
  type: "connection" | "job" | "event" | "reaction" | "course";
  text: string;
  time: string;
  read: boolean;
}

export interface EventItem {
  id: string;
  title: string;
  host: string;
  date: string;
  attendees: number;
  cover: string;
}

export interface GroupItem {
  id: string;
  name: string;
  members: number;
  topic: string;
  activeNow: number;
}

export interface CourseItem {
  id: string;
  title: string;
  provider: string;
  duration: string;
  learners: number;
  progress: number;
}

export interface DemoData {
  users: UserProfile[];
  companies: Company[];
  jobs: JobListing[];
  posts: FeedPost[];
  messages: MessageThread[];
  notifications: NotificationItem[];
  events: EventItem[];
  groups: GroupItem[];
  courses: CourseItem[];
  trendingTopics: string[];
  searchHistory: string[];
  savedItems: string[];
  bookmarks: string[];
  recentlyViewedProfiles: string[];
}




