import { ArrowRight, BadgeCheck, Bell, Building2, BrainCircuit, Network, Radar, Search, Sparkles, UserPlus, UsersRound, Zap } from "lucide-react";
import { Avatar } from "../components/ui/Avatar";
import { TopNav } from "../components/navigation/TopNav";
import { SkeletonFeed } from "../components/ui/Skeleton";
import { Feed } from "../features/feed/Feed";
import { JobsBoard } from "../features/jobs/JobsBoard";
import { Messages } from "../features/messaging/Messages";
import { Profile } from "../features/profile/Profile";
import { LeftRail, RightRail } from "../features/sidebar/Sidebars";
import { AppStateProvider, useAppState } from "./providers/AppStateProvider";
import type { Presence } from "../types/domain";

function AppContent() {
  const state = useAppState();

  if (state.loading || !state.data) {
    return (
      <div className="app-shell loading-shell">
        <SkeletonFeed />
      </div>
    );
  }

  const me = state.data.users[0];
  const recentlyViewed = state.data.recentlyViewedProfiles
    .map((id) => state.data?.users.find((user) => user.id === id))
    .filter(Boolean)
    .slice(0, 8) as typeof state.data.users;
  const unread = state.notifications.filter((item) => !item.read).length;

  return (
    <>
      <TopNav me={me} active={state.view} unread={unread} onNavigate={state.setView} onSearch={state.setSearchQuery} />
      <div className="app-shell">
        {state.view === "home" && (
          <div className="home-grid">
            <LeftRail me={me} recent={recentlyViewed} />
            <Feed
              me={me}
              posts={state.visiblePosts}
              composer={state.composer}
              onComposerChange={state.setComposer}
              onCreatePost={state.createPost}
              onReact={state.reactToPost}
              onSave={state.savePost}
              onRepost={state.repostPost}
              onFindPeople={() => state.setView("network")}
              onComment={state.commentOnPost}
            />
            <RightRail topics={state.data.trendingTopics} events={state.data.events} groups={state.data.groups} courses={state.data.courses} />
          </div>
        )}
        {state.view === "jobs" && <JobsBoard jobs={state.jobs} onSave={state.saveJob} />}
        {state.view === "messages" && <Messages threads={state.data.messages} />}
        {state.view === "profile" && <Profile user={me} />}
        {state.view === "network" && <Directory title="Network" icon={<UsersRound />} people={state.data.users.slice(1, 61)} />}
        {state.view === "notifications" && <Notifications />}
      </div>
      <div className="toast-stack">{state.toasts.map((toast) => <div className="toast" key={toast.id}>{toast.text}</div>)}</div>
    </>
  );
}

function Directory({
  title,
  icon,
  people,
}: {
  title: string;
  icon: React.ReactNode;
  people: {
    id: string;
    name: string;
    title: string;
    company: string;
    location: string;
    avatar: string;
    presence: Presence;
    connections: number;
    skills: string[];
  }[];
}) {
  const featured = people.slice(0, 3);
  const heroMetrics = [
    { value: "60", label: "curated people" },
    { value: "18", label: "warm intro paths" },
    { value: "92%", label: "skill graph fit" },
  ];
  const focusLanes = [
    { icon: <Radar />, label: "Signal scan", value: "Live matches", detail: "Ranked by active presence, role relevance, and onboarding velocity." },
    { icon: <BrainCircuit />, label: "Context engine", value: "Smart routes", detail: "Surfaces the people who can answer your first critical questions." },
    { icon: <Zap />, label: "Fast intro", value: "4 min", detail: "Move from discovery to a credible first message with less friction." },
  ];
  const filters = ["Leadership", "Product", "Engineering", "Hiring", "Mentors"];

  return (
    <main className="view-surface circle-view">
      <section className="circle-hero">
        <div className="circle-hero-copy">
          <span className="circle-kicker">{icon} {title} intelligence</span>
          <h1>Enter the right room faster.</h1>
          <p>A premium onboarding network built to reveal the people, context, and warm paths that help new joiners make confident moves from day one.</p>
          <div className="circle-actions" aria-label="Circle actions">
            <button className="button button-primary"><Sparkles size={17} /> Build my circle</button>
            <button className="button button-secondary"><Network size={17} /> Explore map</button>
          </div>
          <div className="circle-metrics" aria-label="Circle metrics">
            {heroMetrics.map((metric) => (
              <span key={metric.label}><strong>{metric.value}</strong>{metric.label}</span>
            ))}
          </div>
        </div>
        <div className="circle-intelligence-panel" aria-label="Relationship intelligence preview">
          <div className="circle-panel-header">
            <span><BadgeCheck size={18} /> Relationship OS</span>
            <b>Live</b>
          </div>
          <div className="circle-orbit" aria-hidden="true">
            {featured.map((person, index) => (
              <div className={`orbit-person orbit-person-${index + 1}`} key={person.id}>
                <Avatar src={person.avatar} name={person.name} size={index === 0 ? "lg" : "md"} presence={person.presence} />
                <span>{person.name.split(" ")[0]}</span>
              </div>
            ))}
            <div className="orbit-core">
              <BadgeCheck />
              <strong>Priority circle</strong>
              <span>High trust routes</span>
            </div>
          </div>
          <div className="circle-panel-footer">
            <span><strong>3</strong> high-fit mentors</span>
            <span><strong>11</strong> active now</span>
          </div>
        </div>
      </section>

      <section className="circle-lanes" aria-label="Circle insights">
        {focusLanes.map((lane) => (
          <article className="circle-lane" key={lane.label}>
            <span>{lane.icon}</span>
            <div>
              <small>{lane.label}</small>
              <strong>{lane.value}</strong>
              <p>{lane.detail}</p>
            </div>
          </article>
        ))}
      </section>

      <header className="view-header circle-section-header">
        <div>
          <h1><UsersRound /> Recommended people</h1>
          <p>Prioritized by skill overlap, active presence, seniority signals, and practical onboarding value.</p>
        </div>
        <div className="circle-filter-row" aria-label="People filters">
          {filters.map((filter, index) => <button className={index === 0 ? "active" : ""} key={filter}>{filter}</button>)}
        </div>
      </header>

      <div className="people-grid circle-people-grid">
        {people.map((person) => (
          <article className="panel person-card circle-person-card" key={person.id}>
            <div className="circle-card-cover">
              <span>Priority match</span>
              <b>{82 + (person.connections % 17)}%</b>
            </div>
            <div className="circle-card-topline">
              <Avatar src={person.avatar} name={person.name} size="lg" presence={person.presence} />
              <span className="match-score">{person.presence === "online" ? "Available now" : person.presence === "away" ? "Responds today" : "Strong path"}</span>
            </div>
            <h2>{person.name}</h2>
            <p>{person.title}</p>
            <span>{person.company}</span>
            <small>{person.location} / {person.connections.toLocaleString()} connections</small>
            <div className="circle-skill-row">
              {person.skills.slice(0, 3).map((skill) => <b key={skill}>{skill}</b>)}
            </div>
            <button><UserPlus size={17} /> Connect <ArrowRight size={16} /></button>
          </article>
        ))}
      </div>
    </main>
  );
}
function Notifications() {
  const state = useAppState();
  return (
    <main className="view-surface narrow">
      <header className="view-header"><div><h1><Bell />Notifications</h1><p>Live platform activity, saved search matches, events, and profile signals.</p></div></header>
      <section className="panel notification-list">
        {state.notifications.map((item) => (
          <article className={item.read ? "" : "unread"} key={item.id}>
            <span>{item.type === "job" ? <Building2 /> : item.type === "connection" ? <UsersRound /> : <Search />}</span>
            <p>{item.text}<small>{item.time} ago</small></p>
          </article>
        ))}
      </section>
    </main>
  );
}

export default function App() {
  return (
    <AppStateProvider>
      <AppContent />
    </AppStateProvider>
  );
}






