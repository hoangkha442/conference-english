export const canSpeak = typeof window !== 'undefined' && 'speechSynthesis' in window;
const clean = (text) => text.replace(/[{}]/g, '').replace(/\s*\([^)]*\)/g, '').replace(/…/g, '').replace(/\[([^\]]*)\]/g, (_, value) => value === 'UNK' ? 'unknown' : '');
let finish = null;

export function stopSpeaking() {
  if (canSpeak) window.speechSynthesis.cancel();
  const callback = finish;
  finish = null;
  callback?.();
}
export function speak(text, { onEnd, onError, rate = 0.9 } = {}) {
  stopSpeaking();
  if (!canSpeak) { onError?.(); onEnd?.(); return; }
  const list = (Array.isArray(text) ? text : [text]).filter(Boolean);
  if (!list.length) { onEnd?.(); return; }
  const voices = window.speechSynthesis.getVoices();
  const voice = voices.find((v) => v.lang === 'en-US') || voices.find((v) => v.lang.startsWith('en'));
  finish = onEnd;
  list.forEach((line, index) => {
    const utterance = new SpeechSynthesisUtterance(clean(line));
    utterance.lang = 'en-US'; utterance.rate = Number(rate) || 0.9;
    if (voice) utterance.voice = voice;
    if (index === list.length - 1) utterance.onend = () => { const callback = finish; finish = null; callback?.(); };
    utterance.onerror = (event) => {
      if (!['interrupted', 'canceled'].includes(event.error)) { onError?.(); stopSpeaking(); }
    };
    window.speechSynthesis.speak(utterance);
  });
}
