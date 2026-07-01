import { Bookmark, BriefcaseBusiness, Heart, ImagePlus, MessageSquare, MoreHorizontal, Repeat2, Send, Sparkles, UserPlus } from "lucide-react";
import { useRef } from "react";
import type { FeedPost, UserProfile } from "../../types/domain";
import { Avatar } from "../../components/ui/Avatar";
import { Button } from "../../components/ui/Button";

interface FeedProps {
  me: UserProfile;
  posts: FeedPost[];
  composer: string;
  onComposerChange: (value: string) => void;
  onCreatePost: () => void;
  onReact: (postId: string) => void;
  onSave: (postId: string) => void;
  onRepost: (postId: string) => void;
  onFindPeople: () => void;
  onComment: (postId: string, body: string) => void;
}

const moveCards = [
  {
    title: "Find your next room",
    text: "Meet founders, operators, and hiring leads with taste.",
    image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=640&q=82",
    icon: UserPlus,
  },
  {
    title: "Show the proof",
    text: "Post a launch, metric, lesson, or sharp question.",
    image: "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=640&q=82",
    icon: Sparkles,
  },
  {
    title: "Move up with clarity",
    text: "Save useful people, roles, and ideas before they disappear.",
    image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=640&q=82",
    icon: BriefcaseBusiness,
  },
];

export function Feed({ me, posts, composer, onComposerChange, onCreatePost, onReact, onSave, onRepost, onFindPeople, onComment }: FeedProps) {
  const composerRef = useRef<HTMLTextAreaElement>(null);
  const commentRefs = useRef<Record<string, HTMLInputElement | null>>({});

  const focusComposer = () => composerRef.current?.focus();
  const focusComment = (postId: string) => commentRefs.current[postId]?.focus();

  return (
    <main className="feed-column">
      <section className="panel feed-focus">
        <div className="focus-copy">
          <span>Today</span>
          <h1>Build visible momentum.</h1>
          <p>Share one clear win, meet one useful person, save one smart idea.</p>
        </div>
        <div className="focus-actions">
          <Button icon={<Sparkles size={17} />} variant="primary" onClick={focusComposer}>Write update</Button>
          <Button icon={<UserPlus size={17} />} variant="secondary" onClick={onFindPeople}>Find people</Button>
        </div>
      </section>

      <section className="move-strip" aria-label="Quick professional moves">
        {moveCards.map((card) => {
          const Icon = card.icon;
          return (
            <button className="move-card" key={card.title} onClick={focusComposer}>
              <img src={card.image} alt="" />
              <span><Icon size={16} />{card.title}</span>
              <p>{card.text}</p>
            </button>
          );
        })}
      </section>

      <section className="panel composer">
        <div className="composer-topline">
          <Avatar src={me.avatar} name={me.name} presence="online" />
          <div>
            <strong>What is your next move?</strong>
            <span>Keep it short. Make it useful.</span>
          </div>
        </div>
        <textarea ref={composerRef} className="composer-input" value={composer} onChange={(event) => onComposerChange(event.target.value)} placeholder="Example: Shipped the new dashboard. Here is what worked..." />
        <div className="composer-actions">
          <div className="composer-tools">
            <Button icon={<ImagePlus size={17} />} variant="ghost">Image</Button>
            <Button icon={<Sparkles size={17} />} variant="ghost">Idea</Button>
          </div>
          <Button icon={<Send size={17} />} variant="primary" onClick={onCreatePost} disabled={composer.trim().length < 8}>Post</Button>
        </div>
      </section>

      {posts.map((post) => (
        <article className="panel post-card" key={post.id}>
          <header className="post-header">
            <Avatar src={post.avatar} name={post.author} presence="online" />
            <div className="post-author">
              <div>
                <h3>{post.author}</h3>
                <span className="post-kicker">{post.topic}</span>
              </div>
              <p>{post.title} at {post.company} <span>·</span> {post.time}</p>
            </div>
            <button className="post-menu" aria-label="Post options"><MoreHorizontal size={18} /></button>
          </header>
          <p className="post-body">{post.body}</p>
          <div className="post-media-frame">
            <img className="post-image" src={post.image} alt="" />
            <div className="media-caption">
              <span>Signal</span>
              <strong>{post.topic}</strong>
            </div>
          </div>
          <div className="post-stats">
            <span>{post.reactions.toLocaleString()} reactions</span>
            <span>{post.comments.length} comments</span>
          </div>
          <div className="post-actions">
            <button className={post.liked ? "active" : ""} onClick={() => onReact(post.id)}><Heart size={18} />Like</button>
            <button onClick={() => focusComment(post.id)}><MessageSquare size={18} />Comment</button>
            <button className={post.reposted ? "active" : ""} onClick={() => onRepost(post.id)}><Repeat2 size={18} />Repost</button>
            <button className={post.saved ? "active" : ""} onClick={() => onSave(post.id)}><Bookmark size={18} />Save</button>
          </div>
          <form className="comment-form" onSubmit={(event) => {
            event.preventDefault();
            const input = event.currentTarget.elements.namedItem("comment") as HTMLInputElement;
            if (input.value.trim()) {
              onComment(post.id, input.value.trim());
              input.value = "";
            }
          }}>
            <Avatar src={me.avatar} name={me.name} size="sm" />
            <input ref={(node) => { commentRefs.current[post.id] = node; }} name="comment" placeholder="Add a useful reply" />
          </form>
        </article>
      ))}
    </main>
  );
}




