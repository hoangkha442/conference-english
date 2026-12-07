import './style.css';
import {
  START, DAYS, DOC_URL, PHASES, BLOCKS_A, BLOCKS_B, BLOCKS_SUN, WEEKS, PREP, DAY_CHECKLIST,
  GRAMMAR, VOCAB, ERRORS, PROMPTS,
} from './data.js';
import { METHOD_HTML } from './method.js';

/* ---------- lưu trữ (chỉ trên trình duyệt này) ---------- */
const KEY = 'conf-en-v1';
const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } };
let state = load();
state.done ||= {}; state.prep ||= {}; state.scores ||= {};
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* bỏ qua */ } };

/* ---------- ngày ---------- */
const TOTAL = WEEKS.length * 7;
const [sy, sm, sd] = START.split('-').map(Number);
const startDate = new Date(sy, sm - 1, sd);
const dateOf = (i) => new Date(sy, sm - 1, sd + i);
const fmt = (d) => `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}/${d.getFullYear()}`;
const todayIdx = () => {
  const t = new Date(); t.setHours(0, 0, 0, 0);
  return Math.round((t - startDate) / 864e5);
};
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const phaseOf = (wn) => PHASES.find((p) => wn >= p.weeks[0] && wn <= p.weeks[1]);
const doneCount = () => Object.values(state.done).filter(Boolean).length;

/* ---------- điều hướng ---------- */
const NAV = [
  ['#/', 'Hôm nay'], ['#/lo-trinh', 'Lộ trình'], ['#/phuong-phap', 'Phương pháp'],
  ['#/tra-cuu', 'Tra cứu'], ['#/prompt', 'Prompt AI'], ['#/diem', 'Điểm'],
];
function renderNav(route) {
  document.getElementById('nav').innerHTML = NAV.map(([h, t]) => {
    const active = h === '#/' ? (route === '' || route.startsWith('ngay')) : route.startsWith(h.slice(2));
    return `<a href="${h}" class="${active ? 'active' : ''}">${t}</a>`;
  }).join('');
}

/* ---------- đồng hồ khối ---------- */
let timer = null;
function stopTimer() { if (timer) { clearInterval(timer.id); timer = null; } }
function beep() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    [0, 0.35, 0.7].forEach((t) => {
      const o = ctx.createOscillator(); const g = ctx.createGain();
      o.frequency.value = 880; o.connect(g); g.connect(ctx.destination);
      g.gain.setValueAtTime(0.2, ctx.currentTime + t); o.start(ctx.currentTime + t); o.stop(ctx.currentTime + t + 0.2);
    });
  } catch { /* bỏ qua */ }
}
function startTimer(btn, min) {
  const same = timer && timer.btn === btn;
  if (timer) { timer.btn.textContent = `▶ ${timer.min}:00`; timer.btn.classList.remove('running'); }
  stopTimer();
  if (same) return;
  let left = min * 60;
  btn.classList.add('running');
  const tick = () => {
    const m = Math.floor(left / 60), s = left % 60;
    btn.textContent = `⏸ ${m}:${String(s).padStart(2, '0')}`;
    if (left-- <= 0) { stopTimer(); btn.textContent = 'Xong ✓'; btn.classList.remove('running'); beep(); }
  };
  tick();
  timer = { id: setInterval(tick, 1000), btn, min };
}

/* ---------- trang Hôm nay / một ngày ---------- */
function blocksFor(week, d) {
  const [k3, k4] = week.days[d];
  if (d === 6 && week.phase <= 3) return BLOCKS_SUN.map((b, i) => ({ ...b, task: i === 2 ? k4 : '' }));
  if (week.phase === 4) {
    return [
      { name: 'Ôn Anki', min: 10, how: 'Ôn thẻ đến hạn, không thêm thẻ mới.' },
      { name: 'Việc của ngày', min: 45, how: 'Đứng nói như thật, ghi âm lần cuối.', task: k4 },
      { name: 'Ghi sổ', min: 5, how: 'Ghi chỗ quên/vấp; luyện lại câu đó 3 lần.' },
    ];
  }
  const base = week.phase <= 2 ? BLOCKS_A : BLOCKS_B;
  return base.map((b, i) => ({ ...b, task: i === 1 ? phaseOf(week.n).listen : i === 2 ? k3 : i === 3 ? k4 : '' }));
}

function pageDay(i) {
  const ti = todayIdx();
  if (i < 0) return pagePrep(ti);
  if (i >= TOTAL) return `<section class="card hero"><h1>Hoàn thành lộ trình 🎉</h1><p>Bạn đã đi hết 17 tuần. Xem lại <a href="#/diem">bảng điểm</a> và so video tổng duyệt với bản baseline.</p></section>`;
  const wn = Math.floor(i / 7) + 1, d = i % 7, week = WEEKS[wn - 1], ph = phaseOf(wn);
  const isToday = i === ti;
  const blocks = blocksFor(week, d);
  const total = blocks.reduce((a, b) => a + b.min, 0);
  const done = !!state.done[i];
  return `
    <section class="card hero">
      <div class="dayline">
        <a class="arrow" href="#/ngay/${i - 1}" aria-label="Ngày trước">‹</a>
        <div>
          <div class="eyebrow">${isToday ? 'Hôm nay · ' : ''}${DAYS[d]} · ${fmt(dateOf(i))}</div>
          <h1>Tuần ${wn}: ${esc(week.title)}</h1>
          <div class="muted">Giai đoạn ${ph.n} – ${esc(ph.title)} · ${total} phút</div>
        </div>
        <a class="arrow" href="#/ngay/${i + 1}" aria-label="Ngày sau">›</a>
      </div>
      ${!isToday && ti >= 0 && ti < TOTAL ? `<a class="pill" href="#/">Về hôm nay</a>` : ''}
      ${week.note ? `<p class="note">${esc(week.note)}</p>` : ''}
    </section>
    <section class="blocks">
      ${blocks.map((b, k) => `
        <article class="card block">
          <div class="bhead">
            <span class="bnum">${k + 1}</span>
            <h3>${esc(b.name)}</h3>
            <button class="timer" data-min="${b.min}">▶ ${b.min}:00</button>
          </div>
          ${b.task ? `<p class="task">${esc(b.task)}</p>` : ''}
          <p class="how">${esc(b.how)}</p>
        </article>`).join('')}
    </section>
    <section class="card donebar">
      <label class="check big"><input type="checkbox" id="dayDone" ${done ? 'checked' : ''}/> Đã học xong buổi này</label>
      <div class="muted">${doneCount()}/${TOTAL} buổi · ${d === 6 && wn <= 14 ? '<a href="#/diem">Nhập điểm Chủ nhật →</a>' : `Nguồn nghe: ${esc(ph.listen)}`}</div>
    </section>`;
}

function pagePrep(ti) {
  const left = -ti;
  return `
    <section class="card hero">
      <div class="eyebrow">Còn ${left} ngày đến buổi 1 (${fmt(startDate)})</div>
      <h1>Chuẩn bị trước buổi 1</h1>
      <p class="muted">Làm một lần, khoảng 30–45 phút.</p>
    </section>
    <section class="card">
      ${PREP.map((t, k) => `<label class="check"><input type="checkbox" data-prep="${k}" ${state.prep[k] ? 'checked' : ''}/> ${esc(t)}</label>`).join('')}
    </section>
    <p class="center"><a class="pill" href="#/ngay/0">Xem trước buổi 1 →</a></p>`;
}

/* ---------- Lộ trình ---------- */
function pageRoadmap() {
  const ti = todayIdx(), curW = ti >= 0 && ti < TOTAL ? Math.floor(ti / 7) + 1 : (ti < 0 ? 1 : 17);
  const pct = Math.round((doneCount() / TOTAL) * 100);
  return `
    <section class="card hero">
      <h1>Lộ trình 17 tuần</h1>
      <p class="muted">${fmt(startDate)} – ${fmt(dateOf(TOTAL - 1))} · 60 phút/ngày</p>
      <div class="progress"><div style="width:${pct}%"></div></div>
      <div class="muted">${doneCount()}/${TOTAL} buổi (${pct}%)</div>
    </section>
    ${PHASES.map((ph) => `
      <section class="phase">
        <h2>Giai đoạn ${ph.n}: ${esc(ph.title)} <span class="muted small">tuần ${ph.weeks[0]}–${ph.weeks[1]}</span></h2>
        <p class="goal"><b>Mục tiêu:</b> ${esc(ph.goal)}<br/><b>Nghe:</b> ${esc(ph.listen)}<br/><b>Anki:</b> ${esc(ph.cards)}</p>
        ${WEEKS.filter((w) => w.phase === ph.n).map((w) => {
          const base = (w.n - 1) * 7;
          const wd = w.days.filter((_, d) => state.done[base + d]).length;
          return `
          <details class="card week" ${w.n === curW ? 'open' : ''}>
            <summary><span>Tuần ${w.n} <span class="muted">(${fmt(dateOf(base)).slice(0, 5)}–${fmt(dateOf(base + 6)).slice(0, 5)})</span>: ${esc(w.title)}</span><span class="badge ${wd === 7 ? 'full' : ''}">${wd}/7</span></summary>
            ${w.note ? `<p class="note">${esc(w.note)}</p>` : ''}
            <div class="rows">
              ${w.days.map(([k3, k4], d) => {
                const i = base + d;
                return `<div class="row ${i === ti ? 'today' : ''}">
                  <input type="checkbox" data-done="${i}" ${state.done[i] ? 'checked' : ''} aria-label="Đã học"/>
                  <a class="rday" href="#/ngay/${i}">${DAYS[d]}<span>${fmt(dateOf(i)).slice(0, 5)}</span></a>
                  <div class="rtext">${k3 ? `<div><span class="tag">K3</span>${esc(k3)}</div>` : ''}<div><span class="tag t4">${k3 ? 'K4' : 'Việc'}</span>${esc(k4)}</div></div>
                </div>`;
              }).join('')}
            </div>
          </details>`;
        }).join('')}
      </section>`).join('')}
    <section class="card">
      <h2>Checklist ngày báo cáo</h2>
      <ul>${DAY_CHECKLIST.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
    </section>`;
}

/* ---------- Tra cứu ---------- */
function table(head, rows) {
  return `<div class="tablewrap"><table><thead><tr>${head.map((h) => `<th>${h}</th>`).join('')}</tr></thead>
    <tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
}
const pageRef = () => `
  <section class="card hero"><h1>Tra cứu</h1><p class="muted">Thay câu ví dụ bằng nội dung nghiên cứu của bạn trước khi đưa vào Anki.</p></section>
  <section class="card"><h2>Ngữ pháp tối thiểu để thuyết trình</h2>${table(['Cấu trúc', 'Công thức', 'Dùng khi', 'Ví dụ'], GRAMMAR)}</section>
  <section class="card"><h2>Từ vựng học thuật lõi (học theo cụm)</h2>${table(['Nhóm', 'Cụm từ'], VOCAB)}</section>
  <section class="card"><h2>Lỗi người Việt hay mắc khi nói</h2>${table(['Lỗi', 'Sai', 'Đúng'], ERRORS)}</section>`;

/* ---------- Prompt ---------- */
const pagePrompts = () => `
  <section class="card hero"><h1>Câu lệnh AI cố định</h1><p class="muted">Bấm Copy, dán vào trợ lý AI, rồi dán thêm nội dung của bạn ở cuối.</p></section>
  ${PROMPTS.map(([t, p], k) => `
    <section class="card"><div class="bhead"><h3>${esc(t)}</h3><button class="copy" data-copy="${k}">Copy</button></div><pre>${esc(p)}[dán nội dung của bạn]</pre></section>`).join('')}
  <section class="card"><h3>Lấy bản chữ từ bản ghi âm</h3><p>Google Docs → Công cụ → Nhập bằng giọng nói (chọn English), phát bản ghi gần micro; hoặc Word → Home → Dictate.</p></section>`;

/* ---------- Điểm ---------- */
const CRIT = [['a', 'Trôi chảy'], ['b', 'Ngữ pháp'], ['c', 'Từ vựng'], ['d', 'Rõ ý']];
const totalOf = (s) => (s && CRIT.every(([k]) => s[k] !== '' && s[k] != null) ? CRIT.reduce((x, [k]) => x + Number(s[k]), 0) : null);
function chart() {
  const pts = [];
  for (let wn = 0; wn <= 17; wn++) { const t = totalOf(state.scores[wn]); if (t != null) pts.push([wn, t]); }
  if (pts.length < 2) return '<p class="muted">Biểu đồ hiện khi có từ 2 tuần có đủ điểm.</p>';
  const W = 640, H = 220, P = 32, x = (wn) => P + (wn / 17) * (W - 2 * P), y = (v) => H - P - (v / 20) * (H - 2 * P);
  const grid = [0, 5, 10, 15, 20].map((v) => `<line x1="${P}" x2="${W - P}" y1="${y(v)}" y2="${y(v)}" class="grid"/><text x="${P - 6}" y="${y(v) + 4}" class="axis" text-anchor="end">${v}</text>`).join('');
  const xl = [0, 4, 9, 14, 17].map((wn) => `<text x="${x(wn)}" y="${H - 8}" class="axis" text-anchor="middle">${wn === 0 ? 'Gốc' : 'T' + wn}</text>`).join('');
  const path = pts.map(([a, b], k) => `${k ? 'L' : 'M'}${x(a)},${y(b)}`).join(' ');
  const dots = pts.map(([a, b]) => `<circle cx="${x(a)}" cy="${y(b)}" r="4" class="dot"><title>Tuần ${a}: ${b}/20</title></circle>`).join('');
  return `<svg viewBox="0 0 ${W} ${H}" class="chart" role="img" aria-label="Tổng điểm theo tuần">${grid}${xl}<path d="${path}" class="line"/>${dots}</svg>`;
}
function pageScores() {
  const rows = [];
  for (let wn = 0; wn <= 17; wn++) {
    const s = state.scores[wn] || {};
    const t = totalOf(s);
    rows.push(`<tr><td>${wn === 0 ? 'Baseline' : 'Tuần ' + wn}</td>
      ${CRIT.map(([k]) => `<td><input type="number" min="1" max="5" data-score="${wn}" data-k="${k}" value="${s[k] ?? ''}"/></td>`).join('')}
      <td><input type="number" min="0" step="0.5" data-score="${wn}" data-k="s" value="${s.s ?? ''}"/></td>
      <td class="tot">${t ?? '–'}</td></tr>`);
  }
  return `
    <section class="card hero"><h1>Điểm Chủ nhật</h1><p class="muted">Mỗi tiêu chí 1–5 điểm, tổng tối đa 20. Nếu điểm không tăng sau 2 tuần liền, lặp lại tuần yếu nhất.</p></section>
    <section class="card">${chart()}</section>
    <section class="card"><div class="tablewrap"><table class="scores"><thead><tr><th>Tuần</th>${CRIT.map(([, n]) => `<th>${n}</th>`).join('')}<th>Dừng/phút</th><th>Tổng</th></tr></thead><tbody>${rows.join('')}</tbody></table></div></section>
    <section class="card">
      <h3>Sao lưu dữ liệu</h3>
      <p class="muted">Tiến độ chỉ lưu trên trình duyệt này. Muốn chuyển sang máy khác: tải file sao lưu, rồi nhập ở máy kia.</p>
      <button id="exportBtn">Tải file sao lưu</button>
      <label class="filebtn">Nhập file sao lưu<input type="file" id="importFile" accept="application/json" hidden/></label>
    </section>`;
}

/* ---------- router ---------- */
function render() {
  stopTimer();
  const route = location.hash.replace(/^#\/?/, '');
  renderNav(route);
  const app = document.getElementById('app');
  let html;
  if (route.startsWith('ngay/')) html = pageDay(parseInt(route.slice(5), 10) || 0);
  else if (route === 'lo-trinh') html = pageRoadmap();
  else if (route === 'phuong-phap') html = METHOD_HTML;
  else if (route === 'tra-cuu') html = pageRef();
  else if (route === 'prompt') html = pagePrompts();
  else if (route === 'diem') html = pageScores();
  else html = pageDay(todayIdx());
  app.innerHTML = html + `<footer class="muted small">Bản tài liệu đầy đủ: <a href="${DOC_URL}" target="_blank" rel="noopener">lộ trình online</a> · File học tập: D:\\Learning</footer>`;
  window.scrollTo(0, 0);
}

document.addEventListener('click', (e) => {
  const t = e.target;
  if (t.matches('.timer')) startTimer(t, Number(t.dataset.min));
  if (t.matches('.copy')) {
    navigator.clipboard?.writeText(PROMPTS[t.dataset.copy][1]).then(() => { t.textContent = 'Đã copy ✓'; setTimeout(() => (t.textContent = 'Copy'), 1500); });
  }
  if (t.id === 'exportBtn') {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' }));
    a.download = `conference-english-backup-${new Date().toISOString().slice(0, 10)}.json`; a.click();
  }
});
document.addEventListener('change', (e) => {
  const t = e.target;
  if (t.id === 'dayDone') { const i = parseInt(location.hash.split('/')[2] ?? todayIdx(), 10); state.done[Number.isNaN(i) ? todayIdx() : i] = t.checked; save(); render(); }
  if (t.dataset.done) { state.done[t.dataset.done] = t.checked; save(); }
  if (t.dataset.prep) { state.prep[t.dataset.prep] = t.checked; save(); }
  if (t.dataset.score) {
    const wn = t.dataset.score; state.scores[wn] ||= {}; state.scores[wn][t.dataset.k] = t.value; save();
    const y = window.scrollY; render(); window.scrollTo(0, y);
  }
  if (t.id === 'importFile' && t.files[0]) {
    t.files[0].text().then((txt) => {
      try { const d = JSON.parse(txt); state = { done: d.done || {}, prep: d.prep || {}, scores: d.scores || {} }; save(); render(); alert('Đã nhập dữ liệu.'); } catch { alert('File không hợp lệ.'); }
    });
  }
});
window.addEventListener('hashchange', render);
render();
