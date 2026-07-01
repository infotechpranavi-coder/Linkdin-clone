import type {
  Company,
  CourseItem,
  DemoData,
  EventItem,
  FeedPost,
  GroupItem,
  JobListing,
  MessageThread,
  NotificationItem,
  UserProfile,
} from "../types/domain";

// ─── Static lookup tables ─────────────────────────────────────────────────────

const firstNames = ["Avery", "Jordan", "Maya", "Elias", "Priya", "Theo", "Nora", "Iris", "Caleb", "Samira", "Leo", "Anika", "Rowan", "Mina", "Julian", "Talia", "Noah", "Seren", "Aria", "Rohan"];
const lastNames  = ["Shah", "Morgan", "Chen", "Reyes", "Okafor", "Singh", "Ivers", "Nakamura", "Brookes", "Patel", "Marin", "Costa", "Bennett", "Hale", "Kapoor", "Stone", "Rahman", "Silva", "Verma", "Kline"];
const roles      = ["Product Strategy Lead", "Principal Data Scientist", "Growth Marketing Manager", "Cloud Security Architect", "People Operations Partner", "Senior Frontend Engineer", "Revenue Operations Analyst", "AI Product Designer", "Customer Success Director", "Platform Engineering Manager"];
const industries = ["Climate Tech", "Fintech", "Health Systems", "EdTech", "Logistics", "Creative Operations", "Cybersecurity", "Enterprise AI", "Biotech", "Retail Analytics"];
const cities     = ["Austin, TX", "Seattle, WA", "Boston, MA", "Denver, CO", "Atlanta, GA", "Chicago, IL", "Raleigh, NC", "San Diego, CA", "New York, NY", "Portland, OR", "Bengaluru, IN", "London, UK"];
const skills     = ["Go-to-market", "TypeScript", "Data storytelling", "Kubernetes", "Brand systems", "Product analytics", "Hiring strategy", "Machine learning", "Sales enablement", "UX research", "Risk modeling", "Design ops", "API platforms", "Lifecycle marketing"];
const companyWordsA = ["Northstar", "Signal", "Cobalt", "Harbor", "Brightline", "Mosaic", "Astra", "Summit", "River", "Kindred", "Cedar", "Quartz", "Lumen", "Relay", "Vector"];
const companyWordsB = ["Works", "Labs", "Systems", "Collective", "Cloud", "Health", "Grid", "Studio", "AI", "Ledger", "Dynamics", "Forge", "Loop", "Bridge", "Ops"];
const topics     = ["Hiring", "AI at work", "Climate operations", "Product velocity", "Inclusive leadership", "Enterprise security", "Remote collaboration", "Creator economy", "Data quality", "Customer trust"];

const schools  = ["Stanford Online", "Georgia Tech", "IIT Delhi", "University of Toronto", "NYU Stern", "MIT Sloan", "Wharton School", "Carnegie Mellon", "UC Berkeley", "Columbia Business School"];
const degrees  = ["MBA", "MS Computer Science", "BA Economics", "MDes", "BS Information Systems", "MS Data Science", "MPA", "BS Electrical Engineering", "MA Organizational Psychology", "PhD Human-Computer Interaction"];
const certs    = ["AWS Solutions Architect", "Certified Scrum Product Owner", "Google Data Analytics", "CFA Level I", "SHRM-CP", "Azure AI Engineer", "PMP", "Google UX Design Certificate", "Salesforce Administrator", "Certified Kubernetes Administrator"];

const profilePhotos = [
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=240&h=240&q=82",
  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=240&h=240&q=82",
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=240&h=240&q=82",
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=240&h=240&q=82",
  "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=240&h=240&q=82",
  "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=240&h=240&q=82",
  "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=240&h=240&q=82",
  "https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?auto=format&fit=crop&w=240&h=240&q=82",
  "https://images.unsplash.com/photo-1527980965255-d3b416303d12?auto=format&fit=crop&w=240&h=240&q=82",
  "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=240&h=240&q=82",
  "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=240&h=240&q=82",
  "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=240&h=240&q=82",
];

const postImages = [
  "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1200&q=82",
  "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1200&q=82",
  "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1200&q=82",
  "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=82",
  "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1200&q=82",
  "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=82",
  "https://images.unsplash.com/photo-1551434678-e076c223a692?auto.format&fit=crop&w=1200&q=82",
  "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto.format&fit=crop&w=1200&q=82",
];

// ─── Rich content pools ───────────────────────────────────────────────────────

const postBodies = [
  "We cut onboarding time from 3 weeks to 4 days. The secret wasn't more docs — it was fewer handoffs. New hires now have one clear point of contact for the first 30 days. 90-day churn dropped 40%.",
  "Hot take: your hiring bar isn't high enough if the same 5 people keep passing it. Diversity of thought is a performance multiplier, not a feel‑good metric. Our best quarters correlated with the most varied interview panels.",
  "Shipped our AI‑assisted triage feature in 6 weeks with a team of 4. The leverage wasn't headcount — it was relentless scope reduction. We cut 60% of the original spec and still hit the core user need.",
  "Remote doesn't mean asynchronous chaos. We run a 3‑hour overlap window daily for live decisions, and use the rest for deep work. Engagement scores are up 28% since we stopped defaulting to calendar invites.",
  "Data quality is the hidden tax on every product decision. We spent 6 months building a data trust layer before our ML models started performing. The infra work nobody wanted became our biggest competitive edge.",
  "The best customer success metric we track isn't NPS — it's 'time to first value.' How fast does a new customer see a meaningful outcome? We restructured our entire CS motion around making that number smaller.",
  "Just wrapped a 12‑month retention analysis. The #1 predictor of churn wasn't pricing — it was whether the champion who bought the product was still at the company 6 months later. Stakeholder health is underrated.",
  "We ran a no‑meeting Wednesday for 60 days. Output quality went up. Bug count went down. Two engineers shipped solo projects that became our most‑used internal tools. Protect deep work time — it compounds.",
  "Launched a pilot where every team demos what they shipped each Friday in under 3 minutes. No slides. No polish. Just a Loom. Visibility across the org has never been higher and it takes 15 minutes a week.",
  "The shift to AI‑assisted code review reduced our P1 bugs by 34% last quarter. But the real win was freeing senior engineers from routine review work so they could focus on architecture and mentorship.",
  "Just closed our Series B. The thing investors kept asking about wasn't ARR growth — it was net revenue retention. If you're pre‑Series B, obsess over NRR. It tells the story of your product‑market fit better than anything.",
  "We stopped doing quarterly OKRs and moved to a 6‑week cadence. Teams have more room to respond to reality without abandoning direction. OKR fatigue is real and most orgs underestimate it.",
  "Our highest‑performing PMs are not the ones who write the best PRDs. They're the ones who ask the right questions in customer calls and translate those into decisions that unblock engineering in under 24 hours.",
  "Climate tech hiring reality check: the talent is there but the pipelines are thin. We started hiring from materials science, grid engineering, and policy backgrounds. Cross‑disciplinary teams build better products.",
  "Ran a blameless post‑mortem on our biggest outage of the year. The root cause wasn't technical — it was a communication gap between two teams that should have been talking weekly. Process debt is real debt.",
  "The best UX research finding we got this year came from watching a first‑time user try our onboarding without any guidance. We redesigned 4 screens based on that single 45‑minute session.",
  "Inclusive leadership isn't a workshop. It's the daily practice of asking who isn't in the room and why. We added 'perspective check' as a standing agenda item in every strategy meeting. It changes what gets decided.",
  "Our enterprise security audit revealed that 73% of critical access was provisioned manually via Slack. Shadow IT is a symptom of tools that don't serve people. We fixed the tools, not just the policy.",
  "Dropped our cost per acquisition by 31% by narrowing our ICP from 'mid‑market SaaS' to 'post‑Series A fintech with a compliance team.' Specificity in GTM is a super‑power most teams avoid because it feels limiting.",
  "After 8 years in product, the most underrated skill I've seen is writing. The PMs who write clearly think clearly. Their roadmaps get funded, their specs get built, and their teams get aligned. Invest in writing.",
];

const commentBodies = [
  "This is exactly what we needed to hear at __COMPANY__. The handoff problem is real and it costs onboarding quality every time.",
  "Completely agree. The 'alignment tax' on NPS is brutal. Time to first value is a much sharper signal for any CS team.",
  "We saw the same thing with our Series A. NRR told the story before our ARR did. Bookmarking this for our next board deck.",
  "The blameless post‑mortem culture is underrated. Blame kills signal. You stop learning the moment you start assigning fault.",
  "3 minutes, no slides — this is the most democratic way to share progress I've heard of. Stealing this for our team immediately.",
  "Our senior engineers gained back 6 hours a week when we automated routine PR reviews. The morale improvement was worth it alone.",
  "Cross‑disciplinary hiring is where we found our best climate tech engineers too. Policy + engineering is a rare and powerful combo.",
  "The 6‑week cadence is exactly right. Quarterly OKRs pretend the market is predictable. It never is.",
  "The champion churn problem is massive in enterprise. We now track 'stakeholder depth' as a leading renewal indicator.",
  "Writing as a PM superpower — 100%. The clearest thinkers on my team always write well first and design or code well second.",
];

const notificationActions = [
  "viewed your profile and sent a connection request",
  "reacted to your post about AI at work with 'Insightful'",
  "shared a Senior PM role at a Series B fintech that matches your skills",
  "invited you to the Product Velocity Forum on Jul 18",
  "endorsed your Go‑to‑market and Product analytics skills",
  "commented on your hiring framework post",
  "saved your post on remote collaboration best practices",
  "mentioned you in a thread about data quality tooling",
  "followed you after reading your article on inclusive leadership",
  "sent you a DM about a potential collaboration opportunity",
];

const messageOpeners = [
  "Loved your post on __TOPIC__. Are you open to comparing notes this week?",
  "Your work around __TOPIC__ maps closely to a project my team is planning.",
  "I saw your comments on __TOPIC__ and would value your perspective.",
  "We are exploring __TOPIC__ internally and your approach stood out.",
  "Quick question on __TOPIC__: did your team start with process or tooling?",
];

const messageReplies = [
  "Absolutely. I can share the framework we used and the tradeoffs we hit.",
  "Happy to compare notes. The early constraints ended up shaping the whole rollout.",
  "Yes, and I can send a short summary before we meet so the conversation is useful.",
  "That sounds relevant. We learned a few lessons the hard way that may help.",
  "Sure thing. I have a practical checklist from our last implementation.",
];

const messageClosers = [
  "Perfect. I will send a few windows and a short agenda.",
  "Great, I will share context first so we can get specific quickly.",
  "Thanks. I will set up a short working session for later this week.",
  "Appreciate it. I will bring the current assumptions and open questions.",
  "Excellent. I will follow up with the notes and a calendar hold.",
];
const eventTitles = [
  "AI at Work: Building Responsible Systems",
  "The Product Velocity Summit 2026",
  "Inclusive Leadership in Climate Tech",
  "Enterprise Security & Zero‑Trust Architecture Forum",
  "Remote‑First Culture: What Actually Works",
  "Data Quality as Competitive Advantage",
  "Hiring for Hypergrowth: Lessons from Series A to C",
  "Creator Economy & B2B Content Strategy",
  "Customer Trust in the Age of AI",
  "Climate Operations: Carbon Accounting at Scale",
];

const groupNames = [
  "Product‑Led Growth Operators",
  "AI in Enterprise: Practitioners Guild",
  "Climate Tech Founders & Operators",
  "Remote Engineering Leaders",
  "Data Infrastructure & Quality Alliance",
  "Women in Product Strategy",
  "Inclusive Hiring Practitioners Network",
  "Enterprise Security Architects Circle",
  "Creator Economy B2B Guild",
  "Revenue Operations Collective",
];

const courseTitles = [
  "Product Analytics Mastery: From Data to Decision",
  "TypeScript for Scalable Frontend Systems",
  "Machine Learning for Product Managers",
  "Hiring Strategy & Structured Interviewing",
  "Go‑to‑Market Playbooks for Series A",
  "UX Research: From Interview to Insight",
  "Kubernetes for Platform Engineers",
  "Data Storytelling for Non‑Technical Leaders",
  "Brand Systems Design at Scale",
  "Sales Enablement: Shortening the Sales Cycle",
  "Risk Modeling for Fintech Builders",
  "API Platform Design & Developer Experience",
  "Lifecycle Marketing: Retention & Expansion",
  "Design Ops: Scaling Design in Enterprise Teams",
];

const projectNames = [
  "Onboarding redesign initiative",
  "Real‑time data pipeline modernisation",
  "AI‑powered churn prediction model",
  "Zero‑trust security rollout",
  "Cross‑functional hiring system overhaul",
  "Design system consolidation project",
  "Revenue attribution framework build",
  "Customer health score model",
  "Platform API standardisation programme",
  "Growth loop experimentation system",
];

const projectSummaries = [
  "Redesigned the end‑to‑end onboarding flow, reducing time‑to‑value from 21 days to 4 days and cutting 90‑day churn by 38%.",
  "Built a real‑time data ingestion pipeline processing 4M events/day with sub‑200ms latency, replacing a brittle nightly batch job.",
  "Deployed an ML churn prediction model that identified at‑risk accounts 45 days earlier, enabling CS teams to recover $2.4M ARR.",
  "Led a company‑wide zero‑trust rollout across 11 systems, reducing attack surface by 67% and achieving SOC 2 Type II compliance.",
  "Rebuilt the hiring process end‑to‑end with structured scorecards and blind review, cutting offer‑to‑close time from 18 to 6 days.",
  "Consolidated 4 design systems into a unified token‑based system, cutting designer onboarding time by 60% and improving cross‑team consistency.",
  "Built a multi‑touch revenue attribution framework that revealed 40% of pipeline was sourced by content, reshaping the marketing budget.",
  "Developed a customer health score model from 14 product and support signals, enabling CS to prioritise renewals 60 days before contract end.",
  "Standardised 3 internal APIs into a unified developer platform, reducing integration time for new services from 2 weeks to 2 days.",
  "Shipped a growth loop experimentation system allowing PMs to run 3× more A/B tests per quarter with zero engineering dependency.",
];

function pick<T>(items: T[], index: number): T { return items[index % items.length]; }
function hash(seed: number): number { const x = Math.sin(seed * 999) * 10000; return x - Math.floor(x); }
function avatar(seed: number): string { return pick(profilePhotos, seed); }
function banner(seed: number, label = ""): string { const hue = Math.floor(hash(seed + 12) * 360); return `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 360"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="hsl(${hue},58%,32%)"/><stop offset=".55" stop-color="hsl(${(hue + 44) % 360},48%,47%)"/><stop offset="1" stop-color="hsl(${(hue + 120) % 360},54%,68%)"/></linearGradient></defs><rect width="900" height="360" fill="url(#g)"/><g opacity=".2" fill="none" stroke="white" stroke-width="2"><path d="M-20 290C150 210 260 390 420 260S720 120 930 190"/><path d="M-10 125C180 230 290 30 430 130s290 170 500-10"/></g><g opacity=".24" fill="white"><circle cx="720" cy="80" r="70"/><circle cx="790" cy="180" r="35"/><rect x="92" y="78" width="190" height="112" rx="18"/></g><text x="54" y="306" font-family="Inter,Arial" font-size="34" font-weight="800" fill="rgba(255,255,255,.82)">${label}</text></svg>`)}`; }

function makeCompanies(): Company[] { return Array.from({ length: 120 }, (_, i) => { const name = `${pick(companyWordsA, i)} ${pick(companyWordsB, i * 5)}`; return { id: `company-${i + 1}`, name, industry: pick(industries, i), location: pick(cities, i + 2), size: pick(["11-50", "51-200", "201-500", "501-1,000", "1,001-5,000"], i), banner: banner(i, name), logo: avatar(i + 2000), followers: 1200 + Math.floor(hash(i) * 890000) }; }); }
function makeUsers(companies: Company[]): UserProfile[] { return Array.from({ length: 540 }, (_, i) => { const company = pick(companies, i * 7); const name = `${pick(firstNames, i)} ${pick(lastNames, i * 2)}`; const userSkills = Array.from({ length: 5 }, (_, n) => pick(skills, i + n * 3)); return { id: `user-${i + 1}`, name, title: pick(roles, i), companyId: company.id, company: company.name, location: pick(cities, i), avatar: avatar(i), cover: banner(i + 600, name), presence: pick(["online", "away", "offline"] as const, i), connections: 180 + Math.floor(hash(i + 4) * 8400), skills: userSkills, experience: [ { role: pick(roles, i), company: company.name, years: `${2020 - (i % 5)} – Present` }, { role: pick(roles, i + 3), company: pick(companies, i + 12).name, years: `${2015 - (i % 4)} – ${2019 - (i % 3)}` } ], education: [{ school: pick(schools, i), degree: pick(degrees, i) }], certifications: [pick(certs, i)], projects: [{ name: pick(projectNames, i), summary: pick(projectSummaries, i) }], portfolio: [{ title: "Featured case study", metric: `${20 + (i % 70)}% measurable lift` }] }; }); }
function makeJobs(companies: Company[]): JobListing[] { return Array.from({ length: 280 }, (_, i) => { const company = pick(companies, i * 11); return { id: `job-${i + 1}`, title: pick(roles, i + 2), companyId: company.id, company: company.name, location: pick(cities, i + 4), type: pick(["Full-time", "Contract", "Hybrid", "Remote"] as const, i), salary: `$${95 + (i % 90)}k – $${135 + (i % 120)}k`, posted: `${1 + (i % 21)}d ago`, applicants: 18 + Math.floor(hash(i + 8) * 760), skills: Array.from({ length: 4 }, (_, n) => pick(skills, i + n)), saved: i % 9 === 0 }; }); }
function makePosts(users: UserProfile[]): FeedPost[] { return Array.from({ length: 360 }, (_, i) => { const user = pick(users, i * 5); const commentUser = pick(users, i + 9); const commentBody = pick(commentBodies, i).replace("__COMPANY__", commentUser.company); return { id: `post-${i + 1}`, authorId: user.id, author: user.name, title: user.title, company: user.company, avatar: user.avatar, time: `${1 + (i % 18)}h`, topic: pick(topics, i), body: pick(postBodies, i), image: pick(postImages, i), reactions: 24 + Math.floor(hash(i + 10) * 2400), comments: [{ id: `comment-${i}-1`, author: commentUser.name, body: commentBody, time: `${2 + (i % 12)}h` }], saved: i % 11 === 0, liked: false, reposted: false }; }); }
function makeMessages(users: UserProfile[]): MessageThread[] { return Array.from({ length: 18 }, (_, i) => { const user = pick(users, i + 3); const topic = pick(topics, i).toLowerCase(); const opener = pick(messageOpeners, i).replace("__TOPIC__", topic); return { id: `thread-${i + 1}`, userId: user.id, name: user.name, avatar: user.avatar, presence: user.presence, unread: i % 4 === 0 ? 2 : 0, typing: i % 5 === 0, messages: [{ id: `m-${i}-1`, fromMe: false, body: opener, time: "9:42 AM", read: true }, { id: `m-${i}-2`, fromMe: true, body: pick(messageReplies, i), time: "10:04 AM", read: true }, { id: `m-${i}-3`, fromMe: false, body: pick(messageClosers, i), time: "10:07 AM", read: i % 3 !== 0 }] }; }); }
function makeNotifications(users: UserProfile[]): NotificationItem[] { return Array.from({ length: 44 }, (_, i) => ({ id: `notification-${i + 1}`, type: pick(["connection", "job", "event", "reaction", "course"] as const, i), text: `${pick(users, i + 20).name} ${pick(notificationActions, i)}.`, time: `${3 + i}m`, read: i > 8 })); }

export function generateDemoData(): DemoData {
  const companies = makeCompanies();
  const users = makeUsers(companies);
  return {
    users,
    companies,
    jobs: makeJobs(companies),
    posts: makePosts(users),
    messages: makeMessages(users),
    notifications: makeNotifications(users),
    events: Array.from({ length: 32 }, (_, i): EventItem => ({ id: `event-${i + 1}`, title: pick(eventTitles, i), host: pick(companies, i).name, date: `Jul ${4 + i}, 2026`, attendees: 320 + i * 87, cover: banner(i + 1800, "Event") })),
    groups: Array.from({ length: 48 }, (_, i): GroupItem => ({ id: `group-${i + 1}`, name: pick(groupNames, i), members: 2400 + i * 619, topic: pick(topics, i), activeNow: 24 + (i % 90) })),
    courses: Array.from({ length: 36 }, (_, i): CourseItem => ({ id: `course-${i + 1}`, title: pick(courseTitles, i), provider: pick(companies, i + 6).name, duration: `${2 + (i % 8)}h`, learners: 2800 + i * 433, progress: i % 4 === 0 ? 64 : 0 })),
    trendingTopics: topics,
    searchHistory: ["AI product designer", "remote platform engineering", "climate operations lead", "Series B revenue ops"],
    savedItems: ["post-1", "post-12", "job-1", "event-4"],
    bookmarks: ["article-product-velocity", "course-4", "group-8"],
    recentlyViewedProfiles: users.slice(24, 36).map(user => user.id),
  };
}


