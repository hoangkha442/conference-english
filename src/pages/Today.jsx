import { useEffect, useRef, useState } from 'react';
import { Alert, Button, Card, Checkbox, Collapse, Progress, Result, Tag } from 'antd';
import { CheckOutlined, ClockCircleOutlined, ExportOutlined, FlagOutlined, LeftOutlined, RightOutlined, SoundOutlined } from '@ant-design/icons';
import { WEEKS, PREP } from '../data.js';
import { useStore, setState } from '../store.js';
import { TOTAL, DAY_FULL, dateOf, fmt, todayIdx, phaseOf, isTestDay, planFor, lessonFor, doneCount, go } from '../lib.js';
import { Example, Label, CopyPrompt, TimerButton } from '../components/ui.jsx';
import LessonCard from '../components/LessonCard.jsx';
import { PARTS, partOfWeek, secUpTo, TOTAL_SEC, mmss } from '../talk.js';

export default function Today({ i }) {
  const ti = todayIdx();
  if (i < 0) return <Prep ti={ti} />;
  if (i >= TOTAL) return (
    <Card>
      <Result status="success" title="Hoàn thành lộ trình"
        subTitle="Bạn đã đi hết 17 tuần. Xem lại tiến độ và so video tổng duyệt với bản baseline."
        extra={<Button type="primary" href="#/tien-do">Xem tiến độ</Button>} />
    </Card>
  );
  return <Session i={i} ti={ti} />;
}

/** Vị trí của buổi hôm nay trong bài nói: phần nào, đoạn nào. */
function TalkStrip({ wn, d }) {
  const p = partOfWeek(wn);
  const box = (children) => (
    <a href="#/bai-noi" className="mt-4 block rounded-lg border border-primary-border bg-primary-soft p-3 text-ink no-underline hover:border-primary hover:text-ink">{children}</a>
  );
  if (!p) return wn >= 9 ? box(
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px]">
      <SoundOutlined className="text-primary" />
      <span><b className="font-semibold">Bài nói đã đủ 8 phần</b> · khoảng {Math.round(TOTAL_SEC / 60)} phút</span>
      <span className="text-primary sm:ml-auto">Mở kịch bản →</span>
    </div>,
  ) : null;
  return box(
    <>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px]">
        <span className="font-semibold text-primary">Bài nói · Phần {p.n}/8</span>
        <span className="font-medium">{p.title} (slide {p.slides})</span>
        <span className="text-primary sm:ml-auto">Xem cả bài →</span>
      </div>
      <div className="mt-2 grid grid-cols-5 gap-1">
        {p.days.map((t, k) => <div key={k} title={t} className={`h-1.5 rounded-full ${k < d || d >= 5 ? 'bg-primary' : k === d ? 'bg-warning' : 'bg-white'}`} />)}
      </div>
      <div className="mt-1.5 text-[13px] text-ink-2">
        {d < 5 ? <>Hôm nay: <b className="font-medium text-ink">Đoạn {d + 1} – {p.days[d]}</b></> : d === 5 ? <>Hôm nay: nói liền cả Phần {p.n}</> : <>Kiểm tra: từ đầu bài đến hết Phần {p.n} (~{mmss(secUpTo(p.n))})</>}
        {p.n < 8 && d === 4 && <> · câu cuối nối sang Phần {p.n + 1}: {PARTS[p.n].title}</>}
      </div>
    </>,
  );
}

function Session({ i, ti }) {
  const s = useStore();
  const wn = Math.floor(i / 7) + 1, d = i % 7, week = WEEKS[wn - 1], ph = phaseOf(wn);
  const blocks = planFor(i);
  const lesson = lessonFor(i);
  const doneSet = new Set(s.blocks[i] || []);
  const allDone = !!s.done[i] || blocks.every((b) => doneSet.has(b.id));
  const isDone = (b) => allDone || doneSet.has(b.id);
  const nDone = blocks.filter(isDone).length;
  const total = blocks.reduce((x, b) => x + b.min, 0);
  const test = isTestDay(wn, d);
  const isToday = i === ti;

  const firstOpen = blocks.findIndex((b) => !isDone(b));
  const [open, setOpen] = useState(firstOpen >= 0 ? [blocks[firstOpen].id] : []);
  const doneRef = useRef(null);
  const [justFinished, setJustFinished] = useState(false);
  useEffect(() => { if (justFinished) doneRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' }); }, [justFinished]);

  const finish = (id) => {
    const list = new Set(doneSet); list.add(id);
    const complete = blocks.every((b) => list.has(b.id));
    setState((x) => { x.blocks[i] = [...list]; if (complete) x.done[i] = true; });
    const next = blocks.find((b) => !list.has(b.id));
    setOpen(next ? [next.id] : []);
    if (complete) setJustFinished(true);
    else setTimeout(() => document.querySelector('.blk-' + next.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 250);
  };
  const undo = () => { setState((x) => { x.done[i] = false; x.blocks[i] = []; }); setOpen([blocks[0].id]); setJustFinished(false); };

  const items = blocks.map((b, k) => {
    const done = isDone(b);
    return {
      key: b.id,
      className: 'blk-' + b.id,
      label: (
        <div className="flex items-start gap-3">
          <span className={`grid size-7 shrink-0 place-items-center rounded-full text-[13px] font-semibold ${done ? 'bg-success text-white' : 'bg-primary-soft text-primary'}`}>
            {done ? <CheckOutlined /> : k + 1}
          </span>
          <div className="min-w-0">
            <div className={`font-semibold ${done ? 'text-ink-3' : 'text-ink'}`}>{b.name}</div>
            {b.task && <div className="truncate text-[13px] font-normal text-ink-3">{b.task}</div>}
          </div>
        </div>
      ),
      extra: <Tag className="m-0" variant="filled">{b.min} phút</Tag>,
      children: (
        <div className="space-y-4 pl-0 sm:pl-10">
          <Example ex={b.example} />
          {b.task && (
            <div className="rounded-lg border border-line bg-page p-3.5">
              <Label>{b.taskLabel || 'Nhiệm vụ'}</Label>
              <div className="font-medium">{b.task}</div>
              {b.use && (
                <div className="mt-3 border-t border-line pt-3">
                  <div className="mb-1.5 text-[13px] text-ink-2">Cố dùng các cụm của hôm nay:</div>
                  <div className="flex flex-wrap gap-1.5">{b.use.map((u) => <Tag key={u} color="blue" className="m-0">{u}</Tag>)}</div>
                </div>
              )}
            </div>
          )}
          <div>
            <Label>Cách làm</Label>
            <ol className="m-0 list-none space-y-2 p-0">
              {b.steps.map((t, n) => (
                <li key={n} className="flex gap-2.5">
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full border border-line bg-white text-[11px] font-semibold text-ink-2">{n + 1}</span>
                  <span className="text-ink-2">{t}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="flex flex-wrap gap-2 border-t border-line pt-4">
            <TimerButton min={b.min} />
            {b.prompt != null && <CopyPrompt k={b.prompt} />}
            {b.link && (b.link[0].startsWith('http')
              ? <Button href={b.link[0]} target="_blank" rel="noopener noreferrer" icon={<ExportOutlined />} iconPlacement="end">{b.link[1]}</Button>
              : <Button href={b.link[0]}>{b.link[1]}</Button>)}
            {!done && <Button type="primary" icon={<CheckOutlined />} onClick={() => finish(b.id)} className="sm:ml-auto">Xong khối này</Button>}
          </div>
        </div>
      ),
    };
  });

  return (
    <div className="space-y-4">
      <Card className={test ? 'border-t-[3px] border-t-warning' : ''}>
        <div className="flex items-start gap-3">
          <Button shape="circle" icon={<LeftOutlined />} onClick={() => go(`ngay/${i - 1}`)} aria-label="Ngày trước" />
          <div className="min-w-0 flex-1 text-center">
            <div className="text-[13px] font-medium text-ink-3">
              {isToday && <span className="text-warning">Hôm nay · </span>}{DAY_FULL[d]}, {fmt(dateOf(i))}
            </div>
            <h1 className="mt-1 mb-0 text-xl font-semibold leading-snug sm:text-2xl">{week.title}</h1>
          </div>
          <Button shape="circle" icon={<RightOutlined />} onClick={() => go(`ngay/${i + 1}`)} aria-label="Ngày sau" />
        </div>
        <div className="mt-4 flex flex-wrap justify-center gap-1.5">
          <Tag color="blue" className="m-0">Tuần {wn}/17</Tag>
          <Tag className="m-0">Giai đoạn {ph.n}: {ph.title}</Tag>
          <Tag icon={<ClockCircleOutlined />} className="m-0">{total} phút</Tag>
          {test && <Tag color="orange" icon={<FlagOutlined />} className="m-0">Ngày kiểm tra</Tag>}
        </div>
        <div className="mt-4">
          <Progress percent={Math.round((nDone / blocks.length) * 100)} status={allDone ? 'success' : 'normal'} format={() => `${nDone}/${blocks.length}`} />
          <div className="flex justify-between text-[13px] text-ink-3"><span>khối đã xong</span><span>Buổi {i + 1}/{TOTAL}</span></div>
        </div>
        <TalkStrip wn={wn} d={d} />
        {week.note && <Alert className="mt-4" type="info" showIcon title={week.note} />}
        {!isToday && ti >= 0 && ti < TOTAL && (
          <div className="mt-4 text-center"><Button type="link" onClick={() => go('')}>Về buổi hôm nay</Button></div>
        )}
      </Card>

      {lesson && <LessonCard key={i} lesson={lesson} i={i}
        note={lesson.kind === 'new' && partOfWeek(wn) && d < 5 ? `Phần ${wn} · Đoạn ${d + 1}: ${partOfWeek(wn).days[d]}. Học câu ★ trước: nghe, đọc to 2 lần, rồi Tự kiểm tra.` : null} />}

      <Collapse
        items={items}
        activeKey={open}
        onChange={(k) => setOpen(k)}
        expandIconPlacement="end"
        size="large"
        className="overflow-hidden bg-white [&_.ant-collapse-title]:min-w-0"
      />

      {allDone && (
        <Card ref={doneRef}>
          <Result
            status="success"
            title={`Xong buổi ${i + 1}`}
            subTitle={`${doneCount(s)}/${TOTAL} buổi đã học.${test ? ' Đừng quên nhập điểm kiểm tra.' : ''}`}
            extra={[
              test
                ? <Button key="a" type="primary" href="#/tien-do">Nhập điểm tuần</Button>
                : <Button key="a" type="primary" onClick={() => go(`ngay/${i + 1}`)}>Xem trước buổi sau</Button>,
              <Button key="b" onClick={undo}>Đánh dấu chưa xong</Button>,
            ]}
          />
        </Card>
      )}
    </div>
  );
}

function Prep({ ti }) {
  const s = useStore();
  const n = PREP.filter((_, k) => s.prep[k]).length;
  return (
    <div className="space-y-4">
      <Card>
        <div className="text-[13px] font-medium text-warning">Còn {-ti} ngày đến buổi 1 · {fmt(dateOf(0))}</div>
        <h1 className="mt-1 mb-1 text-2xl font-semibold">Chuẩn bị trước buổi 1</h1>
        <p className="m-0 text-ink-2">Làm một lần, khoảng 30–45 phút.</p>
        <Progress className="mt-4" percent={Math.round((n / PREP.length) * 100)} format={() => `${n}/${PREP.length}`} />
      </Card>
      <Card styles={{ body: { padding: 8 } }}>
        {PREP.map((t, k) => (
          <label key={k} className="flex cursor-pointer gap-3 rounded-md px-3 py-2.5 hover:bg-page">
            <Checkbox checked={!!s.prep[k]} onChange={(e) => setState((x) => { x.prep[k] = e.target.checked; })} />
            <span className={s.prep[k] ? 'text-ink-3 line-through' : ''}>{t}</span>
          </label>
        ))}
      </Card>
      <Button type="primary" size="large" icon={<RightOutlined />} iconPlacement="end" onClick={() => go('ngay/0')}>Xem trước buổi 1</Button>
    </div>
  );
}
