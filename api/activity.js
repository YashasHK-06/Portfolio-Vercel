const githubUrl = 'https://github.com/users/YashasHK-06/contributions';
const leetcodeUrl = 'https://leetcode.com/graphql';
const query = 'query { matchedUser(username:"Yashas_H_K") { userCalendar { submissionCalendar totalActiveDays streak } submitStatsGlobal { acSubmissionNum { difficulty count } } } allQuestionsCount { difficulty count } }';
const headers = { 'User-Agent': 'PortfolioActivity/1.0', Accept: 'text/html,application/json' };
const iso = date => date.toISOString().slice(0,10);
const attr = (tag, key) => tag.match(new RegExp('\\b' + key + '=["\\\']([^"\\\']+)["\\\']', 'i'))?.[1];

async function githubActivity() {
  const response = await fetch(githubUrl, { headers, signal: AbortSignal.timeout(8000) });
  if (!response.ok) throw new Error('GitHub unavailable');
  const html = await response.text();
  const tips = new Map();
  for (const match of html.matchAll(/<tool-tip\b([^>]*)>([\s\S]*?)<\/tool-tip>/gi)) {
    const id = attr(match[1], 'for');
    const text = match[2].replace(/<[^>]+>/g, '').trim();
    const count = /^No contributions?/i.test(text) ? 0 : Number(text.match(/^([\d,]+)\s+contributions?/i)?.[1]?.replace(/,/g,''));
    if (id && Number.isFinite(count)) tips.set(id, count);
  }
  const days = {};
  for (const match of html.matchAll(/<td\b[^>]*\bdata-date=["'][^"']+["'][^>]*>/gi)) {
    const date = attr(match[0], 'data-date');
    const id = attr(match[0], 'id');
    const level = Number(attr(match[0], 'data-level'));
    if (date && tips.has(id) && Number.isFinite(level)) days[date] = { count: tips.get(id), level };
  }
  const dates = Object.keys(days).sort();
  if (dates.length < 350) throw new Error('GitHub calendar incomplete');
  return { days, from: dates[0], to: dates.at(-1), updatedAt: new Date().toISOString() };
}

async function leetcodeActivity() {
  const url = leetcodeUrl + '?query=' + encodeURIComponent(query);
  const response = await fetch(url, { headers: { ...headers, Accept: 'application/json' }, signal: AbortSignal.timeout(8000) });
  if (!response.ok) throw new Error('LeetCode unavailable');
  const result = (await response.json()).data;
  const data = result?.matchedUser?.userCalendar;
  const solved = {};
  for (const difficulty of ['All','Easy','Medium','Hard']) {
    const count = result?.matchedUser?.submitStatsGlobal?.acSubmissionNum?.find(x => x.difficulty === difficulty)?.count;
    const total = result?.allQuestionsCount?.find(x => x.difficulty === difficulty)?.count;
    if (Number.isInteger(count) && Number.isInteger(total) && count >= 0 && total >= count) solved[difficulty] = { count, total };
  }
  if (typeof data?.submissionCalendar !== 'string') throw new Error('LeetCode calendar unavailable');
  const raw = JSON.parse(data.submissionCalendar);
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) throw new Error('Invalid calendar');
  const today = new Date();
  const start = new Date(today);
  start.setUTCDate(start.getUTCDate() - 364);
  const days = {};
  for (const [timestamp, count] of Object.entries(raw)) {
    const d = new Date(Number(timestamp) * 1000);
    if (!Number.isFinite(d.getTime()) || !Number.isInteger(count) || count < 0) continue;
    days[iso(d)] = { count, level: count === 0 ? 0 : count < 3 ? 1 : count < 6 ? 2 : count < 10 ? 3 : 4 };
  }
  return { days, from: iso(start), to: iso(today), updatedAt: today.toISOString(), sparse: true, solved: Object.keys(solved).length === 4 ? solved : null };
}

export default async function handler(req, res) {
  if (req.method !== 'GET') { res.setHeader('Allow', 'GET'); return res.status(405).json({error:'Method not allowed'}); }
  const results = await Promise.allSettled([githubActivity(), leetcodeActivity()]);
  const payload = { github: results[0].status === 'fulfilled' ? results[0].value : null, leetcode: results[1].status === 'fulfilled' ? results[1].value : null };
  const complete = Boolean(payload.github && payload.leetcode);
  res.setHeader('Cache-Control', complete ? 'public, s-maxage=300, stale-while-revalidate=300' : 'public, s-maxage=60');
  return res.status(payload.github || payload.leetcode ? 200 : 503).json(payload);
}
