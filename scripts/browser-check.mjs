// Runs against a separate local headless Chrome profile, never your regular browser.
// Start Vite and Chrome --headless --remote-debugging-port=9222 first.
import { mkdir, writeFile } from 'node:fs/promises';
import assert from 'node:assert/strict';

const tabs = await (await fetch('http://127.0.0.1:9222/json')).json();
const target = tabs.find((tab) => tab.type === 'page' && tab.url.includes('127.0.0.1:5173'));
if (!target) throw new Error('Open the local Vite app in the separate headless browser first.');
const socket = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((resolve, reject) => { socket.addEventListener('open', resolve, { once: true }); socket.addEventListener('error', reject, { once: true }); });
let id = 0;
const pending = new Map();
const errors = [];
socket.addEventListener('message', ({ data }) => {
  const message = JSON.parse(data);
  if (message.id) { const request = pending.get(message.id); pending.delete(message.id); if (message.error) request?.reject(new Error(message.error.message)); else request?.resolve(message.result); }
  if (message.method === 'Runtime.exceptionThrown') errors.push(message.params.exceptionDetails.exception?.description || message.params.exceptionDetails.text);
});
const send = (method, params = {}) => new Promise((resolve, reject) => { const requestId = ++id; const timer = setTimeout(() => { pending.delete(requestId); reject(new Error(`Timed out: ${method}`)); }, 12000); pending.set(requestId, { resolve: (value) => { clearTimeout(timer); resolve(value); }, reject: (error) => { clearTimeout(timer); reject(error); } }); socket.send(JSON.stringify({ id: requestId, method, params })); });
const evaluate = async (expression) => { const result = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true }); if (result.exceptionDetails) throw new Error(result.exceptionDetails.exception?.description || result.exceptionDetails.text); return result.result.value; };
const wait = (ms = 450) => new Promise((resolve) => setTimeout(resolve, ms));
const check = async (expression, label) => { assert.ok(await evaluate(expression), label); console.log(`PASS ${label}`); };
const route = async (path) => { await evaluate(`location.hash = ${JSON.stringify('#/' + path)}`); await wait(400); };
const clickText = async (text, selector = 'button') => { const clicked = await evaluate(`(() => { const button = [...document.querySelectorAll(${JSON.stringify(selector)})].find(e => e.textContent.includes(${JSON.stringify(text)})); if (!button) return false; button.click(); return true; })()`); assert.ok(clicked, `Control not found: ${text}`); await wait(); };
const screenshot = async (name) => { const result = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false }); await mkdir('.artifacts', { recursive: true }); await writeFile(`.artifacts/${name}.png`, Buffer.from(result.data, 'base64')); };
const assertNoOverflow = (label) => check('document.documentElement.scrollWidth <= innerWidth', label);

try {
  await send('Runtime.enable'); await send('Page.enable');
  await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 1080, deviceScaleFactor: 1, mobile: false });
  await route('');
  await evaluate(`localStorage.removeItem('conf-en-v1'); location.reload()`); await wait(1100);
  await check(`document.querySelector('h1')?.textContent.includes('Chào bạn')`, 'Dashboard renders');
  await check(`document.body.textContent.includes('0cụm từ đã học') || document.querySelectorAll('.stat-value')[1]?.textContent.startsWith('0')`, 'New learner statistics are zero');
  await assertNoOverflow('Desktop dashboard has no horizontal overflow');
  await screenshot('dashboard-desktop');
  await clickText('10 phút', '.learning-plan label');
  await check(`JSON.parse(localStorage.getItem('conf-en-v1')).preferences.minutes === 10`, 'Duration preference persists');
  await clickText('Bắt đầu buổi học');
  await check(`location.hash === '#/hoc/0/daily' && !!document.querySelector('.practice-card')`, 'Start daily session');
  await screenshot('study-desktop');
  await clickText('Lưu lại');
  await check(`JSON.parse(localStorage.getItem('conf-en-v1')).saved.length === 1`, 'Bookmark persists');
  await clickText('Tôi đã đọc to');
  await clickText('Còn mới');
  await check(`JSON.parse(localStorage.getItem('conf-en-v1')).session.index === 1`, 'Session progress persists');
  await check(`JSON.parse(localStorage.getItem('conf-en-v1')).session.steps.at(-1).retried`, 'Difficult item returns once in the session');
  await route(''); await clickText('Tiếp tục buổi học');
  await check(`JSON.parse(localStorage.getItem('conf-en-v1')).session.index === 1`, 'Paused session resumes at the same item');
  await evaluate('location.reload()'); await wait(900);
  await check(`document.querySelector('.study-progress')?.textContent.includes('1/')`, 'Refresh preserves session position');
  for (let tries = 0; tries < 45; tries++) {
    const state = await evaluate(`({ finished: !!document.querySelector('.completion'), hidden: !!document.querySelector('.hidden-sentence'), rating: !!document.querySelector('.rating-good'), button: [...document.querySelectorAll('.practice-actions button')].map(e=>e.textContent).join('|') })`);
    if (state.finished) break;
    if (state.hidden) await clickText('Xem câu mẫu');
    else if (state.rating) await clickText('Đã quen', '.rating-good').catch(async () => clickText('Nhớ được', '.rating-good'));
    else if (state.button.includes('Tôi đã đọc to')) await clickText('Tôi đã đọc to');
    else if (state.button.includes('Tôi đã nói lại')) await clickText('Tôi đã nói lại');
    else if (state.button.includes('Tiếp tục')) await clickText('Tiếp tục', '.practice-actions button');
    else throw new Error(`Unknown study state: ${JSON.stringify(state)}`);
  }
  await check(`!!document.querySelector('.completion')`, 'Entire vocabulary → listen → recall session completes');
  await check(`JSON.parse(localStorage.getItem('conf-en-v1')).done[0] === true`, 'Full session marks day complete');
  await check(`JSON.parse(localStorage.getItem('conf-en-v1')).sessions.length === 1`, 'Completion is recorded once under React StrictMode');
  await check(`JSON.parse(localStorage.getItem('conf-en-v1')).session === null`, 'Finished session is cleared');
  await screenshot('completion-desktop');
  await route('tu-vung');
  await check(`document.querySelectorAll('.vocab-card').length === 12`, 'Vocabulary bank paginates');
  await clickText('Đã lưu', '.vocab-tab');
  await check(`document.querySelectorAll('.vocab-card').length === 1`, 'Saved filter shows bookmarked content');
  await screenshot('vocabulary-desktop');
  await clickText('Khám phá', '.vocab-tab');
  await evaluate(`(() => { const el = document.querySelector('input[aria-label="Tìm từ vựng"]'); Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(el,'nghien cuu'); el.dispatchEvent(new Event('input',{bubbles:true})); })()`); await wait();
  await check(`document.querySelectorAll('.vocab-card').length > 0`, 'Vietnamese search works without accents');
  for (const path of ['bai-noi', 'lo-trinh', 'tien-do', 'thu-vien/phuong-phap', 'thu-vien/ngu-phap', 'thu-vien/loi-sai', 'thu-vien/prompt', 'ngay/118', 'hoc/0/review']) {
    await route(path);
    await check(`!!document.querySelector('h1') && !document.querySelector('vite-error-overlay')`, `Route ${path} renders`);
    await assertNoOverflow(`Route ${path} fits desktop`);
  }
  await route('lo-trinh'); await screenshot('roadmap-desktop');
  await route('tien-do'); await screenshot('progress-desktop');
  await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
  for (const path of ['', 'tu-vung', 'bai-noi', 'lo-trinh', 'tien-do', 'hoc/1/daily']) {
    await route(path);
    await assertNoOverflow(`Mobile ${path || 'dashboard'} has no horizontal overflow`);
    if (path === '') await screenshot('dashboard-mobile');
    if (path === 'hoc/1/daily') await screenshot('study-mobile');
  }
  await route('');
  await clickText('', 'button[aria-label="Cài đặt học tập"]');
  await check(`!!document.querySelector('[role="dialog"]')`, 'Learning settings open');
  await clickText('Đã xong', '.ant-modal button');
  await route('hoc/1/listen');
  await evaluate(`window.__speechCalls = []; window.__speechCancelCount = 0; speechSynthesis.speak = (utterance) => { window.__speechCalls.push({ text: utterance.text, rate: utterance.rate }); window.__lastUtterance = utterance; }; speechSynthesis.cancel = () => { window.__speechCancelCount++; };`);
  await clickText('Nghe mẫu', '.practice-tools button');
  await check(`window.__speechCalls.length === 1 && Math.abs(window.__speechCalls[0].rate - 0.9) < 0.001`, 'Listen action uses selected playback rate');
  await clickText('Dừng nghe', '.practice-tools button');
  await check(`window.__speechCancelCount > 0`, 'Stop listening cancels speech');
  await evaluate(`navigator.mediaDevices.getUserMedia = async () => { throw new DOMException('Permission denied', 'NotAllowedError'); };`);
  await clickText('Thu âm để nghe lại');
  await check(`document.body.textContent.includes('Bạn chưa cho phép micro')`, 'Denied microphone gives a usable fallback');
  await evaluate(`window.__stoppedTracks = 0; navigator.mediaDevices.getUserMedia = async () => ({ getTracks: () => [{ stop: () => { window.__stoppedTracks++; } }] }); window.MediaRecorder = class { constructor() { this.state = 'inactive'; this.mimeType = 'audio/webm'; } start() { this.state = 'recording'; } stop() { this.state = 'inactive'; this.ondataavailable?.({ data: new Blob(['test-audio'], {type:'audio/webm'}) }); this.onstop?.(); } };`);
  await clickText('Thu âm để nghe lại');
  await check(`document.querySelector('.record-dot') !== null`, 'Recorder enters recording state');
  await clickText('Dừng ghi');
  await check(`!!document.querySelector('.recording-result audio') && window.__stoppedTracks > 0`, 'Stopped recording is playable and releases tracks');
  await check(`document.querySelector('.recording-result a')?.download.endsWith('.webm')`, 'Recording has a download link');
  await clickText('Thu lại câu này');
  const stoppedBefore = await evaluate('window.__stoppedTracks');
  await route('');
  await check(`window.__stoppedTracks > ${stoppedBefore}`, 'Leaving a session releases an active microphone');
  await check(`!document.body.textContent.includes('Anki')`, 'No Anki workflow in the interface');
  assert.deepEqual(errors, [], `Browser errors: ${errors.join('\n')}`);
  console.log('PASS No uncaught browser exceptions');
} finally { socket.close(); }
