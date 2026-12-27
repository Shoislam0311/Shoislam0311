#!/usr/bin/env node
// Generates assets/generated/stats.svg — the profile stat card, no third-party service.
// Run locally with: GITHUB_TOKEN=$(gh auth token) node scripts/stats.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const LOGIN = process.env.GH_LOGIN || 'Shoislam0311';
const TOKEN = process.env.GITHUB_TOKEN || process.env.GH_TOKEN || '';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, 'assets/generated/stats.svg');

const INK = '#0B0A0C';
const PAPER = '#F2F2F0';
const MUTED = '#8B8694';
const LINE = '#241C28';
const RED = '#FF4D57';
const VIOLET = '#A78BFA';
const LEVELS = ['#26202C', '#3A2A5E', '#5B41A8', '#8B6BE8', '#C4B5FD'];

const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'showaib-stats', ...(TOKEN ? { Authorization: `Bearer ${TOKEN}` } : {}) };

async function json(url, init) {
  const res = await fetch(url, { ...init, headers: { ...headers, ...init?.headers } });
  if (!res.ok) throw new Error(`${res.status} ${url}: ${(await res.text()).slice(0, 200)}`);
  return res.json();
}

const query = `query($login:String!){
  user(login:$login){
    contributionsCollection{ contributionCalendar{ weeks{ contributionDays{ date contributionCount } } } }
    repositories(first:100, ownerAffiliations:[OWNER, ORGANIZATION_MEMBER], isFork:false, privacy:PUBLIC){
      nodes{ stargazerCount }
    }
  }
}`;
const graph = await json('https://api.github.com/graphql', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ query, variables: { login: LOGIN } }),
});
if (graph.errors) throw new Error(JSON.stringify(graph.errors));

const weeks = graph.data.user.contributionsCollection.contributionCalendar.weeks;
const days = weeks.flatMap((w) => w.contributionDays);
if (days.length < 300) throw new Error(`suspicious contribution calendar: ${days.length} days`);

const total = days.reduce((sum, d) => sum + d.contributionCount, 0);
let i = days.length - 1;
if (days[i].contributionCount === 0) i--; // today may still be empty
let current = 0;
while (i >= 0 && days[i].contributionCount > 0) { current++; i--; }
let longest = 0;
let run = 0;
for (const d of days) { run = d.contributionCount > 0 ? run + 1 : 0; longest = Math.max(longest, run); }

const repos = graph.data.user.repositories.nodes;
const stars = repos.reduce((sum, r) => sum + r.stargazerCount, 0);

const font = (file, weight) => {
  try {
    const b64 = readFileSync(join(root, 'assets/fonts', file)).toString('base64');
    return `@font-face{font-family:'JBM';font-style:normal;font-weight:${weight};src:url(data:font/woff2;base64,${b64}) format('woff2')}`;
  } catch { return ''; }
};
const FACE = font('jetbrains-mono-regular.woff2', 500) + font('jetbrains-mono-bold.woff2', 700);

const num = (n) => (n >= 1000 ? `${(n / 1000).toFixed(1).replace(/\.0$/, '')}k` : String(n));
const stamp = new Intl.DateTimeFormat('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }).format(new Date()).toUpperCase();

// 53 columns of 7 days, laid out by weekday so the strip reads like a calendar
const CELL = 12.6, STEP = 15, X0 = 54, Y0 = 198;
const cells = weeks.map((week, wi) =>
  week.contributionDays.map((day) => {
    const dow = new Date(`${day.date}T00:00:00Z`).getUTCDay();
    const level = day.contributionCount === 0 ? 0 : Math.min(4, 1 + Math.floor(Math.log2(day.contributionCount)));
    return `<rect x="${(X0 + wi * STEP).toFixed(1)}" y="${Y0 + dow * STEP}" width="${CELL}" height="${CELL}" rx="2.6" fill="${LEVELS[level]}"/>`;
  }).join(''),
).join('');

const tiles = [
  { value: num(total), label: 'CONTRIBUTIONS / 365D', fill: PAPER },
  { value: String(current), label: 'CURRENT STREAK', fill: RED },
  { value: String(longest), label: 'LONGEST STREAK', fill: VIOLET },
  { value: num(stars), label: 'STARS EARNED', fill: PAPER },
];

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 320" width="900" height="320" role="img" aria-labelledby="t d">
  <title id="t">GitHub stats — ${total} contributions, ${current} day streak, ${stars} stars</title>
  <desc id="d">An ink card: contributions in the last 365 days, current and longest streak, stars earned, and a one year contribution heatmap.</desc>
  <defs>
    <style>${FACE}text{font-family:'JBM',ui-monospace,SFMono-Regular,Menlo,monospace}</style>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${INK}"/>
      <stop offset="1" stop-color="#170A0E"/>
    </linearGradient>
  </defs>
  <rect x="1" y="1" width="898" height="318" rx="22" fill="url(#bg)" stroke="${LINE}" stroke-width="2"/>
  <text x="36" y="38" font-size="11" letter-spacing="2.4" fill="${MUTED}">SHOWAIB / GITHUB</text>
  <text x="864" y="38" font-size="11" letter-spacing="2.4" fill="${MUTED}" text-anchor="end">UPDATED ${stamp}</text>
  <path d="M36 56H864" stroke="${LINE}" stroke-width="2"/>
  ${tiles.map((tile, n) => `<text x="${36 + n * 210}" y="112" font-size="38" font-weight="700" fill="${tile.fill}">${tile.value}</text>
  <text x="${36 + n * 210}" y="136" font-size="10.5" letter-spacing="2.2" fill="${MUTED}">${tile.label}</text>`).join('\n  ')}
  <path d="M36 164H864" stroke="${LINE}" stroke-width="2"/>
  <text x="36" y="190" font-size="10.5" letter-spacing="2.2" fill="${MUTED}">THE LAST 365 DAYS</text>
  ${LEVELS.map((c, n) => `<rect x="${738 + n * 14}" y="181" width="10" height="10" rx="2" fill="${c}"/>`).join('')}
  <text x="700" y="190" font-size="9.5" letter-spacing="1.6" fill="${MUTED}">LESS</text>
  <text x="820" y="190" font-size="9.5" letter-spacing="1.6" fill="${MUTED}">MORE</text>
  ${cells}
</svg>
`;

mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, svg);
console.log(`stats.svg written — ${total} contributions, ${current}/${longest} streak, ${stars} stars across ${repos.length} repos`);
