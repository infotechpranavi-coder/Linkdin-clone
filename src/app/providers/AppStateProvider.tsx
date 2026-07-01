import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { mockApi } from "../../services/mockApi";
import type { DemoData, FeedPost, JobListing, NotificationItem } from "../../types/domain";

interface Toast {
  id: string;
  text: string;
}

interface AppState {
  data: DemoData | null;
  loading: boolean;
  view: string;
  composer: string;
  toasts: Toast[];
  searchQuery: string;
  visiblePosts: FeedPost[];
  notifications: NotificationItem[];
  jobs: JobListing[];
  setView: (view: string) => void;
  setComposer: (value: string) => void;
  setSearchQuery: (value: string) => void;
  createPost: () => void;
  reactToPost: (postId: string) => void;
  savePost: (postId: string) => void;
  repostPost: (postId: string) => void;
  commentOnPost: (postId: string, body: string) => void;
  saveJob: (jobId: string) => void;
}

const AppStateContext = createContext<AppState | undefined>(undefined);

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<DemoData | null>(null);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState("home");
  const [composer, setComposer] = useState("");
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [posts, setPosts] = useState<FeedPost[]>([]);
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [jobs, setJobs] = useState<JobListing[]>([]);

  const pushToast = (text: string) => {
    const toast = { id: `toast-${Date.now()}`, text };
    setToasts((items) => [toast, ...items].slice(0, 3));
    window.setTimeout(() => setToasts((items) => items.filter((item) => item.id !== toast.id)), 2800);
  };

  useEffect(() => {
    mockApi.getDemoData().then((nextData) => {
      setData(nextData);
      setPosts(nextData.posts.slice(0, 24));
      setNotifications(nextData.notifications);
      setJobs(nextData.jobs);
      setLoading(false);
    });
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      const notification = mockApi.nextNotification();
      setNotifications((items) => [notification, ...items].slice(0, 60));
      pushToast(notification.text);
    }, 12000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      if (!data || view !== "home") return;
      const nearBottom = window.innerHeight + window.scrollY > document.body.offsetHeight - 900;
      if (nearBottom) setPosts((items) => data.posts.slice(0, Math.min(items.length + 8, data.posts.length)));
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, [data, view]);

  const visiblePosts = useMemo(() => {
    if (!searchQuery.trim()) return posts;
    const query = searchQuery.toLowerCase();
    return posts.filter((post) => `${post.author} ${post.company} ${post.topic} ${post.body}`.toLowerCase().includes(query));
  }, [posts, searchQuery]);

  const value: AppState = {
    data,
    loading,
    view,
    composer,
    toasts,
    searchQuery,
    visiblePosts,
    notifications,
    jobs,
    setView,
    setComposer,
    setSearchQuery,
    createPost: async () => {
      const body = composer.trim();
      if (body.length < 8) {
        pushToast("Add a little more context before posting.");
        return;
      }
      const optimistic = await mockApi.createPost(body);
      setPosts((items) => [optimistic, ...items.filter((item) => item.id !== optimistic.id)]);
      setComposer("");
      pushToast("Post published to your network.");
    },
    reactToPost: (postId) => {
      setPosts((items) => items.map((post) => {
        if (post.id !== postId) return post;
        const liked = !post.liked;
        return { ...post, liked, reactions: Math.max(0, post.reactions + (liked ? 1 : -1)) };
      }));
    },
    savePost: (postId) => {
      setPosts((items) => items.map((post) => post.id === postId ? { ...post, saved: !post.saved } : post));
      pushToast("Saved item updated.");
    },
    repostPost: (postId) => {
      setPosts((items) => items.map((post) => post.id === postId ? { ...post, reposted: !post.reposted } : post));
      pushToast("Repost updated.");
    },
    commentOnPost: (postId, body) => {
      const me = data?.users[0];
      setPosts((items) => items.map((post) => post.id === postId ? { ...post, comments: [...post.comments, { id: `comment-local-${Date.now()}`, author: me?.name ?? "You", body, time: "now" }] } : post));
      pushToast("Comment added.");
    },
    saveJob: (jobId) => {
      setJobs((items) => items.map((job) => job.id === jobId ? { ...job, saved: !job.saved } : job));
      void mockApi.toggleSavedJob(jobId);
      pushToast("Job save state updated.");
    },
  };

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
}

export function useAppState() {
  const context = useContext(AppStateContext);
  if (!context) throw new Error("useAppState must be used inside AppStateProvider");
  return context;
}


