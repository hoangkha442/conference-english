import { LESSONS } from './lessons.js';
import { WEEKS } from './data.js';
import { lessonFor, TOTAL } from './lib.js';
import { linesOf } from './talk.js';
import { setState } from './store.js';

export const localDay = (date = new Date()) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
export const itemId = (kind, en) => `${kind}:${en.trim().toLowerCase()}`;
export const entry = (en, vi, kind, day, star = false) => ({ id: itemId(kind, en), en, vi, kind, day, star });
const parse = (text, kind, day) => {
  const star = text.startsWith('* ');
  const plain = text.replace(/^\* /, '');
  const at = plain.indexOf(' = ');
  return entry(plain.slice(0, at), plain.slice(at + 3), kind, day, star);
};
const all = Object.entries(LESSONS).flatMap(([week, days]) => days.flatMap((lesson, d) => lesson?.v ? [
  ...lesson.v.map((text) => parse(text, 'v', (+week - 1) * 7 + d)),
  ...(lesson.s || []).map((text) => parse(text, 's', (+week - 1) * 7 + d)),
] : []));
export const BANK = [...new Map(all.map((item) => [item.id, item])).values()];
export const nextLesson = (state) => Math.min(Array.from({ length: TOTAL }, (_, i) => i).find((i) => !state.done[i]) ?? TOTAL - 1, TOTAL - 1);
export const titleFor = (i) => {
  const week = Math.floor(i / 7) + 1;
  const raw = WEEKS[week - 1]?.days[i % 7]?.[1] || WEEKS[week - 1]?.title || 'Luyện nói mỗi ngày';
  return raw.replace(/^Đoạn \d+ [–—-] /, '').split('. Nói')[0];
};
export function contentFor(i) {
  let lesson = lessonFor(i);
  if (!lesson) {
    const week = Math.floor(i / 7) + 1;
    const parts = week <= 8 ? [week] : week === 10 ? [1, 2, 3, 4] : week === 11 ? [5, 6, 7, 8] : [1, 2, 3, 4, 5, 6, 7, 8];
    lesson = { kind: 'talk', v: [], s: parts.flatMap(linesOf) };
  }
  const unique = (items) => [...new Map(items.map((item) => [item.id, item])).values()];
  const words = unique(lesson.v.map(([en, vi, star]) => entry(en, vi, 'v', i, star)));
  let sentences = unique(lesson.s.map(([en, vi, star]) => entry(en, vi, 's', i, star)));
  if (!sentences.length) sentences = words;
  return { ...lesson, words, sentences, paragraphs: lesson.p || [] };
}
export const dueItems = (state) => BANK.filter((item) => state.memory[item.id]?.due <= localDay()).sort((a, b) => state.memory[a.id].due.localeCompare(state.memory[b.id].due));
export function activityStreak(state) {
  const date = new Date();
  if (!state.activity[localDay(date)]) date.setDate(date.getDate() - 1);
  let count = 0;
  while (state.activity[localDay(date)]) { count++; date.setDate(date.getDate() - 1); }
  return count;
}
export function toggleSaved(id) {
  setState((s) => { s.saved = s.saved.includes(id) ? s.saved.filter((key) => key !== id) : [...s.saved, id]; });
}
export function createSession(i, mode, state, single) {
  const lesson = contentFor(i);
  const minutes = state.preferences.minutes;
  // Review sessions rotate toward difficult and less-practised content.
  // New lessons keep their narrative order, including the script's bridge sentences.
  const prioritize = (items) => lesson.kind === 'new' ? items : items.map((item, order) => ({ item, order })).sort((a, b) => {
    const first = state.memory[a.item.id], second = state.memory[b.item.id];
    const rank = (memory) => !memory ? 1 : memory.due <= localDay() ? 0 : 2;
    return rank(first) - rank(second) || (first?.count || 0) - (second?.count || 0) || a.order - b.order;
  }).map(({ item }) => item);
  const words = prioritize(lesson.words).slice(0, minutes === 10 ? 5 : 10);
  const sentences = prioritize(lesson.sentences).slice(0, minutes === 10 ? 3 : minutes === 20 ? 5 : 8);
  const stage = (items, type) => items.map((item) => ({ ...item, stage: type }));
  let steps;
  if (single) steps = [...stage([single], 'listen'), ...stage([single], 'recall')];
  else if (mode === 'collection') steps = [];
  else if (mode === 'review') steps = stage(dueItems(state).slice(0, 10), 'review');
  else if (mode === 'saved') steps = stage(BANK.filter((item) => state.saved.includes(item.id)).slice(0, 15), 'recall');
  else if (mode === 'vocab') steps = stage(words, 'vocab');
  else if (mode === 'listen') steps = stage(sentences, 'listen');
  else if (mode === 'recall') steps = stage(sentences, 'recall');
  else steps = [...stage(dueItems(state).slice(0, 3), 'review'), ...stage(words, 'vocab'), ...stage(sentences, 'listen'), ...stage(sentences, 'recall')];
  return { key: single?.id || `${i}-${mode}`, day: i, mode, steps, index: 0, seconds: 0, ratings: [], startedAt: new Date().toISOString() };
}
export function rateItem(item, rating) {
  setState((s) => {
    const old = s.memory[item.id] || { count: 0, level: 0 };
    const level = rating === 'again' ? 0 : Math.min((old.level || 0) + (rating === 'easy' ? 2 : 1), 5);
    const days = [1, 1, 3, 7, 14, 30][level];
    const due = new Date(); due.setDate(due.getDate() + days);
    s.memory[item.id] = { count: old.count + 1, level, due: localDay(due), last: localDay(), rating, kind: item.kind };
    const key = localDay();
    s.activity[key] ||= { count: 0, seconds: 0 };
    s.activity[key].count++;
  });
}

export function createCollectionSession(items, state, title = 'Luyện từ vựng') {
  const selected = [...new Map(items.map((item) => [item.id, item])).values()].slice(0, 10);
  const day = selected[0]?.day ?? nextLesson(state);
  const steps = [
    ...selected.map((item) => ({ ...item, stage: item.kind === 'v' ? 'vocab' : 'listen' })),
    ...selected.map((item) => ({ ...item, stage: 'recall' })),
  ];
  return { key: `${day}-collection`, day, mode: 'collection', title, steps, index: 0, seconds: 0, ratings: [], startedAt: new Date().toISOString() };
}
