import './style.css';
import { START, DAYS, DOC_URL, PHASES, WEEKS, PREP, DAY_CHECKLIST, GRAMMAR, VOCAB, ERRORS, PROMPTS } from './data.js';
import { BLOCKS, PLANS } from './blocks.js';
import { METHOD_HTML } from './method.js';

/* ================= icons ================= */
const P = {
  home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  map: '<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2zM9 4v14M15 6v14"/>',
  chart: '<path d="M4 20V11M10 20V5M16 20v-6M2 20h20"/>',
  book: '<path d="M4 4h5a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4zM20 4h-5a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h6z"/>',
  check: '<path d="M5 12.5 10 17 19 7"/>',
  play: '<path d="M8 5v14l11-7z"/>',
  pause: '<path d="M9 5v14M15 5v14"/>',
  copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h8"/>',
  left: '<path d="m15 6-6 6 6 6"/>', right: '<path d="m9 6 6 6-6 6"/>', down: '<path d="m6 9 6 6 6-6"/>',
  bulb: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.4 1 1.1 1 1.8V16h5v-.3c0-.7.4-1.4 1-1.8A6 6 0 0 0 12 3z"/>',
  x: '<path d="M6 6l12 12M18 6 6 18"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 8h.01M11 12h1v5h1"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  flag: '<path d="M5 21V4h12l-2 4 2 4H5"/>',
};
const ic = (n) => `<svg class="svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n]}</svg>`;

/* ================= storage ================= */
const KEY = 'conf-en-v1';
let state = (() => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } })();
const norm = () => { state.done ||= {}; state.prep ||= {}; state.scores ||= {}; state.blocks ||= {}; };
norm();
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* ignore */ } };

/* ================= dates ================= */
const TOTAL = WEEKS.length * 7;
const DAY_FULL = ['Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy', 'Chủ nhật'];
const [sy, sm, sd] = START.split('-').map(Number);
const dateOf = (i) => new Date(sy, sm - 1, sd + i);
const dm = (d) => `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}`;
const fmt = (d) => `${dm(d)}/${d.getFullYear()}`;
const todayIdx = () => { const t = new Date(); t.setHours(0, 0, 0, 0); return Math.round((t - dateOf(0)) / 864e5); };
const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const phaseOf = (wn) => PHASES.find((p) => wn >= p.weeks[0] && wn <= p.weeks[1]);
const doneCount = () => Object.values(state.done).filter(Boolean).length;
const isTestDay = (wn, d) => d === 6 && wn <= 16;

/* ================= nav ================= */
const NAV = [['#/', 'Hôm nay', 'home'], ['#/lo-trinh', 'Lộ trình', 'map'], ['#/tien-do', 'Tiến độ', 'chart'], ['#/thu-vien', 'Thư viện', 'book']];
function renderNav(route) {
  const key = route.split('/')[0];
  const html = NAV.map(([h, t, i]) => {
    const k = h.slice(2);
    const active = k === '' ? (key === '' || key === 'ngay') : key === k;
    return `<a href="${h}" class="${active ? 'active' : ''}" ${active ? 'aria-current="page"' : ''}>${ic(i)}<span>${t}</span></a>`;
  }).join('');
  document.getElementById('navTop').innerHTML = html;
  document.getElementById('navBottom').innerHTML = html;
}

/* ================= toast & timer ================= */
function toast(msg) {
  const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg; document.body.appendChild(t);
  setTimeout(() => t.remove(), 1600);
}
let timer = null;
const timerLabel = (min) => `${ic('play')}Bắt đầu ${min}:00`;
function stopTimer() { if (timer) { clearInterval(timer.id); timer.btn.classList.remove('running'); timer.btn.innerHTML = timerLabel(timer.min); timer = null; } }
function beep() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    [0, 0.3, 0.6].forEach((t) => {
      const o = ctx.createOscillator(); const g = ctx.createGain(); o.frequency.value = 880; o.connect(g); g.connect(ctx.destination);
      g.gain.setValueAtTime(0.18, ctx.currentTime + t); o.start(ctx.currentTime + t); o.stop(ctx.currentTime + t + 0.18);
    });
  } catch { /* ignore */ }
}
function toggleTimer(btn) {
  const same = timer && timer.btn === btn;
  stopTimer();
  if (same) return;
  const min = Number(btn.dataset.min); let left = min * 60;
  btn.classList.add('running');
  const tick = () => {
    btn.innerHTML = `${ic('pause')}${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`;
    if (left-- <= 0) { stopTimer(); beep(); toast('Hết giờ khối này'); }
  };
  timer = { id: setInterval(tick, 1000), btn, min }; tick();
}

/* ================= examples ================= */
const VN = /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i;
function parseGrammar(k3) {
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
function exampleHTML(ex) {
  let body = '';
  if (ex.type === 'card') body = `<div class="flash"><div><small>Mặt trước</small>${esc(ex.front)}</div><div><small>Mặt sau</small><i>${esc(ex.back)}</i></div></div>`;
  else if (ex.type === 'flow') body = `<ul class="flow">${ex.items.map(([k, v]) => `<li><b>${esc(k)}</b><span>${esc(v)}</span></li>`).join('')}</ul>`;
  else if (ex.type === 'fix') body = `<div class="fix"><div class="bad">${ic('x')}<span>${esc(ex.bad)}</span></div><div class="good">${ic('check')}<span>${esc(ex.good)}</span></div>${ex.note ? `<div class="faint small">${esc(ex.note)}</div>` : ''}</div>`;
  else if (ex.type === 'list') body = `${ex.title ? `<div class="small muted" style="margin-bottom:6px">${esc(ex.title)}</div>` : ''}<ul class="ex-list">${ex.items.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>`;
  else if (ex.type === 'score') body = `<div class="chips">${ex.items.map(([k, v]) => `<span class="chip">${esc(k)} <b>${v}</b></span>`).join('')}</div><div class="small muted" style="margin-top:8px">${esc(ex.extra)}</div>`;
  return `<div class="example"><div class="label">${ic('bulb')}Ví dụ</div>${body}</div>`;
}

/* ================= today / day page ================= */
function planFor(wn, d) {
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

function pageDay(i) {
  const ti = todayIdx();
  if (i < 0) return pagePrep(ti);
  if (i >= TOTAL) return `<section class="card done-card"><div class="big-check">${ic('check')}</div><h2>Hoàn thành lộ trình</h2><p>Bạn đã đi hết 17 tuần. Xem lại tiến độ và so video tổng duyệt với bản baseline.</p><div class="actions"><a class="btn btn-primary" href="#/tien-do">Xem tiến độ</a></div></section>`;
  const wn = Math.floor(i / 7) + 1, d = i % 7, week = WEEKS[wn - 1], ph = phaseOf(wn);
  const blocks = planFor(wn, d);
  const doneSet = new Set(state.blocks[i] || []);
  const allDone = state.done[i] || blocks.every((b) => doneSet.has(b.id));
  const openIdx = allDone ? -1 : blocks.findIndex((b) => !doneSet.has(b.id));
  const nDone = allDone ? blocks.length : blocks.filter((b) => doneSet.has(b.id)).length;
  const total = blocks.reduce((a, b) => a + b.min, 0);
  const test = isTestDay(wn, d);
  const isToday = i === ti;

  return `
  <section class="card hero ${test ? 'is-test' : ''}">
    <div class="hero-top">
      <a class="btn icon-btn" href="#/ngay/${i - 1}" aria-label="Ngày trước">${ic('left')}</a>
      <div>
        <div class="eyebrow">${isToday ? 'Hôm nay · ' : ''}${DAY_FULL[d]}, ${fmt(dateOf(i))}</div>
        <h1>${esc(week.title)}</h1>
      </div>
      <a class="btn icon-btn" href="#/ngay/${i + 1}" aria-label="Ngày sau">${ic('right')}</a>
    </div>
    <div class="chips">
      <span class="chip chip-primary">Tuần ${wn}/17</span>
      <span class="chip">Giai đoạn ${ph.n}: ${esc(ph.title)}</span>
      <span class="chip">${ic('clock')}${total} phút</span>
      ${test ? `<span class="chip chip-accent">${ic('flag')}Ngày kiểm tra</span>` : ''}
    </div>
    <div class="progress"><span style="width:${(nDone / blocks.length) * 100}%"></span></div>
    <div class="progress-label"><span>${nDone}/${blocks.length} khối</span><span>Buổi ${i + 1}/${TOTAL}</span></div>
    ${week.note ? `<div class="note">${ic('info')}<span>${esc(week.note)}</span></div>` : ''}
    ${!isToday && ti >= 0 && ti < TOTAL ? `<div class="actions"><a class="btn btn-soft" href="#/">Về hôm nay</a></div>` : ''}
  </section>

  <div class="steps-list">
    ${blocks.map((b, k) => {
      const done = allDone || doneSet.has(b.id);
      return `
      <article class="step ${done ? 'is-done' : ''} ${k === openIdx ? 'is-open' : ''}" id="step-${k}">
        <button class="step-head" data-toggle="${k}" aria-expanded="${k === openIdx}">
          <span class="step-num">${done ? ic('check') : k + 1}</span>
          <span class="step-title"><h3>${esc(b.name)}</h3>${b.task ? `<div class="step-sub">${esc(b.task)}</div>` : ''}</span>
          <span class="step-min">${b.min}′</span>
          <svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">${P.down}</svg>
        </button>
        <div class="step-body">
          ${exampleHTML(b.example)}
          ${b.task ? `<div class="task"><div class="label">${esc(b.taskLabel || 'Nhiệm vụ')}</div>${esc(b.task)}</div>` : ''}
          <div class="how"><div class="label">Cách làm</div><ol>${b.steps.map((s) => `<li>${esc(s)}</li>`).join('')}</ol></div>
          <div class="actions">
            <button class="btn" data-timer data-min="${b.min}">${ic('play')}Bắt đầu ${b.min}:00</button>
            ${b.prompt != null ? `<button class="btn btn-soft" data-copy="${b.prompt}">${ic('copy')}Copy prompt AI</button>` : ''}
            ${b.link ? `<a class="btn btn-soft" href="${b.link[0]}">${esc(b.link[1])}</a>` : ''}
            ${done ? '' : `<button class="btn btn-primary" data-finish="${b.id}" data-day="${i}">${ic('check')}Xong khối này</button>`}
          </div>
        </div>
      </article>`;
    }).join('')}
  </div>

  ${allDone ? `
  <section class="card done-card">
    <div class="big-check">${ic('check')}</div>
    <h2>Xong buổi ${i + 1}</h2>
    <p>${doneCount()}/${TOTAL} buổi đã học.${test ? ' Đừng quên nhập điểm kiểm tra.' : ''}</p>
    <div class="actions">
      ${test ? `<a class="btn btn-success" href="#/tien-do">Nhập điểm tuần</a>` : `<a class="btn btn-success" href="#/ngay/${i + 1}">Xem trước buổi sau</a>`}
      <button class="btn" data-undo="${i}">Đánh dấu chưa xong</button>
    </div>
  </section>` : ''}`;
}

function pagePrep(ti) {
  const n = PREP.filter((_, k) => state.prep[k]).length;
  return `
  <section class="card hero">
    <div class="eyebrow">Còn ${-ti} ngày đến buổi 1 · ${fmt(dateOf(0))}</div>
    <h1>Chuẩn bị trước buổi 1</h1>
    <p class="muted" style="margin-top:6px">Làm một lần, khoảng 30–45 phút.</p>
    <div class="progress"><span style="width:${(n / PREP.length) * 100}%"></span></div>
    <div class="progress-label"><span>${n}/${PREP.length} việc</span></div>
  </section>
  <section class="card" style="margin-top:12px">
    ${PREP.map((t, k) => `<label class="check-row"><input type="checkbox" class="cbox" data-prep="${k}" ${state.prep[k] ? 'checked' : ''}/><span>${esc(t)}</span></label>`).join('')}
  </section>
  <div class="actions"><a class="btn btn-primary" href="#/ngay/0">Xem trước buổi 1 ${ic('right')}</a></div>`;
}

/* ================= roadmap ================= */
function pageRoadmap() {
  const ti = todayIdx();
  const curW = ti < 0 ? 1 : ti >= TOTAL ? 17 : Math.floor(ti / 7) + 1;
  const pct = Math.round((doneCount() / TOTAL) * 100);
  return `
  <div class="page-head">
    <div class="eyebrow">${fmt(dateOf(0))} – ${fmt(dateOf(TOTAL - 1))}</div>
    <h1>Lộ trình 17 tuần</h1>
    <p class="muted">Bấm vào một ngày để mở buổi học đó. Tick ô vuông để đánh dấu đã học.</p>
  </div>
  <section class="card card-tight">
    <div class="progress"><span style="width:${pct}%"></span></div>
    <div class="progress-label"><span>${doneCount()}/${TOTAL} buổi</span><span>${pct}%</span></div>
  </section>
  ${PHASES.map((ph) => `
    <div class="phase-head">
      <span class="phase-num">${ph.n}</span>
      <div><h2>${esc(ph.title)}</h2><p class="muted">Tuần ${ph.weeks[0]}–${ph.weeks[1]} · ${esc(ph.goal)}</p></div>
    </div>
    ${WEEKS.filter((w) => w.phase === ph.n).map((w) => {
      const base = (w.n - 1) * 7;
      const wd = w.days.filter((_, d) => state.done[base + d]).length;
      const cur = w.n === curW;
      return `
      <details class="card week ${cur ? 'is-current' : ''}" ${cur ? 'open' : ''}>
        <summary>
          <div class="wk"><h3>Tuần ${w.n}: ${esc(w.title)}</h3><small>${dm(dateOf(base))} – ${dm(dateOf(base + 6))}</small></div>
          ${cur ? '<span class="chip chip-accent">Tuần này</span>' : ''}
          <span class="chip ${wd === 7 ? 'chip-secondary' : ''}">${wd}/7</span>
          <svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">${P.down}</svg>
        </summary>
        ${w.note ? `<div class="note" style="margin:0 16px 12px">${ic('info')}<span>${esc(w.note)}</span></div>` : ''}
        ${w.days.map(([k3, k4], d) => {
          const i = base + d, test = isTestDay(w.n, d);
          let text;
          if (w.phase === 4) text = `<div><span class="tag ${test ? 'tag-accent' : 'tag-primary'}">${test ? 'KT' : 'Việc'}</span><b>${esc(k4)}</b></div>`;
          else if (d === 6) text = `<div><span class="tag tag-accent">KT</span><b>${esc(k4)}</b></div>`;
          else text = `<div><span class="tag">K3</span>${esc(k3)}</div><div><span class="tag tag-primary">K4</span><b>${esc(k4)}</b></div>`;
          return `<div class="day-row ${i === ti ? 'is-today' : ''}">
            <input type="checkbox" class="cbox" data-done="${i}" ${state.done[i] ? 'checked' : ''} aria-label="Đã học ${DAYS[d]} ${dm(dateOf(i))}"/>
            <a class="dname" href="#/ngay/${i}">${DAYS[d]}<small>${dm(dateOf(i))}</small></a>
            <div class="dtext">${text}</div>
          </div>`;
        }).join('')}
      </details>`;
    }).join('')}`).join('')}
  <div class="section-title"><h2>Checklist ngày báo cáo</h2></div>
  <section class="card">
    ${DAY_CHECKLIST.map((t, k) => `<label class="check-row"><input type="checkbox" class="cbox" data-final="${k}" ${state.prep['f' + k] ? 'checked' : ''}/><span>${esc(t)}</span></label>`).join('')}
  </section>`;
}

/* ================= progress ================= */
const CRIT = [['a', 'Trôi chảy'], ['b', 'Ngữ pháp'], ['c', 'Từ vựng'], ['d', 'Rõ ý']];
const totalOf = (s) => (s && CRIT.every(([k]) => s[k] !== '' && s[k] != null) ? CRIT.reduce((x, [k]) => x + Number(s[k]), 0) : null);
function streak() {
  let i = Math.min(todayIdx(), TOTAL - 1), s = 0;
  if (i >= 0 && !state.done[i]) i--;
  while (i >= 0 && state.done[i]) { s++; i--; }
  return s;
}
function chart() {
  const pts = [];
  for (let wn = 0; wn <= 17; wn++) { const t = totalOf(state.scores[wn]); if (t != null) pts.push([wn, t]); }
  if (pts.length < 2) return `<div class="example"><div class="label">${ic('bulb')}Ví dụ</div><p class="small muted">Biểu đồ sẽ hiện khi có điểm của ít nhất 2 tuần (tính cả baseline). Ví dụ: Baseline 9 → Tuần 1 11 → Tuần 2 13.</p></div>`;
  const W = 640, H = 230, L = 34, R = 16, T = 14, B = 30;
  const x = (wn) => L + (wn / 17) * (W - L - R), y = (v) => T + (1 - v / 20) * (H - T - B);
  const grid = [0, 5, 10, 15, 20].map((v) => `<line x1="${L}" x2="${W - R}" y1="${y(v)}" y2="${y(v)}" class="grid"/><text x="${L - 8}" y="${y(v) + 4}" class="axis" text-anchor="end">${v}</text>`).join('');
  const xl = [[0, 'Gốc'], [4, 'T4'], [9, 'T9'], [14, 'T14'], [17, 'T17']].map(([wn, t]) => `<text x="${x(wn)}" y="${H - 8}" class="axis" text-anchor="middle">${t}</text>`).join('');
  const line = pts.map(([a, b], k) => `${k ? 'L' : 'M'}${x(a)},${y(b)}`).join(' ');
  const area = `${line} L${x(pts.at(-1)[0])},${y(0)} L${x(pts[0][0])},${y(0)} Z`;
  const dots = pts.map(([a, b]) => `<circle cx="${x(a)}" cy="${y(b)}" r="5" class="dot"><title>${a ? 'Tuần ' + a : 'Baseline'}: ${b}/20</title></circle>`).join('');
  return `<svg viewBox="0 0 ${W} ${H}" class="chart" role="img" aria-label="Tổng điểm theo tuần">${grid}${xl}<path d="${area}" class="area"/><path d="${line}" class="line"/>${dots}</svg>`;
}
function pageProgress() {
  let last = null;
  for (let wn = 17; wn >= 0; wn--) { const t = totalOf(state.scores[wn]); if (t != null) { last = [wn, t]; break; } }
  const rows = [];
  for (let wn = 0; wn <= 17; wn++) {
    const s = state.scores[wn] || {}, t = totalOf(s);
    rows.push(`<tr><td>${wn === 0 ? 'Baseline' : 'Tuần ' + wn}</td>
      ${CRIT.map(([k, n]) => `<td><input class="num-in" type="number" inputmode="numeric" min="1" max="5" data-score="${wn}" data-k="${k}" value="${esc(s[k])}" aria-label="${n} ${wn === 0 ? 'baseline' : 'tuần ' + wn}"/></td>`).join('')}
      <td><input class="num-in" type="number" inputmode="decimal" min="0" step="0.5" data-score="${wn}" data-k="s" value="${esc(s.s)}" aria-label="Số lần dừng mỗi phút"/></td>
      <td class="total">${t ?? '–'}</td></tr>`);
  }
  return `
  <div class="page-head"><div class="eyebrow">Đo bằng số</div><h1>Tiến độ</h1><p class="muted">Mỗi Chủ nhật, chấm bài kiểm tra theo 4 tiêu chí (1–5 điểm) và nhập vào bảng.</p></div>
  <div class="stats">
    <div class="card stat s-secondary"><div class="v">${doneCount()}<span class="small faint">/${TOTAL}</span></div><div class="k">buổi đã học</div></div>
    <div class="card stat s-accent"><div class="v">${streak()}</div><div class="k">ngày liên tiếp</div></div>
    <div class="card stat s-primary"><div class="v">${last ? last[1] : '–'}</div><div class="k">${last ? `điểm ${last[0] ? 'tuần ' + last[0] : 'baseline'}` : 'chưa có điểm'}</div></div>
  </div>
  <div class="section-title"><h2>Tổng điểm theo tuần</h2><span class="small faint">tối đa 20</span></div>
  <section class="card">${chart()}</section>
  <div class="section-title"><h2>Bảng điểm Chủ nhật</h2></div>
  <section class="card card-tight">
    ${exampleHTML(BLOCKS.sunScore.example)}
    <div class="table-wrap" style="margin-top:12px"><table><thead><tr><th>Tuần</th>${CRIT.map(([, n]) => `<th>${n}</th>`).join('')}<th>Dừng/phút</th><th>Tổng</th></tr></thead><tbody>${rows.join('')}</tbody></table></div>
    <p class="small muted" style="margin-top:12px">Điểm không tăng sau 2 tuần liền → lặp lại tuần yếu nhất thay vì học tiếp.</p>
  </section>
  <div class="section-title"><h2>Sao lưu</h2></div>
  <section class="card">
    <p class="muted small">Tiến độ chỉ lưu trên trình duyệt này. Chuyển sang máy khác: tải file sao lưu, rồi nhập ở máy kia.</p>
    <div class="actions"><button class="btn btn-soft" id="exportBtn">Tải file sao lưu</button><label class="btn">Nhập file sao lưu<input type="file" id="importFile" accept="application/json" hidden/></label></div>
  </section>`;
}

/* ================= library ================= */
const TABS = [['phuong-phap', 'Phương pháp'], ['ngu-phap', 'Ngữ pháp'], ['tu-vung', 'Từ vựng'], ['loi-sai', 'Lỗi hay gặp'], ['prompt', 'Prompt AI']];
const USED = ['Khối 4 mỗi ngày (tuần 1–9)', 'Khối 3, tuần 10–14', 'Tuần 13', 'Tuần 16, chế độ giọng nói'];
function pageLibrary(tab) {
  if (!TABS.some(([k]) => k === tab)) tab = 'phuong-phap';
  let body = '';
  if (tab === 'phuong-phap') body = METHOD_HTML;
  if (tab === 'ngu-phap') body = `<div class="grid-2">${GRAMMAR.map(([n, f, u, e]) => `
    <section class="card card-tight gcard"><div class="label" style="color:var(--primary)">Ví dụ</div><div class="ex">${esc(e)}</div>
      <div class="meta"><span class="chip chip-primary">${esc(n)}</span><span class="chip">${esc(f)}</span></div><div class="use">Dùng khi: ${esc(u)}</div></section>`).join('')}</div>`;
  if (tab === 'tu-vung') body = `<div class="stack">${VOCAB.map(([g, list]) => `
    <section class="card card-tight"><h3>${esc(g)}</h3><div class="phrase-chips">${list.split(', ').map((p) => `<span>${esc(p)}</span>`).join('')}</div></section>`).join('')}
    <div class="note">${ic('info')}<span>Thuật ngữ riêng của bạn: điền 20 thuật ngữ vào D:\\Learning\\Bai_bao_cao\\Thuat_ngu_chuyen_nganh.md và kiểm tra cách đọc trên YouGlish.</span></div></div>`;
  if (tab === 'loi-sai') body = `<div class="grid-2">${ERRORS.map(([n, bad, good]) => `
    <section class="card card-tight">${exampleHTML({ type: 'fix', bad, good })}<div class="meta" style="margin-top:10px"><span class="chip">${esc(n)}</span></div></section>`).join('')}</div>`;
  if (tab === 'prompt') body = `<div class="stack">${PROMPTS.map(([t, p], k) => `
    <section class="card"><div class="card-head"><div><h3>${esc(t)}</h3><div class="small faint">Dùng ở: ${USED[k]}</div></div><button class="btn btn-soft" data-copy="${k}">${ic('copy')}Copy</button></div>
    <div class="prompt-box">${esc(p)}[dán nội dung của bạn]</div></section>`).join('')}
    <section class="card"><h3>Lấy bản chữ từ bản ghi âm</h3><p class="muted" style="margin-top:6px">Google Docs → Công cụ → Nhập bằng giọng nói (chọn English), phát bản ghi gần micro; hoặc Word → Home → Dictate.</p></section></div>`;
  return `
  <div class="page-head"><div class="eyebrow">Tra cứu</div><h1>Thư viện</h1></div>
  <nav class="seg" aria-label="Mục thư viện">${TABS.map(([k, t]) => `<a href="#/thu-vien/${k}" class="${k === tab ? 'active' : ''}">${t}</a>`).join('')}</nav>
  ${body}`;
}

/* ================= router ================= */
const ALIAS = { 'phuong-phap': 'thu-vien/phuong-phap', 'tra-cuu': 'thu-vien/ngu-phap', prompt: 'thu-vien/prompt', diem: 'tien-do' };
function render(keepScroll = false) {
  stopTimer();
  let route = location.hash.replace(/^#\/?/, '');
  if (ALIAS[route]) { location.replace('#/' + ALIAS[route]); return; }
  renderNav(route);
  const [a, b] = route.split('/');
  let html;
  if (a === 'ngay') html = pageDay(parseInt(b, 10) || 0);
  else if (a === 'lo-trinh') html = pageRoadmap();
  else if (a === 'tien-do') html = pageProgress();
  else if (a === 'thu-vien') html = pageLibrary(b);
  else html = pageDay(todayIdx());
  const y = window.scrollY;
  document.getElementById('app').innerHTML = html + `<footer class="site-foot">Tài liệu đầy đủ: <a href="${DOC_URL}" target="_blank" rel="noopener">lộ trình online</a> · File học tập: D:\\Learning</footer>`;
  window.scrollTo(0, keepScroll ? y : 0);
}

document.addEventListener('click', (e) => {
  const t = e.target.closest('button, a');
  if (!t) return;
  if (t.dataset.toggle != null) {
    const step = t.closest('.step'); const open = !step.classList.contains('is-open');
    step.classList.toggle('is-open', open); t.setAttribute('aria-expanded', open);
  }
  if (t.hasAttribute('data-timer')) toggleTimer(t);
  if (t.dataset.copy != null) navigator.clipboard?.writeText(PROMPTS[t.dataset.copy][1]).then(() => toast('Đã copy prompt'));
  if (t.dataset.finish) {
    const i = Number(t.dataset.day), list = new Set(state.blocks[i] || []);
    list.add(t.dataset.finish); state.blocks[i] = [...list];
    const wn = Math.floor(i / 7) + 1, d = i % 7;
    if (planFor(wn, d).every((b) => list.has(b.id))) { state.done[i] = true; save(); render(true); document.querySelector('.done-card')?.scrollIntoView({ behavior: 'smooth', block: 'center' }); return; }
    save(); render(true);
    document.querySelector('.step.is-open')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  if (t.dataset.undo) { const i = Number(t.dataset.undo); state.done[i] = false; state.blocks[i] = []; save(); render(true); }
  if (t.id === 'exportBtn') {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' }));
    a.download = `conference-english-${new Date().toISOString().slice(0, 10)}.json`; a.click();
  }
});
document.addEventListener('change', (e) => {
  const t = e.target;
  if (t.dataset.done) { state.done[t.dataset.done] = t.checked; if (!t.checked) state.blocks[t.dataset.done] = []; save(); render(true); }
  if (t.dataset.prep) { state.prep[t.dataset.prep] = t.checked; save(); render(true); }
  if (t.dataset.final) { state.prep['f' + t.dataset.final] = t.checked; save(); }
  if (t.dataset.score) {
    const wn = t.dataset.score; state.scores[wn] ||= {}; state.scores[wn][t.dataset.k] = t.value; save(); render(true);
  }
  if (t.id === 'importFile' && t.files[0]) {
    t.files[0].text().then((txt) => {
      try { state = JSON.parse(txt); norm(); save(); render(); toast('Đã nhập dữ liệu'); } catch { toast('File không hợp lệ'); }
    });
  }
});
window.addEventListener('hashchange', () => render());
render();
