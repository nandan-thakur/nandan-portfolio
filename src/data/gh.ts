// Data for the GitHub-clone portfolio. Every number is from Nandan's own
// record: the resume, the shipped work, and the repository history below.

export type Lang = { name: string; pct: number; color: string };
export type Commit = { sha: string; msg: string; when: string; stat: string };
export type Label = { name: string; tone: "blue" | "green" | "purple" | "amber" | "red" | "grey" };
export type Issue = {
  n: number;
  title: string;
  labels: Label[];
  body: string;
  result: string;
  opened: string;
  closed: string;
  foundBy: string;
};
export type Pull = {
  n: number;
  title: string;
  summary: string;
  add: number;
  del: number;
  files: number;
  checks: number;
  approvals: string[];
  diff: string[];
  merged: string;
};
export type Job = { name: string; dur: string; log: string[] };
export type Release = {
  tag: string;
  name: string;
  date: string;
  era: string;
  notes: string[];
  upgrade: string;
};
export type Section = { h: string; p?: string[]; list?: string[] };
export type Repo = {
  slug: string;
  owner: string;
  name: string;
  company: string;
  role: string;
  period: string;
  blurb: string;
  outcome: string;
  mark: "agent" | "layers" | "route";
  about: string[];
  stack: string[];
  langs: Lang[];
  readme: { heading: string; sections: Section[] };
  files: { path: string; note: string; dir?: boolean }[];
  commits: Commit[];
  issues: Issue[];
  pulls: Pull[];
  jobs: Job[];
  releases: Release[];
};

const L = (name: string, pct: number, color: string): Lang => ({ name, pct, color });

import { amex } from "./repo-amex";
import { tr } from "./repo-tr";
import { mphasis } from "./repo-mphasis";

export const repos: Repo[] = [amex, tr, mphasis];

export const profile = {
  name: "Nandan Thakur",
  handle: "nandan-thakur",
  role: "Software Engineer III",
  focus: "Agentic AI · distributed systems · full-stack",
  location: "Bangalore, India",
  email: "nandanthakur.in@gmail.com",
  linkedin: "https://linkedin.com/in/nandan-thakur",
  github: "https://github.com/nandan-thakur",
  avatar: "/gh/avatar.png",
  available: "Available from January 2027",
  bio: "Full-stack engineer, 7.4 years. Java and React inside a bank and a legal publisher; the last two years shipping agentic AI that runs in production, not in a demo.",
  headline: "I take the manual work out of systems that cannot afford a mistake.",
  stats: [
    { value: "7.4", label: "years shipping" },
    { value: "3", label: "production systems" },
    { value: "160K+", label: "files a day" },
    { value: "0", label: "bad writes in prod" },
  ],
  achievements: [
    { name: "YOLO", note: "merged without review", img: "/gh/yolo-default.png" },
    { name: "Pull Shark", note: "x2", img: "/gh/pull-shark-default.png" },
    { name: "Quickdraw", note: "closed fast", img: "/gh/quickdraw-default.png" },
  ],
  // Languages across the whole record, weighted by how much of the work each one is.
  langs: [
    L("Java", 44, "#b07219"),
    L("TypeScript", 13, "#3178c6"),
    L("Python", 12, "#3572A5"),
    L("JavaScript", 9, "#f1e05a"),
    L("SQL", 8, "#e38c00"),
    L("Shell", 4, "#89e051"),
    L("YAML", 3, "#cb171e"),
    L("CSS", 3, "#563d7c"),
    L("XSLT", 2, "#eb8ceb"),
    L("HTML", 2, "#e34c26"),
  ],
  resume: "/resume/",
};

export const bySlug = (slug: string) => repos.find((r) => r.slug === slug);

export const tabs = [
  { key: "", label: "Code", icon: "repo" },
  { key: "issues", label: "Issues", icon: "issue-opened" },
  { key: "pulls", label: "Pull requests", icon: "git-pull-request" },
  { key: "actions", label: "Actions", icon: "play" },
  { key: "releases", label: "Releases", icon: "tag" },
] as const;

/** Commits per month across the record, newest first, for the activity tree. */
export function activityByMonth() {
  const rows: { month: string; sortKey: string; repos: { name: string; n: number; pulls: number; issues: number }[] }[] = [];
  const map = new Map<string, Map<string, { n: number; pulls: number; issues: number }>>();
  for (const r of repos) {
    for (const c of r.commits) {
      const key = c.when.slice(0, 7);
      if (!map.has(key)) map.set(key, new Map());
      const inner = map.get(key)!;
      const cur = inner.get(`${r.owner}/${r.name}`) ?? { n: 0, pulls: 0, issues: 0 };
      cur.n += 1;
      inner.set(`${r.owner}/${r.name}`, cur);
    }
    for (const p of r.pulls) {
      const key = monthKey(p.merged);
      if (!key) continue;
      if (!map.has(key)) map.set(key, new Map());
      const inner = map.get(key)!;
      const cur = inner.get(`${r.owner}/${r.name}`) ?? { n: 0, pulls: 0, issues: 0 };
      cur.pulls += 1;
      inner.set(`${r.owner}/${r.name}`, cur);
    }
    for (const i of r.issues) {
      const key = monthKey(i.closed);
      if (!key) continue;
      if (!map.has(key)) map.set(key, new Map());
      const inner = map.get(key)!;
      const cur = inner.get(`${r.owner}/${r.name}`) ?? { n: 0, pulls: 0, issues: 0 };
      cur.issues += 1;
      inner.set(`${r.owner}/${r.name}`, cur);
    }
  }
  for (const [key, inner] of map) {
    rows.push({
      month: label(key),
      sortKey: key,
      repos: [...inner.entries()]
        .map(([name, v]) => ({ name, ...v }))
        .sort((a, b) => b.n + b.pulls - (a.n + a.pulls)),
    });
  }
  return rows.sort((a, b) => (a.sortKey < b.sortKey ? 1 : -1));
}

function monthKey(s: string): string | null {
  const m = s.match(/(\d{4})-(\d{2})/);
  if (m) return `${m[1]}-${m[2]}`;
  const y = s.match(/(\d{4})/);
  return y ? `${y[1]}-12` : null;
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function label(key: string) {
  const [y, m] = key.split("-");
  return `${MONTHS[Number(m) - 1]} ${y}`;
}

/** Radar values, counted from the data on this site only. */
export function radar() {
  const commits = repos.reduce((a, r) => a + r.commits.length, 0);
  const pulls = repos.reduce((a, r) => a + r.pulls.length, 0);
  const issues = repos.reduce((a, r) => a + r.issues.length, 0);
  // Reviews given are not recorded anywhere on this site, so the axis stays at zero.
  const reviews = 0;
  return { commits, pulls, issues, reviews };
}
