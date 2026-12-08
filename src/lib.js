import { useEffect, useState } from 'react';
import { START, WEEKS, PHASES } from './data.js';
import { BLOCKS, PLANS } from './blocks.js';
import { LESSONS } from './lessons.js';
import { linesOf } from './talk.js';
import { PARAS } from './paragraphs.js';

export const TOTAL = WEEKS.length * 7;
export const DAY_FULL = ['Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy', 'Chủ nhật'];

const [sy, sm, sd] = START.split('-').map(Number);
export const dateOf = (i) => new Date(sy, sm - 1, sd + i);
export const dm = (d) => `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}`;
export const fmt = (d) => `${dm(d)}/${d.getFullYear()}`;
export const todayIdx = () => { const t = new Date(); t.setHours(0, 0, 0, 0); return Math.round((t - dateOf(0)) / 864e5); };
export const phaseOf = (wn) => PHASES.find((p) => wn >= p.weeks[0] && wn <= p.weeks[1]);
export const isTestDay = (wn, d) => d === 6 && wn <= 16;
export const doneCount = (s) => Object.values(s.done).filter(Boolean).length;

export function streak(s) {
  let i = Math.min(todayIdx(), TOTAL - 1), n = 0;
  if (i >= 0 && !s.done[i]) i--;
  while (i >= 0 && s.done[i]) { n++; i--; }
  return n;
}

/* ---------- điểm Chủ nhật ---------- */
export const CRIT = [['a', 'Trôi chảy'], ['b', 'Ngữ pháp'], ['c', 'Từ vựng'], ['d', 'Rõ ý']];
const has = (v) => v !== '' && v != null;
export const totalOf = (s) => (s && CRIT.every(([k]) => has(s[k])) ? CRIT.reduce((x, [k]) => x + Number(s[k]), 0) : null);

/* ---------- ví dụ ngữ pháp lấy từ nội dung của ngày ---------- */
const VN = /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i;
export function parseGrammar(k3) {
  let title = k3, ex = [];
  const p = k3.match(/\(([^)]+)\)/);
  if (p) { ex = p[1].split(' / '); title = k3.replace(p[0], '').replace(/\s+→/, ' →').trim(); }
  else {
    const i = k3.indexOf(': ');
    if (i > 0) { const rest = k3.slice(i + 2); ex = rest.includes(' / ') ? rest.split(' / ') : rest.split(', '); title = k3.slice(0, i); }
  }
  ex = ex.map((s) => s.trim()).filter((s) => s && !VN.test(s));
  if (!ex.length) title = k3;
  return { title, ex };
}

/* ---------- từ vựng + câu mẫu của buổi ---------- */
/** 'en = vi' → [en, vi, laCâuKịchBản] (câu kịch bản bắt đầu bằng '* ') */
const pair = (x) => { const star = x.startsWith('* '); if (star) x = x.slice(2); const k = x.indexOf(' = '); return [x.slice(0, k), x.slice(k + 3), star]; };
const own = (wn, d) => { const e = LESSONS[wn]?.[d]; return e && !e.r && !e.t ? e : null; };
const range = (ws) => (ws.length > 2 && ws.every((w, k) => k === 0 || w === ws[k - 1] + 1) ? `${ws[0]}–${ws[ws.length - 1]}` : ws.join(' và '));
/** Đoạn văn mẫu của buổi (tuần wn, thứ d): { en, vi, q?, day } hoặc null */
const paraOf = (wn, d) => (PARAS[`${wn}-${d}`] ? { ...PARAS[`${wn}-${d}`], day: d } : null);
/** { kind: 'new' | 'review' | 'talk', title, v: [[en, vi, star]], s: [[en, vi, star]], p: [đoạn văn mẫu] } hoặc null */
export function lessonFor(i) {
  const wn = Math.floor(i / 7) + 1, d = i % 7, e = LESSONS[wn]?.[d];
  if (e?.t) return { kind: 'talk', title: `Ôn kịch bản Phần ${range(e.t)}`, v: [], s: e.t.flatMap(linesOf).map(([en, vi]) => [en, vi, true]) };
  if (e && !e.r) return { kind: 'new', title: 'Học hôm nay', v: e.v.map(pair), s: e.s.map(pair), p: [paraOf(wn, d)].filter(Boolean) };
  if (e?.r) {
    const s = e.r.flatMap((w) => [0, 1, 2, 3, 4, 5].flatMap((x) => own(w, x)?.s || []));
    return { kind: 'review', title: `Ôn câu mẫu tuần ${e.r.join(' và ')}`, v: [], s: s.map(pair) };
  }
  if (d >= 5) {
    const days = [...Array(d).keys()].map((x) => own(wn, x)).filter(Boolean);
    if (days.length) return { kind: 'review', title: 'Ôn lại cả tuần', v: days.flatMap((x) => x.v).map(pair), s: days.flatMap((x) => x.s).map(pair),
      p: [...Array(d).keys()].filter((x) => own(wn, x)).map((x) => paraOf(wn, x)).filter(Boolean) };
  }
  return null;
}

/** File nhập Anki: mặt trước = tiếng Việt + gợi ý chữ đầu, mặt sau = tiếng Anh. */
const hint = (en) => {
  const w = en.split(/\s+/).filter((x) => /\w/.test(x));
  return w.length <= 3 ? w.map((x) => x[0] + '…').join(' ') : `${w[0]} ${w.slice(1, 3).map((x) => x[0] + '…').join(' ')}`;
};
export const ankiText = (lesson) => ['#separator:tab', '#html:false', '#deck:Conference English', '#columns:Front;Back',
  ...[...lesson.v, ...lesson.s].map(([en, vi]) => `${vi} (${hint(en)})\t${en}`.replace(/\n/g, ' '))].join('\n');

const LISTEN_LINKS = [
  [4, 'https://www.bbc.co.uk/learningenglish/english/features/6-minute-english', 'Mở 6 Minute English'],
  [6, 'https://www.youtube.com/results?search_query=three+minute+thesis+final', 'Mở video 3MT'],
  [9, 'https://www.ted.com/talks?sort=popular&topics%5B%5D=science', 'Mở TED Talks'],
];

/** Danh sách khối của buổi i, đã gắn nhiệm vụ + ví dụ của đúng ngày đó. */
export function planFor(i) {
  const wn = Math.floor(i / 7) + 1, d = i % 7;
  const week = WEEKS[wn - 1], ph = phaseOf(wn), [k3, k4] = week.days[d];
  const key = week.phase === 4 ? 'p4' : d === 6 ? 'sun' : week.phase <= 2 ? 'a' : 'b';
  const lesson = lessonFor(i);
  return PLANS[key].map((id) => {
    const b = { id, ...BLOCKS[id] };
    if (id === 'listen' || id === 'listen3') {
      b.task = ph.listen;
      const l = LISTEN_LINKS.find(([w]) => wn <= w);
      if (l) b.link = [l[1], l[2]];
    }
    if (lesson?.kind === 'new' && ['speak', 'practice', 'rehearse'].includes(id)) b.use = lesson.v.map(([en]) => en);
    if (id === 'grammar') { const g = parseGrammar(k3); b.task = g.title; if (g.ex.length) b.example = { type: 'list', items: g.ex }; }
    if (['speak', 'practice', 'sunTest', 'rehearse'].includes(id)) b.task = k4;
    if (id === 'script') b.task = k3;
    return b;
  });
}

/* ---------- hash router ---------- */
export function useRoute() {
  const [h, setH] = useState(location.hash);
  useEffect(() => {
    const f = () => { setH(location.hash); window.scrollTo(0, 0); };
    window.addEventListener('hashchange', f);
    return () => window.removeEventListener('hashchange', f);
  }, []);
  return h.replace(/^#\/?/, '');
}
export const go = (path) => { location.hash = '#/' + path; };
