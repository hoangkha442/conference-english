import { useState } from 'react';
import { Button, Card, Segmented, Tag } from 'antd';
import { DownloadOutlined, EyeOutlined, SoundOutlined } from '@ant-design/icons';
import { ankiText } from '../lib.js';

/** Đọc tiếng Anh bằng giọng có sẵn của trình duyệt (bỏ phần trong ngoặc tròn, vd "(0.527)"). */
export const canSpeak = typeof window !== 'undefined' && 'speechSynthesis' in window;
export function speak(text) {
  const synth = window.speechSynthesis;
  synth.cancel();
  const u = new SpeechSynthesisUtterance(text.replace(/\s*\([^)]*\)/g, '').replace(/[…]/g, ''));
  u.lang = 'en-US';
  u.rate = 0.9;
  const v = synth.getVoices().find((x) => x.lang === 'en-US') || synth.getVoices().find((x) => x.lang.startsWith('en'));
  if (v) u.voice = v;
  synth.speak(u);
}

/** Từ vựng + câu mẫu của buổi. Chế độ "Tự kiểm tra": hiện tiếng Việt, che tiếng Anh, bấm để mở. */
export default function LessonCard({ lesson, i }) {
  const review = lesson.kind === 'review';
  const [test, setTest] = useState(review);
  const [open, setOpen] = useState(() => new Set());
  const reveal = (k) => setOpen((s) => new Set(s).add(k));

  const download = () => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([ankiText(lesson)], { type: 'text/plain;charset=utf-8' }));
    a.download = `anki-buoi-${String(i + 1).padStart(3, '0')}.txt`;
    a.click();
  };

  const Item = ({ k, en, vi, big }) => {
    const hidden = test && !open.has(k);
    const enNode = hidden ? (
      <button type="button" onClick={() => reveal(k)} className="group flex w-full cursor-pointer items-center gap-2 rounded-md border border-dashed border-primary-border bg-primary-soft px-2.5 py-1 text-left text-[13px] text-primary">
        <EyeOutlined /> Nói to tiếng Anh, rồi bấm để xem
      </button>
    ) : (
      <span className="flex items-start gap-1.5">
        {canSpeak && (
          <button type="button" aria-label="Nghe phát âm" onClick={() => speak(en)} className="mt-0.5 shrink-0 cursor-pointer rounded border-0 bg-transparent p-0.5 text-ink-3 hover:bg-primary-soft hover:text-primary">
            <SoundOutlined />
          </button>
        )}
        <span className={`text-ink ${big ? 'font-medium' : 'font-semibold'}`}>{en}</span>
      </span>
    );
    return (
      <li className={`grid gap-1 border-b border-line py-2.5 last:border-b-0 ${big ? '' : 'sm:grid-cols-2 sm:gap-6'}`}>
        {test ? <><span className="text-ink-2">{vi}</span>{enNode}</> : <>{enNode}<span className="text-ink-2">{vi}</span></>}
      </li>
    );
  };

  const Section = ({ title, items, prefix, big }) => items.length > 0 && (
    <div>
      <div className="mb-1 flex items-center gap-2">
        <span className="text-xs font-semibold uppercase tracking-wide text-ink-3">{title}</span>
        <Tag className="m-0" variant="filled">{items.length}</Tag>
      </div>
      <ul className="m-0 list-none p-0">
        {items.map(([en, vi], n) => <Item key={prefix + n} k={prefix + n} en={en} vi={vi} big={big} />)}
      </ul>
    </div>
  );

  return (
    <Card
      title={<div className="py-1"><div>{lesson.title}</div><div className="whitespace-normal text-[13px] font-normal text-ink-3">{review ? 'Che tiếng Anh, nhìn tiếng Việt, tự nói lại' : 'Bấm loa nghe, đọc to theo 2 lần, rồi chuyển sang Tự kiểm tra'}</div></div>}
      className={review ? 'border-l-[3px] border-l-warning' : 'border-l-[3px] border-l-primary'}
    >
      <div className="mb-4 flex flex-wrap items-center gap-2">
      <Segmented
        block
        className="w-full sm:w-80"
        value={test ? 'test' : 'read'}
        onChange={(v) => { setTest(v === 'test'); setOpen(new Set()); }}
        options={[{ label: 'Xem cả hai', value: 'read' }, { label: 'Tự kiểm tra', value: 'test' }]}
      />
      {!review && <Button icon={<DownloadOutlined />} onClick={download} className="sm:ml-auto">Tải thẻ Anki</Button>}
      </div>
      <div className="space-y-5">
        <Section title="Từ & cụm từ" items={lesson.v} prefix="v" />
        <Section title="Câu mẫu" items={lesson.s} prefix="s" big />
      </div>
      {!review && (
        <p className="mt-4 mb-0 text-[13px] text-ink-3">
          Tải thẻ Anki → mở Anki → File → Import → chọn file vừa tải → Import. Thẻ tự vào deck “Conference English”. Chỗ [ngoặc vuông] thay bằng thông tin của bạn.
        </p>
      )}
    </Card>
  );
}
