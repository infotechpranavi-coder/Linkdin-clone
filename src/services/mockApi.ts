import { generateDemoData } from "../dummy-data/generateDemoData";
import type { DemoData, FeedPost, JobListing, NotificationItem } from "../types/domain";

const data = generateDemoData();

function wait<T>(value: T, delay = 360): Promise<T> {
  return new Promise((resolve) => window.setTimeout(() => resolve(value), delay));
}

export const mockApi = {
  getDemoData(): Promise<DemoData> {
    return wait(data);
  },
  createPost(body: string): Promise<FeedPost> {
    const me = data.users[0];
    const post: FeedPost = {
      id: `post-local-${Date.now()}`,
      authorId: me.id,
      author: me.name,
      title: me.title,
      company: me.company,
      avatar: me.avatar,
      time: "now",
      topic: "Founder updates",
      body,
      image: me.cover,
      reactions: 0,
      comments: [],
      saved: false,
      liked: false,
      reposted: false,
    };
    data.posts.unshift(post);
    return wait(post, 220);
  },
  toggleSavedJob(jobId: string): Promise<JobListing | undefined> {
    const job = data.jobs.find((item) => item.id === jobId);
    if (job) job.saved = !job.saved;
    return wait(job, 180);
  },
  nextNotification(): NotificationItem {
    const user = data.users[Math.floor(Math.random() * data.users.length)];
    return {
      id: `notification-live-${Date.now()}`,
      type: "reaction",
      text: `${user.name} started following your work after reading your latest discussion.`,
      time: "now",
      read: false,
    };
  },
};


