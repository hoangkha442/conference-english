import { useEffect, useState } from 'react';
import { WEEKS } from './data.js';
import { LESSONS } from './lessons.js';
import { linesOf } from './talk.js';
import { PARAS } from './paragraphs.js';

export const TOTAL = WEEKS.length * 7;
export const doneCount = (s) => Object.entries(s.done).filter(([key, value]) => Number.isInteger(+key) && +key >= 0 && +key < TOTAL && value).length;
export const CRIT = [['a', 'Trôi chảy'], ['b', 'Ngữ pháp'], ['c', 'Từ vựng'], ['d', 'Rõ ý']];
const validScore = (value) => value !== '' && value != null && Number.isFinite(Number(value)) && +value >= 1 && +value <= 5;
export const totalOf = (scores) => scores && CRIT.every(([key]) => validScore(scores[key])) ? CRIT.reduce((sum, [key]) => sum + Number(scores[key]), 0) : null;

const pair = (text) => {
  const star = text.startsWith('* ');
  const value = text.replace(/^\* /, '');
  const index = value.indexOf(' = ');
  return [value.slice(0, index), value.slice(index + 3), star];
};
const own = (week, day) => {
  const lesson = LESSONS[week]?.[day];
  return lesson && !lesson.r && !lesson.t ? lesson : null;
};
const paraOf = (week, day) => PARAS[`${week}-${day}`] ? { ...PARAS[`${week}-${day}`], day } : null;
export function lessonFor(i) {
  const week = Math.floor(i / 7) + 1, day = i % 7, lesson = LESSONS[week]?.[day];
  if (lesson?.t) return { kind: 'talk', title: `Ôn bài nói phần ${lesson.t.join(', ')}`, v: [], s: lesson.t.flatMap(linesOf).map(([en, vi]) => [en, vi, true]) };
  if (lesson && !lesson.r) return { kind: 'new', title: 'Học hôm nay', v: lesson.v.map(pair), s: lesson.s.map(pair), p: [paraOf(week, day)].filter(Boolean) };
  if (lesson?.r) return { kind: 'review', title: `Ôn câu mẫu tuần ${lesson.r.join(', ')}`, v: [], s: lesson.r.flatMap((w) => Array.from({ length: 6 }, (_, d) => own(w, d)?.s || []).flat()).map(pair) };
  if (day >= 5) {
    const days = Array.from({ length: day }, (_, d) => own(week, d)).filter(Boolean);
    if (days.length) return { kind: 'review', title: 'Ôn lại cả tuần', v: days.flatMap((entry) => entry.v).map(pair), s: days.flatMap((entry) => entry.s).map(pair), p: Array.from({ length: day }, (_, d) => own(week, d) ? paraOf(week, d) : null).filter(Boolean) };
  }
  return null;
}

export function useRoute() {
  const [hash, setHash] = useState(location.hash);
  useEffect(() => {
    const change = () => { setHash(location.hash); window.scrollTo(0, 0); };
    window.addEventListener('hashchange', change);
    return () => window.removeEventListener('hashchange', change);
  }, []);
  return hash.replace(/^#\/?/, '');
}
export const go = (path) => { location.hash = '#/' + path; };
