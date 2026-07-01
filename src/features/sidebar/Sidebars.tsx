import { ArrowUpRight, BookmarkCheck, CalendarDays, CheckCircle2, Flame, GraduationCap, Sparkles, Users } from "lucide-react";
import { useState } from "react";
import type { CourseItem, EventItem, GroupItem, UserProfile } from "../../types/domain";
import { Avatar } from "../../components/ui/Avatar";
import { Button } from "../../components/ui/Button";

const trendInsights = [
  "AI rituals",
  "Smart hiring",
  "Climate ops",
  "Product speed",
  "Calm leadership",
  "Security trust",
  "Remote culture",
  "Creator B2B",
  "Data quality",
  "Customer love",
];

const railImages = [
  "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=720&q=82",
  "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=720&q=82",
  "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=720&q=82",
];

export function LeftRail({ me, recent }: { me: UserProfile; recent: UserProfile[] }) {
  return (
    <aside className="rail left-rail">
      <section className="panel profile-card profile-card-pro">
        <img src={railImages[2]} alt="" />
        <Avatar src={me.avatar} name={me.name} presence="online" />
        <span className="profile-tag"><Sparkles size={13} /> Premium signal</span>
        <h2>{me.name}</h2>
        <p>{me.title}</p>
        <div className="profile-mini-stats">
          <span><b>82%</b><small>Profile</small></span>
          <span><b>{Math.round(me.connections / 100) / 10}k</b><small>Reach</small></span>
        </div>
        <div className="profile-meter"><span style={{ width: "82%" }} /></div>
        <small>Ready for better rooms</small>
      </section>

      <section className="panel compact-list recent-panel">
        <div className="recent-head">
          <h3>People to watch</h3>
          <span>Fresh signals</span>
        </div>
        {recent.slice(0, 5).map((user) => (
          <button className="mini-person" key={user.id}>
            <Avatar src={user.avatar} name={user.name} size="sm" presence={user.presence} />
            <span><b>{user.name}</b><small>{user.title}</small></span>
          </button>
        ))}
      </section>
    </aside>
  );
}

export function RightRail({ topics, events, groups, courses }: { topics: string[]; events: EventItem[]; groups: GroupItem[]; courses: CourseItem[] }) {
  const [reserved, setReserved] = useState(false);
  const [joined, setJoined] = useState<Record<string, boolean>>({});
  const [started, setStarted] = useState<Record<string, boolean>>({});

  return (
    <aside className="rail right-rail">
      <section className="panel rail-hero">
        <img src={railImages[0]} alt="" />
        <div>
          <span>Curated</span>
          <h3>Enter better rooms</h3>
          <p>Events, groups, and lessons with real career signal.</p>
        </div>
      </section>

      <section className="panel rail-card rail-trends">
        <h3><Flame size={18} /> Hot signals</h3>
        <div className="trend-grid">
          {topics.slice(0, 4).map((topic, index) => (
            <button className="trend-pill" key={topic}>
              <strong>{topic}</strong>
              <span>{trendInsights[index]}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="panel rail-feature">
        <img src={railImages[1] || events[0]?.cover} alt="" />
        <div className="rail-feature-copy">
          <span><CalendarDays size={15} /> Tonight</span>
          <h3>{events[0]?.title}</h3>
          <p>{events[0]?.attendees.toLocaleString()} people going</p>
          <Button icon={reserved ? <BookmarkCheck size={17} /> : <ArrowUpRight size={17} />} variant={reserved ? "secondary" : "primary"} onClick={() => setReserved((value) => !value)}>
            {reserved ? "Reserved" : "Save seat"}
          </Button>
        </div>
      </section>

      <section className="panel rail-card action-list">
        <h3><Users size={18} /> Join rooms</h3>
        {groups.slice(0, 3).map((group) => {
          const isJoined = Boolean(joined[group.id]);
          return (
            <button className={isJoined ? "action-row active" : "action-row"} key={group.id} onClick={() => setJoined((items) => ({ ...items, [group.id]: !items[group.id] }))}>
              <span><b>{group.name}</b><small>{group.activeNow} live now</small></span>
              {isJoined ? <CheckCircle2 size={17} /> : <ArrowUpRight size={17} />}
            </button>
          );
        })}
      </section>

      <section className="panel rail-card action-list">
        <h3><GraduationCap size={18} /> Skill boost</h3>
        {courses.slice(0, 2).map((course) => {
          const isStarted = Boolean(started[course.id]);
          return (
            <button className={isStarted ? "action-row active" : "action-row"} key={course.id} onClick={() => setStarted((items) => ({ ...items, [course.id]: !items[course.id] }))}>
              <span><b>{course.title}</b><small>{course.learners.toLocaleString()} learners</small></span>
              {isStarted ? <CheckCircle2 size={17} /> : <ArrowUpRight size={17} />}
            </button>
          );
        })}
      </section>
    </aside>
  );
}
