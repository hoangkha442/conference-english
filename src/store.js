import { useSyncExternalStore } from 'react';

const KEY = 'conf-en-v1';
const norm = (s) => ({ done: {}, prep: {}, scores: {}, blocks: {}, ...(s && typeof s === 'object' ? s : {}) });

let state = (() => { try { return norm(JSON.parse(localStorage.getItem(KEY))); } catch { return norm(); } })();
const subs = new Set();

export const getState = () => state;

/** setState((draft) => { draft.done[3] = true; }) — draft là bản sao, sửa thoải mái. */
export function setState(fn) {
  const draft = structuredClone(state);
  state = norm(fn(draft) ?? draft);
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* ignore */ }
  subs.forEach((f) => f());
}

export const useStore = () => useSyncExternalStore((cb) => { subs.add(cb); return () => subs.delete(cb); }, getState);
