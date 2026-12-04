import type { IncomingMessage, ServerResponse } from 'node:http';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const USERNAME = 'hirvak';
const ALLOWED_CONFIG_REPOS = new Set([
  'TransitOps',
  'Titanic-API',
  'Top-50-Indian-Companies-ML',
  'food-calories-prediction',
  'Campus-Complaint-Portal',
  'imdb-sentiment-analysis-simplernn',
]);

function buildHeaders(token?: string): Record<string, string> {
  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'hirva-portfolio-vercel',
    'X-GitHub-Api-Version': '2022-11-28',
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  return headers;
}

async function ghFetch<T>(url: string, headers: Record<string, string>): Promise<T | null> {
  try {
    const res = await fetch(url, { headers });
    if (res.status === 202 || !res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

function bucketCommitsInto12Weeks(commits: any[]): number[] {
  const buckets = Array(12).fill(0);
  const now = Date.now();
  const weekMs = 7 * 24 * 60 * 60 * 1000;

  for (const c of commits) {
    const dateStr = c?.commit?.author?.date;
    if (!dateStr) continue;
    const diff = now - new Date(dateStr).getTime();
    if (diff < 0) continue;
    const weekAgo = Math.floor(diff / weekMs);
    if (weekAgo < 12) {
      buckets[11 - weekAgo] += 1;
    }
  }
  return buckets;
}

async function fetchContributionCalendar(username: string, headers: Record<string, string>) {
  if (!headers.Authorization) return null;

  const query = `
    query($login: String!) {
      user(login: $login) {
        contributionsCollection {
          contributionCalendar {
            totalContributions
            weeks {
              contributionDays {
                date
                contributionCount
                contributionLevel
              }
            }
          }
        }
      }
    }
  `;

  try {
    const res = await fetch('https://api.github.com/graphql', {
      method: 'POST',
      headers: {
        ...headers,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ query, variables: { login: username } }),
    });
    if (!res.ok) return null;
    const json = await res.json();
    const cal = json?.data?.user?.contributionsCollection?.contributionCalendar;
    if (!cal) return null;

    const levelMap: Record<string, 0 | 1 | 2 | 3 | 4> = {
      NONE: 0,
      FIRST_QUARTILE: 1,
      SECOND_QUARTILE: 2,
      THIRD_QUARTILE: 3,
      FOURTH_QUARTILE: 4,
    };

    return {
      totalContributions: cal.totalContributions ?? 0,
      weeks: (cal.weeks || []).map((w: any) =>
        (w.contributionDays || []).map((d: any) => ({
          date: d.date,
          count: d.contributionCount ?? 0,
          level: levelMap[d.contributionLevel] ?? 0,
        }))
      ),
    };
  } catch {
    return null;
  }
}

export default async function handler(
  _req: IncomingMessage,
  res: ServerResponse & { status?: (code: number) => any; json?: (body: unknown) => any }
) {
  const token = process.env.GITHUB_TOKEN;
  const headers = buildHeaders(token);

  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 's-maxage=600, stale-while-revalidate=3600');

  try {
    const [rawRepos, prSearch, rawEvents, calendar] = await Promise.all([
      ghFetch<any[]>(
        `https://api.github.com/users/${USERNAME}/repos?sort=pushed&per_page=100`,
        headers
      ),
      ghFetch<{ items?: any[] }>(
        `https://api.github.com/search/issues?q=author:${USERNAME}+type:pr+-user:${USERNAME}&sort=updated&per_page=30`,
        headers
      ),
      ghFetch<any[]>(
        `https://api.github.com/users/${USERNAME}/events/public?per_page=30`,
        headers
      ),
      fetchContributionCalendar(USERNAME, headers),
    ]);

    if (!Array.isArray(rawRepos)) {
      throw new Error('Failed to fetch repository list from GitHub');
    }

    const eligibleRepos = rawRepos.filter((repo) => {
      if (repo.name === USERNAME) return false;
      if (ALLOWED_CONFIG_REPOS.has(repo.name)) return true;
      return !repo.fork && !repo.archived;
    });

    const repos: any[] = [];
    const CHUNK_SIZE = 3;
    for (let i = 0; i < eligibleRepos.length; i += CHUNK_SIZE) {
      const chunk = eligibleRepos.slice(i, i + CHUNK_SIZE);
      const chunkResults = await Promise.all(
        chunk.map(async (repo) => {
          const [commits, activityStats, languagesObj] = await Promise.all([
            ghFetch<any[]>(
              `https://api.github.com/repos/${USERNAME}/${encodeURIComponent(repo.name)}/commits?per_page=12`,
              headers
            ),
            ghFetch<any[]>(
              `https://api.github.com/repos/${USERNAME}/${encodeURIComponent(repo.name)}/stats/commit_activity`,
              headers
            ),
            ghFetch<Record<string, number>>(
              `https://api.github.com/repos/${USERNAME}/${encodeURIComponent(repo.name)}/languages`,
              headers
            ),
          ]);

          const latestRaw = Array.isArray(commits) && commits.length > 0 ? commits[0] : null;
          const latestCommit = latestRaw
            ? {
                sha: String(latestRaw.sha || '').slice(0, 7),
                message: String(latestRaw.commit?.message || '').split('\n')[0],
                date: latestRaw.commit?.author?.date || repo.pushed_at,
                url: latestRaw.html_url || repo.html_url,
              }
            : null;

          let commitActivity12w: number[] = [];
          if (Array.isArray(activityStats) && activityStats.length > 0) {
            commitActivity12w = activityStats.slice(-12).map((w) => Number(w?.total || 0));
          } else if (Array.isArray(commits) && commits.length > 0) {
            commitActivity12w = bucketCommitsInto12Weeks(commits);
          } else {
            commitActivity12w = Array(12).fill(0);
          }

          const languages = languagesObj
            ? Object.keys(languagesObj)
            : repo.language
            ? [repo.language]
            : [];

          return {
            name: repo.name,
            fullName: repo.full_name,
            description: repo.description || null,
            htmlUrl: repo.html_url,
            homepage: repo.homepage || null,
            topics: Array.isArray(repo.topics) ? repo.topics : [],
            languages,
            stars: Number(repo.stargazers_count || 0),
            pushedAt: repo.pushed_at,
            fork: Boolean(repo.fork),
            archived: Boolean(repo.archived),
            latestCommit,
            commitActivity12w,
          };
        })
      );
      repos.push(...chunkResults);
    }

    const prMap = new Map<number, any>();
    for (const item of prSearch?.items || []) {
      if (!prMap.has(item.id)) prMap.set(item.id, item);
    }
    const pullRequests = Array.from(prMap.values()).map((item) => {
      const repoUrl = String(item.repository_url || '').replace(
        'https://api.github.com/repos/',
        'https://github.com/'
      );
      const repoName = String(item.repository_url || '').replace(
        'https://api.github.com/repos/',
        ''
      );
      const mergedAt = item.pull_request?.merged_at || null;
      const status: 'merged' | 'open' | 'closed' = mergedAt
        ? 'merged'
        : item.state === 'open'
        ? 'open'
        : 'closed';

      return {
        id: item.id,
        number: item.number,
        repo: repoName,
        repoUrl,
        title: item.title,
        url: item.html_url,
        status,
        createdAt: item.created_at,
        mergedAt,
        updatedAt: item.updated_at,
      };
    });

    // Recent PushEvents from /events/public; supplement from repo latest commits if PushEvents is empty
    const pushEvents = Array.isArray(rawEvents)
      ? rawEvents
          .filter((ev) => ev.type === 'PushEvent')
          .flatMap((ev) => {
            const repoShort = String(ev.repo?.name || '').replace(`${USERNAME}/`, '');
            const commits = ev.payload?.commits || [];
            if (commits.length === 0) {
              return [
                {
                  repo: repoShort,
                  message: `Pushed to ${ev.payload?.ref?.replace('refs/heads/', '') || 'main'}`,
                  date: ev.created_at,
                  sha: String(ev.payload?.head || '').slice(0, 7),
                  url: `https://github.com/${ev.repo?.name}`,
                },
              ];
            }
            return commits.slice(-1).map((c: any) => ({
              repo: repoShort,
              message: String(c.message || '').split('\n')[0],
              date: ev.created_at,
              sha: String(c.sha || '').slice(0, 7),
              url: `https://github.com/${ev.repo?.name}/commit/${c.sha}`,
            }));
          })
      : [];

    const fallbackActivity = repos
      .filter((r) => r.latestCommit)
      .sort(
        (a, b) =>
          new Date(b.latestCommit!.date).getTime() -
          new Date(a.latestCommit!.date).getTime()
      )
      .slice(0, 5)
      .map((r) => ({
        repo: r.name,
        message: r.latestCommit!.message,
        date: r.latestCommit!.date,
        sha: r.latestCommit!.sha,
        url: r.latestCommit!.url || r.htmlUrl,
      }));

    const latestActivity =
      pushEvents.length > 0 ? pushEvents.slice(0, 5) : fallbackActivity;

    const payload = {
      username: USERNAME,
      fetchedAt: new Date().toISOString(),
      source: 'live',
      repos,
      pullRequests,
      latestActivity,
      calendar,
    };

    res.statusCode = 200;
    res.end(JSON.stringify(payload));
  } catch {
    try {
      const fallbackPath = resolve(process.cwd(), 'src/data/github-fallback.json');
      const rawFallback = readFileSync(fallbackPath, 'utf-8');
      res.statusCode = 200;
      res.end(rawFallback);
    } catch {
      res.statusCode = 500;
      res.end(JSON.stringify({ error: 'Unable to load GitHub data' }));
    }
  }
}
