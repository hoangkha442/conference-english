// Đọc tiếng Anh bằng giọng có sẵn của trình duyệt.
export const canSpeak = typeof window !== 'undefined' && 'speechSynthesis' in window;

const clean = (t) => t.replace(/\s*\([^)]*\)/g, '').replace(/[…]/g, '').replace(/\[[^\]]*\]/g, '…');
const voice = () => {
  const vs = window.speechSynthesis.getVoices();
  return vs.find((x) => x.lang === 'en-US') || vs.find((x) => x.lang.startsWith('en'));
};

/** Đọc một hoặc nhiều câu nối tiếp (bỏ phần trong ngoặc tròn, vd "(0.527)"). */
export function speak(text, { onEnd } = {}) {
  const synth = window.speechSynthesis;
  synth.cancel();
  const list = Array.isArray(text) ? text : [text];
  const v = voice();
  list.forEach((t, k) => {
    const u = new SpeechSynthesisUtterance(clean(t));
    u.lang = 'en-US';
    u.rate = 0.9;
    if (v) u.voice = v;
    if (k === list.length - 1 && onEnd) u.onend = onEnd;
    synth.speak(u);
  });
}
export const stopSpeaking = () => canSpeak && window.speechSynthesis.cancel();
