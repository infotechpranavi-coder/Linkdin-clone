import { Bookmark, BriefcaseBusiness, MapPin, SlidersHorizontal } from "lucide-react";
import type { JobListing } from "../../types/domain";
import { Button } from "../../components/ui/Button";

export function JobsBoard({ jobs, onSave }: { jobs: JobListing[]; onSave: (jobId: string) => void }) {
  return (
    <main className="view-surface">
      <header className="view-header">
        <div>
          <h1>Matched jobs</h1>
          <p>Curated from your skills, saved searches, profile activity, and network signals.</p>
        </div>
        <Button icon={<SlidersHorizontal size={17} />}>Filters</Button>
      </header>
      <div className="job-grid">
        {jobs.slice(0, 36).map((job) => (
          <article className="panel job-card" key={job.id}>
            <div className="job-topline">
              <BriefcaseBusiness size={22} />
              <button className={job.saved ? "icon-toggle active" : "icon-toggle"} onClick={() => onSave(job.id)} aria-label="Save job"><Bookmark size={18} /></button>
            </div>
            <h2>{job.title}</h2>
            <strong>{job.company}</strong>
            <p><MapPin size={15} /> {job.location} · {job.type}</p>
            <div className="skill-row">{job.skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
            <footer><span>{job.salary}</span><span>{job.applicants} applicants</span></footer>
          </article>
        ))}
      </div>
    </main>
  );
}
