import { Bell, Briefcase, Home, MessageCircle, Search, Users } from "lucide-react";
import { Avatar } from "../ui/Avatar";
import type { UserProfile } from "../../types/domain";

interface TopNavProps {
  me: UserProfile;
  active: string;
  unread: number;
  onNavigate: (view: string) => void;
  onSearch: (query: string) => void;
}

const items = [
  { id: "home", label: "Home", icon: Home, description: "Your professional feed" },
  { id: "network", label: "Circle", icon: Users, description: "People and communities" },
  { id: "jobs", label: "Roles", icon: Briefcase, description: "Open opportunities" },
  { id: "messages", label: "Inbox", icon: MessageCircle, description: "Conversations" },
  { id: "notifications", label: "Alerts", icon: Bell, description: "Updates and signals" },
];

export function TopNav({ me, active, unread, onNavigate, onSearch }: TopNavProps) {
  return (
    <header className="top-nav">
      <button className="brand" onClick={() => onNavigate("home")} aria-label="Nexus home">
        <span className="brand-mark">N</span>
        <span className="brand-copy">
          <strong>Nexus</strong>
          <small>Professional network</small>
        </span>
      </button>
      <label className="search-box">
        <Search size={18} />
        <input aria-label="Search Nexus" placeholder="Search people, roles, ideas" onChange={(event) => onSearch(event.target.value)} />
      </label>
      <nav className="nav-items" aria-label="Primary">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = active === item.id;
          return (
            <button
              aria-current={isActive ? "page" : undefined}
              aria-label={item.description}
              className={isActive ? "active" : ""}
              key={item.id}
              onClick={() => onNavigate(item.id)}
              title={item.description}
            >
              <Icon size={19} />
              <span>{item.label}</span>
              {item.id === "notifications" && unread > 0 && <b aria-label={`${unread} unread alerts`}>{unread}</b>}
            </button>
          );
        })}
      </nav>
      <button className="profile-trigger profile-trigger-pro" onClick={() => onNavigate("profile")} aria-label="Open profile">
        <Avatar src={me.avatar} name={me.name} size="sm" presence={me.presence} />
        <span>Me</span>
      </button>
    </header>
  );
}


