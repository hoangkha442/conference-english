import { useSyncExternalStore } from 'react';

const KEY = 'conf-en-v1';
const object = (v) => v && typeof v === 'object' && !Array.isArray(v) ? v : {};
const validSession = (session) => session && typeof session.key === 'string'
  && Array.isArray(session.steps) && session.steps.every((item) => item && typeof item.en === 'string' && typeof item.vi === 'string' && typeof item.id === 'string' && ['vocab', 'listen', 'recall', 'review'].includes(item.stage))
  && Number.isInteger(session.index) && session.index >= 0 && session.index <= session.steps.length
  && Array.isArray(session.ratings) && typeof session.startedAt === 'string';
const norm = (value) => {
  const s = object(value);
  return {
    ...s,
    ...Object.fromEntries(['done', 'prep', 'scores', 'blocks', 'memory', 'activity'].map((key) => [key, object(s[key])])),
    saved: Array.isArray(s.saved) ? s.saved.filter((v) => typeof v === 'string') : [],
    sessions: Array.isArray(s.sessions) ? s.sessions : [],
    session: validSession(s.session) ? s.session : null,
    preferences: {
      minutes: [10, 20, 30].includes(s.preferences?.minutes) ? s.preferences.minutes : 20,
      rate: [0.7, 0.9, 1].includes(s.preferences?.rate) ? s.preferences.rate : 0.9,
      sidebarCollapsed: s.preferences?.sidebarCollapsed === true,
      sidebarWidth: Number.isFinite(s.preferences?.sidebarWidth) ? Math.max(200, Math.min(320, s.preferences.sidebarWidth)) : 238,
    },
  };
};

let state = (() => { try { return norm(JSON.parse(localStorage.getItem(KEY))); } catch { return norm(); } })();
const subs = new Set();

export const getState = () => state;

/** setState((draft) => { draft.done[3] = true; }) — draft là bản sao, sửa thoải mái. */
export function setState(fn) {
  const draft = structuredClone(state);
  state = norm(fn(draft) ?? draft);
  try { localStorage.setItem(KEY, JSON.stringify(state)); }
  catch { window.dispatchEvent(new Event('learning-storage-error')); }
  subs.forEach((f) => f());
}

export const useStore = () => useSyncExternalStore((cb) => { subs.add(cb); return () => subs.delete(cb); }, getState);

window.addEventListener('storage', (event) => {
  if (event.key !== KEY) return;
  try { state = norm(JSON.parse(event.newValue)); subs.forEach((f) => f()); } catch { /* Keep current data. */ }
});
