import { useEffect, useState } from 'react';
import { START, WEEKS, PHASES } from './data.js';
import { BLOCKS, PLANS } from './blocks.js';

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

/** Danh sách khối của buổi i, đã gắn nhiệm vụ + ví dụ của đúng ngày đó. */
export function planFor(i) {
  const wn = Math.floor(i / 7) + 1, d = i % 7;
  const week = WEEKS[wn - 1], ph = phaseOf(wn), [k3, k4] = week.days[d];
  const key = week.phase === 4 ? 'p4' : d === 6 ? 'sun' : week.phase <= 2 ? 'a' : 'b';
  return PLANS[key].map((id) => {
    const b = { id, ...BLOCKS[id] };
    if (id === 'listen' || id === 'listen3') b.task = ph.listen;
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
