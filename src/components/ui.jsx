import { App, Button, Tag } from 'antd';
import { BulbOutlined, CheckCircleFilled, CloseCircleFilled, CopyOutlined } from '@ant-design/icons';
import { PROMPTS } from '../data.js';

/* ---------- tiêu đề trang ---------- */
export function PageHead({ eyebrow, title, desc, extra }) {
  return (
    <div className="page-heading">
      <div>
        {eyebrow && <div className="eyebrow">{eyebrow}</div>}
        <h1>{title}</h1>
        {desc && <p>{desc}</p>}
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
  const copy = async () => {
    try { await navigator.clipboard.writeText(PROMPTS[k][1]); message.success('Đã sao chép prompt'); }
    catch { message.info('Chưa sao chép được. Bạn có thể chọn và sao chép nội dung prompt bên dưới.'); }
  };
  return <Button icon={<CopyOutlined />} onClick={copy} {...rest}>{label}</Button>;
}
