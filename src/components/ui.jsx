import { useEffect, useRef, useState } from 'react';
import { App, Button, Tag } from 'antd';
import { BulbOutlined, CheckCircleFilled, CloseCircleFilled, CopyOutlined, PauseCircleOutlined, PlayCircleOutlined } from '@ant-design/icons';
import { PROMPTS } from '../data.js';

/* ---------- tiêu đề trang ---------- */
export function PageHead({ eyebrow, title, desc, extra }) {
  return (
    <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
      <div>
        {eyebrow && <div className="mb-1 text-[13px] font-medium text-ink-3">{eyebrow}</div>}
        <h1 className="m-0 text-2xl font-semibold leading-tight text-ink">{title}</h1>
        {desc && <p className="mt-1.5 mb-0 text-ink-2">{desc}</p>}
      </div>
      {extra}
    </div>
  );
}

/* ---------- nhãn nhỏ phía trên một khối nội dung ---------- */
export const Label = ({ children, className = '' }) => (
  <div className={`mb-1.5 text-xs font-semibold uppercase tracking-wide text-ink-3 ${className}`}>{children}</div>
);

/* ---------- hộp ví dụ: luôn đặt trước nội dung ---------- */
export function Example({ ex, title = 'Ví dụ', className = '' }) {
  if (!ex) return null;
  let body = null;
  if (ex.type === 'card') {
    body = (
      <div className="grid gap-2 sm:grid-cols-2">
        <div className="rounded-md border border-line bg-white p-3">
          <Label>Mặt trước</Label>{ex.front}
        </div>
        <div className="rounded-md border border-line bg-white p-3">
          <Label>Mặt sau</Label><span className="font-medium text-ink">{ex.back}</span>
        </div>
      </div>
    );
  } else if (ex.type === 'flow') {
    body = (
      <ol className="m-0 list-none space-y-2 p-0">
        {ex.items.map(([k, v], n) => (
          <li key={n} className="grid gap-1 sm:grid-cols-[170px_1fr] sm:gap-3">
            <span className="pt-1.5 text-[13px] font-medium text-ink-2">{k}</span>
            <span className="rounded-md border border-line bg-white px-3 py-1.5">{v}</span>
          </li>
        ))}
      </ol>
    );
  } else if (ex.type === 'fix') {
    body = <FixPair bad={ex.bad} good={ex.good} note={ex.note} />;
  } else if (ex.type === 'list') {
    body = (
      <>
        {ex.title && <div className="mb-2 text-[13px] text-ink-2">{ex.title}</div>}
        <ul className="m-0 list-none space-y-1.5 p-0">
          {ex.items.map((s) => (
            <li key={s} className="rounded-md border border-line bg-white px-3 py-1.5 font-medium">{s}</li>
          ))}
        </ul>
      </>
    );
  } else if (ex.type === 'score') {
    body = (
      <>
        <div className="flex flex-wrap gap-1.5">
          {ex.items.map(([k, v]) => <Tag key={k} className="m-0 bg-white">{k} <b>{v}</b></Tag>)}
        </div>
        <div className="mt-2 text-[13px] text-ink-2">{ex.extra}</div>
      </>
    );
  } else if (ex.type === 'node') {
    body = ex.node;
  }
  return (
    <div className={`rounded-lg border border-primary-border/60 bg-primary-soft p-3.5 ${className}`}>
      <div className="mb-2.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-primary">
        <BulbOutlined /> {title}
      </div>
      {body}
    </div>
  );
}

export function FixPair({ bad, good, note }) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-start gap-2 rounded-md border border-danger-border bg-danger-soft px-3 py-1.5">
        <CloseCircleFilled className="mt-1 text-danger" /><span className="text-ink-2 line-through decoration-danger/40">{bad}</span>
      </div>
      <div className="flex items-start gap-2 rounded-md border border-success-border bg-success-soft px-3 py-1.5">
        <CheckCircleFilled className="mt-1 text-success" /><span className="font-medium">{good}</span>
      </div>
      {note && <div className="text-[13px] text-ink-3">{note}</div>}
    </div>
  );
}

/* ---------- copy prompt ---------- */
export function CopyPrompt({ k, label = 'Copy prompt AI', ...rest }) {
  const { message } = App.useApp();
  const copy = () => navigator.clipboard?.writeText(PROMPTS[k][1]).then(() => message.success('Đã copy prompt'));
  return <Button icon={<CopyOutlined />} onClick={copy} {...rest}>{label}</Button>;
}

/* ---------- đồng hồ đếm ngược, chỉ một cái chạy một lúc ---------- */
function beep() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    [0, 0.3, 0.6].forEach((t) => {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.frequency.value = 880; o.connect(g); g.connect(ctx.destination);
      g.gain.setValueAtTime(0.18, ctx.currentTime + t); o.start(ctx.currentTime + t); o.stop(ctx.currentTime + t + 0.18);
    });
  } catch { /* ignore */ }
}
let active = null; // hàm dừng của đồng hồ đang chạy
export function TimerButton({ min }) {
  const { message } = App.useApp();
  const [left, setLeft] = useState(null);
  const id = useRef();
  const stop = () => { clearInterval(id.current); setLeft(null); if (active === stop) active = null; };
  useEffect(() => () => clearInterval(id.current), []);
  const start = () => {
    if (left != null) return stop();
    active?.(); active = stop;
    let s = min * 60; setLeft(s);
    id.current = setInterval(() => {
      s -= 1; setLeft(s);
      if (s <= 0) { stop(); beep(); message.info('Hết giờ khối này'); }
    }, 1000);
  };
  const running = left != null;
  const mmss = running ? `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}` : `${min}:00`;
  return (
    <Button onClick={start} icon={running ? <PauseCircleOutlined /> : <PlayCircleOutlined />} className={running ? 'tabular-nums' : ''} type={running ? 'primary' : 'default'} ghost={running}>
      {running ? mmss : `Bắt đầu ${mmss}`}
    </Button>
  );
}
