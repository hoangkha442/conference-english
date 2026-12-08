import { useState } from 'react';
import { App as AntApp, Button, Card, Collapse, Segmented, Tag } from 'antd';
import { CopyOutlined, EyeOutlined, PauseOutlined, SoundOutlined } from '@ant-design/icons';
import { PARTS, TOTAL_SEC, scriptOf, linesOf, secUpTo, mmss } from '../talk.js';
import { dateOf, dm, todayIdx } from '../lib.js';
import { canSpeak, speak, stopSpeaking } from '../speech.js';
import { PageHead } from '../components/ui.jsx';

/** Trạng thái của phần n theo ngày hôm nay: học trong tuần n (T2–T6), kiểm tra CN. */
function statusOf(n, ti) {
  const start = (n - 1) * 7;
  if (ti > start + 6) return { k: 'done', label: 'Đã học', color: 'green' };
  if (ti >= start) return { k: 'now', label: ti - start < 5 ? `Đang học · Đoạn ${ti - start + 1}/5` : 'Tuần này · ôn & kiểm tra', color: 'orange' };
  return { k: 'next', label: `Tuần ${n} · từ ${dm(dateOf(start))}`, color: 'default' };
}

export default function Talk() {
  const { message } = AntApp.useApp();
  const ti = todayIdx();
  const [test, setTest] = useState(false);
  const [open, setOpen] = useState(() => new Set());
  const [playing, setPlaying] = useState(null);
  const cur = PARTS.find((p) => statusOf(p.n, ti).k === 'now') || PARTS.find((p) => statusOf(p.n, ti).k === 'next');
  const [active, setActive] = useState(cur ? [String(cur.n)] : []);
  const learned = PARTS.filter((p) => statusOf(p.n, ti).k === 'done');

  const play = (key, lines) => {
    if (playing === key) { stopSpeaking(); setPlaying(null); return; }
    setPlaying(key);
    speak(lines, { onEnd: () => setPlaying(null) });
  };
  const copyAll = async () => {
    const text = PARTS.map((p) => `PHẦN ${p.n} · ${p.title} (slide ${p.slides})\n${linesOf(p.n).map(([en]) => en).join('\n')}`).join('\n\n');
    await navigator.clipboard.writeText(text);
    message.success('Đã sao chép kịch bản tiếng Anh');
  };

  const Line = ({ k, en, vi, bridge, next }) => {
    const hidden = test && !open.has(k);
    return (
      <li className="border-b border-line py-2 last:border-b-0">
        {hidden ? (
          <>
            <div className="text-ink-2">{vi}</div>
            <button type="button" onClick={() => setOpen((s) => new Set(s).add(k))} className="mt-1 flex w-full cursor-pointer items-center gap-2 rounded-md border border-dashed border-primary-border bg-primary-soft px-2.5 py-1 text-left text-[13px] text-primary">
              <EyeOutlined /> Nói to tiếng Anh, rồi bấm để xem
            </button>
          </>
        ) : (
          <>
            <div className="flex items-start gap-1.5">
              {canSpeak && <button type="button" aria-label="Nghe" onClick={() => speak(en)} className="mt-0.5 shrink-0 cursor-pointer rounded border-0 bg-transparent p-0.5 text-ink-3 hover:bg-primary-soft hover:text-primary"><SoundOutlined /></button>}
              <span className="font-medium text-ink">{en}</span>
            </div>
            <div className="pl-6 text-[13px] text-ink-2">{vi}</div>
          </>
        )}
        {bridge && <Tag color="blue" className="mt-1.5 ml-6">Câu nối → Phần {next.n}: {next.title}</Tag>}
      </li>
    );
  };

  const items = PARTS.map((p) => {
    const st = statusOf(p.n, ti), sc = scriptOf(p.n), all = linesOf(p.n), next = PARTS[p.n];
    return {
      key: String(p.n),
      label: (
        <div className="flex items-start gap-3">
          <span className={`grid size-7 shrink-0 place-items-center rounded-full text-[13px] font-semibold ${st.k === 'done' ? 'bg-success text-white' : st.k === 'now' ? 'bg-warning text-white' : 'bg-primary-soft text-primary'}`}>{p.n}</span>
          <div className="min-w-0">
            <div className="font-semibold text-ink">{p.title}</div>
            <div className="text-[13px] font-normal text-ink-3">Slide {p.slides} · ~{mmss(p.sec)} · hết phần này: {mmss(secUpTo(p.n))}</div>
          </div>
        </div>
      ),
      extra: <Tag color={st.color} className="m-0 hidden sm:inline-block">{st.label}</Tag>,
      children: (
        <div className="space-y-4 pl-0 sm:pl-10">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[13px] text-ink-2">{p.why}</span>
            <Tag color={st.color} className="m-0 sm:hidden">{st.label}</Tag>
            {canSpeak && <Button size="small" className="sm:ml-auto" icon={playing === p.n ? <PauseOutlined /> : <SoundOutlined />} onClick={() => play(p.n, all.map(([en]) => en))}>{playing === p.n ? 'Dừng' : 'Nghe cả phần'}</Button>}
          </div>
          {p.n > 1 && <div className="rounded-md bg-page px-3 py-2 text-[13px] text-ink-3">Nối từ Phần {p.n - 1}: “{linesOf(p.n - 1).at(-1)[0]}”</div>}
          {sc.map((x) => (
            <div key={x.d}>
              <div className="text-xs font-semibold uppercase tracking-wide text-ink-3">Đoạn {x.d + 1} · {x.day} <span className="font-normal normal-case">(T{x.d + 2}, {dm(dateOf((p.n - 1) * 7 + x.d))})</span></div>
              <ul className="m-0 list-none p-0">
                {x.lines.map(([en, vi], m) => {
                  const last = x.d === 4 && m === x.lines.length - 1 && next;
                  return <Line key={m} k={`${p.n}-${x.d}-${m}`} en={en} vi={vi} bridge={last} next={next} />;
                })}
              </ul>
            </div>
          ))}
        </div>
      ),
    };
  });

  return (
    <>
      <PageHead eyebrow="Kịch bản" title="Bài nói của bạn" />
      <div className="space-y-4">
        <Card>
          <p className="mt-0 text-ink-2">
            Bài nói chia <b className="text-ink">8 phần, khoảng {Math.round(TOTAL_SEC / 60)} phút</b>, theo đúng mạch của bài báo:
            vấn đề → khoảng trống → câu hỏi → thiết kế → thí nghiệm → kết quả → phân tích → khuyến nghị.
            Mỗi tuần (1–8) học 1 phần, mỗi ngày 1 đoạn; câu cuối mỗi phần nối sang phần sau.
            Hết tuần 9 ({dm(dateOf(62))}) bạn nói được cả bài, còn khoảng 8 tuần để bỏ script, luyện hỏi đáp và tổng duyệt.
          </p>
          <div className="mb-1 flex h-2.5 overflow-hidden rounded-full bg-page">
            {PARTS.map((p) => {
              const st = statusOf(p.n, ti);
              return <div key={p.n} title={`Phần ${p.n}: ${p.title}`} style={{ width: `${(p.sec / TOTAL_SEC) * 100}%` }} className={`border-r-2 border-white last:border-r-0 ${st.k === 'done' ? 'bg-success' : st.k === 'now' ? 'bg-warning' : 'bg-primary-border'}`} />;
            })}
          </div>
          <div className="flex justify-between text-[13px] text-ink-3">
            <span>Đã học {learned.length}/8 phần</span>
            <span>{learned.length ? `nói được ~${mmss(secUpTo(learned.at(-1).n))}` : 'bắt đầu từ Phần 1'}</span>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <Segmented value={test ? 'test' : 'read'} onChange={(v) => { setTest(v === 'test'); setOpen(new Set()); }}
              options={[{ label: 'Xem cả hai', value: 'read' }, { label: 'Tự kiểm tra', value: 'test' }]} />
            <Button icon={<CopyOutlined />} onClick={copyAll} className="sm:ml-auto">Sao chép kịch bản</Button>
            {canSpeak && <Button icon={playing === 'all' ? <PauseOutlined /> : <SoundOutlined />} onClick={() => play('all', PARTS.flatMap((p) => linesOf(p.n).map(([en]) => en)))}>{playing === 'all' ? 'Dừng' : 'Nghe cả bài'}</Button>}
          </div>
          <p className="mt-3 mb-0 text-[13px] text-ink-3">Chỗ [ngoặc vuông] thay bằng thông tin của bạn. Từ tuần 10, chép kịch bản sang ghi chú slide và rút dần còn từ khóa.</p>
        </Card>
        <Collapse activeKey={active} onChange={setActive} items={items} className="bg-white [&_.ant-collapse-title]:min-w-0" expandIconPlacement="end" />
      </div>
    </>
  );
}
