export interface CommitSummary {
  sha: string;
  message: string;
  date: string;
  url?: string;
}

export interface RepoItem {
  name: string;
  fullName: string;
  description: string | null;
  htmlUrl: string;
  homepage: string | null;
  topics: string[];
  languages: string[];
  stars: number;
  pushedAt: string;
  fork: boolean;
  archived: boolean;
  latestCommit: CommitSummary | null;
  commitActivity12w: number[];
}

export interface PullRequestItem {
  id: number;
  number: number;
  repo: string;
  repoUrl: string;
  title: string;
  url: string;
  status: 'merged' | 'open' | 'closed';
  createdAt: string;
  mergedAt: string | null;
  updatedAt: string;
}

export interface ActivityItem {
  repo: string;
  message: string;
  date: string;
  sha: string;
  url: string;
}

export interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export interface ContributionCalendar {
  totalContributions: number;
  weeks: ContributionDay[][];
}

export interface GitHubPayload {
  username: string;
  fetchedAt: string;
  source: 'live' | 'fallback';
  repos: RepoItem[];
  pullRequests: PullRequestItem[];
  latestActivity: ActivityItem[];
  calendar: ContributionCalendar | null;
}
