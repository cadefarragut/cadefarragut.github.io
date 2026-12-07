// Shared, cached access to the public Codeforces API for all components on a page.
// Codeforces allows ~1 request / 2 seconds, so calls are queued and each URL is fetched once.

export type Problem = { contestId?: number; index: string; name: string; rating?: number; tags?: string[] };
export type Submission = { id: number; creationTimeSeconds: number; verdict?: string; problem: Problem };
export type UserInfo = { rank?: string; rating?: number; maxRank?: string; maxRating?: number };

const cache = new Map<string, Promise<any>>();
let queue: Promise<unknown> = Promise.resolve();
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

function api<T>(method: string, params: Record<string, string>): Promise<T> {
  const url = `https://codeforces.com/api/${method}?${new URLSearchParams(params)}`;
  if (!cache.has(url)) {
    const p = queue.then(async () => {
      const json = await (await fetch(url)).json();
      if (json.status !== "OK") throw new Error(json.comment ?? "Codeforces API error");
      return json.result as T;
    });
    queue = p.catch(() => {}).then(() => sleep(2100));
    cache.set(url, p);
  }
  return cache.get(url)!;
}

export const getSubmissions = (handle: string) => api<Submission[]>("user.status", { handle });
export const getUserInfo = (handle: string) =>
  api<UserInfo[]>("user.info", { handles: handle }).then((r) => r[0]);

export const problemKey = (p: Problem) => `${p.contestId ?? "?"}-${p.index}`;

/** Fake data so the charts render before a handle is set (same data for every chart). */
let demo: Submission[] | undefined;
export const demoSubmissions = () => (demo ??= makeDemo());

function makeDemo(): Submission[] {
  const out: Submission[] = [];
  const now = Date.now(), DAY = 86400000;
  let id = 0;
  for (let i = 0; i < 365; i++) {
    if (Math.random() < 0.6) continue;
    const n = Math.floor(Math.random() ** 2 * 6) + 1;
    for (let j = 0; j < n; j++) {
      const rating = 800 + 100 * Math.min(12, Math.floor(Math.random() * (3 + (365 - i) / 40)));
      out.push({
        id: id++,
        creationTimeSeconds: (now - i * DAY) / 1000,
        verdict: Math.random() < 0.6 ? "OK" : "WRONG_ANSWER",
        problem: { contestId: 1000 + id, index: "A", name: `Demo problem ${id}`, rating },
      });
    }
  }
  return out;
}
