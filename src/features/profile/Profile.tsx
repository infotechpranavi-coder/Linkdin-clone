import { Award, Briefcase, GraduationCap, Link2, MapPin, ShieldCheck } from "lucide-react";
import type { UserProfile } from "../../types/domain";
import { Avatar } from "../../components/ui/Avatar";
import { Button } from "../../components/ui/Button";

export function Profile({ user }: { user: UserProfile }) {
  return (
    <main className="profile-view">
      <section className="panel profile-hero">
        <img className="profile-cover" src={user.cover} alt="" />
        <div className="profile-main">
          <Avatar src={user.avatar} name={user.name} size="lg" presence={user.presence} />
          <div>
            <h1>{user.name}</h1>
            <p>{user.title} at {user.company}</p>
            <span><MapPin size={16} /> {user.location} · {user.connections.toLocaleString()} connections</span>
          </div>
          <Button variant="primary">Connect</Button>
          <Button icon={<Link2 size={17} />}>Share</Button>
        </div>
      </section>
      <section className="profile-grid">
        <div className="panel detail-panel">
          <h2><Briefcase size={19} /> Experience</h2>
          {user.experience.map((item) => <p key={item.role}><b>{item.role}</b><span>{item.company} · {item.years}</span></p>)}
        </div>
        <div className="panel detail-panel">
          <h2><GraduationCap size={19} /> Education</h2>
          {user.education.map((item) => <p key={item.school}><b>{item.school}</b><span>{item.degree}</span></p>)}
        </div>
        <div className="panel detail-panel">
          <h2><ShieldCheck size={19} /> Skills</h2>
          <div className="skill-row">{user.skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
        </div>
        <div className="panel detail-panel">
          <h2><Award size={19} /> Certifications</h2>
          {user.certifications.map((item) => <p key={item}><b>{item}</b><span>Verified credential</span></p>)}
        </div>
      </section>
    </main>
  );
}
