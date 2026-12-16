// Bug Squash: turns my GitHub contribution graph into an animated SVG.
// A little debugger bot sweeps through the year, squashes the bug sitting on
// every day I coded, and the day lights up green.
//
// Usage:
//   GITHUB_TOKEN=... node scripts/bug-squash.mjs <username> <output.svg>
//   node scripts/bug-squash.mjs --sample <output.svg>   (offline preview)

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const CELL = 12;
const GAP = 3;
const LEFT = 30;
const TOP = 70;
const STEP = 0.16; // seconds the bot spends on each week column
const PAUSE = 3; // seconds to show the finished board before looping
const COLORS = ["#161b22", "#0e4429", "#006d32", "#26a641", "#39d353"];
const LEVELS = {
  NONE: 0,
  FIRST_QUARTILE: 1,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
  FOURTH_QUARTILE: 4,
};

async function fetchCalendar(login, token) {
  const query = `query($login: String!) {
    user(login: $login) {
      contributionsCollection {
        contributionCalendar {
          totalContributions
          weeks { contributionDays { contributionCount contributionLevel weekday } }
        }
      }
    }
  }`;
  const res = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: { Authorization: `bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({ query, variables: { login } }),
  });
  if (!res.ok) throw new Error(`GitHub API returned ${res.status}`);
  const json = await res.json();
  if (json.errors) throw new Error(json.errors.map((e) => e.message).join("; "));
  const cal = json.data.user.contributionsCollection.contributionCalendar;
  return {
    total: cal.totalContributions,
    weeks: cal.weeks.map((w) =>
      w.contributionDays.map((d) => ({
        count: d.contributionCount,
        level: LEVELS[d.contributionLevel] ?? 0,
        weekday: d.weekday,
      })),
    ),
  };
}

function sampleCalendar() {
  let seed = 7;
  const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const weeks = Array.from({ length: 53 }, () =>
    Array.from({ length: 7 }, (_, weekday) => {
      const count = rand() < 0.45 ? 0 : Math.ceil(rand() * 12);
      return { count, level: count === 0 ? 0 : Math.min(4, Math.ceil(count / 3)), weekday };
    }),
  );
  const total = weeks.flat().reduce((sum, d) => sum + d.count, 0);
  return { total, weeks };
}

function bug(x, y) {
  const cx = x + CELL / 2;
  const cy = y + CELL / 2;
  return `<g class="bug" fill="#f85149" stroke="#f85149" stroke-width="1">` +
    `<ellipse cx="${cx}" cy="${cy + 0.5}" rx="3" ry="3.6"/>` +
    `<circle cx="${cx}" cy="${cy - 3.6}" r="1.6"/>` +
    `<path d="M${cx - 3} ${cy - 1}h-2M${cx + 3} ${cy - 1}h2M${cx - 3} ${cy + 2}h-2M${cx + 3} ${cy + 2}h2" fill="none"/>` +
    `</g>`;
}

function render({ total, weeks }) {
  const cols = weeks.length;
  const sweep = cols * STEP;
  const dur = +(sweep + PAUSE + 1).toFixed(2);
  const width = LEFT * 2 + cols * (CELL + GAP);
  const height = TOP + 7 * (CELL + GAP) + 46;
  const bugs = weeks.flat().filter((d) => d.count > 0).length;
  const pct = (t) => +((t / dur) * 100).toFixed(3);

  const css = [];
  const cells = [];
  weeks.forEach((days, col) => {
    const hit = 0.5 + col * STEP; // when the bot reaches this column
    const on = pct(hit);
    const off = pct(sweep + PAUSE + 0.5);
    css.push(
      `.c${col}{animation:c${col} ${dur}s linear infinite}` +
        `@keyframes c${col}{0%,${on}%{fill:${COLORS[0]}}${Math.min(on + 0.4, 99)}%,${off}%{fill:var(--f)}100%{fill:${COLORS[0]}}}` +
        `.b${col}{animation:b${col} ${dur}s linear infinite}` +
        `@keyframes b${col}{0%,${on}%{opacity:1;transform:scale(1)}${Math.min(on + 0.6, 99)}%{opacity:0;transform:scale(1.8)}${off}%{opacity:0}100%{opacity:1}}`,
    );
    days.forEach((d) => {
      const x = LEFT + col * (CELL + GAP);
      const y = TOP + d.weekday * (CELL + GAP);
      if (d.count > 0) {
        cells.push(`<rect class="c${col}" style="--f:${COLORS[d.level]}" x="${x}" y="${y}" width="${CELL}" height="${CELL}" rx="2.5" fill="${COLORS[0]}"/>`);
        cells.push(`<g class="b${col}" style="transform-box:fill-box;transform-origin:center">${bug(x, y)}</g>`);
      } else {
        cells.push(`<rect x="${x}" y="${y}" width="${CELL}" height="${CELL}" rx="2.5" fill="${COLORS[0]}"/>`);
      }
    });
  });

  const botStart = LEFT - CELL - 4;
  const botEnd = LEFT + (cols - 1) * (CELL + GAP);
  const botY = TOP - 30;
  const endPct = pct(0.5 + sweep);
  const donePct = pct(0.5 + sweep + 0.2);

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-labelledby="t d">
<title id="t">Bug Squash: my contribution graph as a game</title>
<desc id="d">A debugger bot sweeps through the last year and squashes a bug on each of ${bugs} days with contributions, turning them green. ${total} contributions in total.</desc>
<style>
text{font-family:"Courier New",Consolas,monospace;fill:#e6edf3}
.dim{fill:#8b949e}
.bot{animation:bot ${dur}s linear infinite}
@keyframes bot{0%{transform:translateX(${botStart}px)}${pct(0.5)}%{transform:translateX(${LEFT}px)}${endPct}%{transform:translateX(${botEnd}px)}${pct(sweep + PAUSE + 0.5)}%{transform:translateX(${botEnd}px)}100%{transform:translateX(${botStart}px)}}
.beam{animation:beam .32s steps(2) infinite}
@keyframes beam{50%{opacity:.25}}
.done{opacity:0;animation:done ${dur}s linear infinite}
@keyframes done{0%,${endPct}%{opacity:0}${donePct}%,${pct(sweep + PAUSE + 0.5)}%{opacity:1}100%{opacity:0}}
.hunt{animation:hunt ${dur}s linear infinite}
@keyframes hunt{0%,${endPct}%{opacity:1}${donePct}%,${pct(sweep + PAUSE + 0.5)}%{opacity:0}100%{opacity:1}}
${css.join("\n")}
</style>
<rect width="${width}" height="${height}" rx="12" fill="#0d1117" stroke="#30363d"/>
<text x="${LEFT}" y="24" font-size="14" font-weight="700" style="fill:#f85149">BUG SQUASH</text>
<text x="${width - LEFT}" y="24" font-size="12" text-anchor="end" class="dim">a debugger bot sweeps my contribution graph</text>
<g transform="translate(0,${botY})"><g class="bot">
  <rect x="0" y="4" width="${CELL}" height="10" rx="2" fill="#58a6ff"/>
  <rect x="2" y="7" width="3" height="3" fill="#0d1117"/><rect x="7" y="7" width="3" height="3" fill="#0d1117"/>
  <rect x="5" y="0" width="2" height="4" fill="#58a6ff"/><circle cx="6" cy="0" r="1.6" fill="#d29922"/>
  <rect class="beam" x="3" y="15" width="6" height="${TOP - botY - 15}" fill="#58a6ff" opacity=".55"/>
</g></g>
${cells.join("\n")}
<text x="${LEFT}" y="${height - 18}" font-size="13" class="hunt">debugging my year... ${bugs} bugs to squash</text>
<text x="${LEFT}" y="${height - 18}" font-size="13" class="done" style="fill:#3fb950">all ${bugs} bugs squashed · ${total} contributions in the last year</text>
<text x="${width - LEFT}" y="${height - 18}" font-size="11" text-anchor="end" class="dim">bug-squash.mjs</text>
</svg>
`;
}

const [arg, out = "assets/bug-squash.svg"] = process.argv.slice(2);
const data = arg === "--sample"
  ? sampleCalendar()
  : await fetchCalendar(arg, process.env.GITHUB_TOKEN);
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, render(data));
console.log(`Wrote ${out}: ${data.total} contributions`);
