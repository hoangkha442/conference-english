import { useEffect, useState } from 'react';
import { Button, Tag } from 'antd';
import { EyeOutlined, PauseOutlined, SoundOutlined, TranslationOutlined } from '@ant-design/icons';
import { canSpeak, speak, stopSpeaking } from '../speech.js';
import { useStore } from '../store.js';

const plain = (t) => t.replace(/[{}]/g, '');
/** Tô màu các từ của buổi (viết trong {ngoặc nhọn}). */
function Marked({ text }) {
  return text.split(/(\{[^}]*\})/).map((x, k) => (x.startsWith('{')
    ? <mark key={k} className="rounded-sm bg-primary-soft px-0.5 font-semibold text-primary">{x.slice(1, -1)}</mark>
    : <span key={k}>{x}</span>));
}

/**
 * Đoạn văn mẫu dùng hết từ của buổi. test = true: hiện bản Việt, che bản Anh để tự nói lại.
 */
export default function ModelParagraph({ para, test, title, count }) {
  const s = useStore();
  const [shown, setShown] = useState(false);
  const [vi, setVi] = useState(false);
  const [playing, setPlaying] = useState(false);
  useEffect(() => () => stopSpeaking(), []);
  const hidden = test && !shown;
  const [qEn, qVi] = para.q ? para.q.split(' = ') : [];

  const play = () => {
    if (playing) { stopSpeaking(); setPlaying(false); return; }
    setPlaying(true);
    speak([...(qEn && !qEn.startsWith('(') ? [qEn] : []), plain(para.en)], { rate: s.preferences.rate, onEnd: () => setPlaying(false) });
  };

  return (
    <div className="rounded-lg border border-line bg-page p-3.5">
      <div className="mb-2 flex flex-wrap items-center gap-2">
        <span className="text-xs font-semibold uppercase tracking-wide text-ink-3">{title}</span>
        {count > 0 && <Tag color="blue" className="m-0">dùng đủ {count} từ</Tag>}
        <span className="flex gap-1 sm:ml-auto">
          {canSpeak && !hidden && <Button size="small" icon={playing ? <PauseOutlined /> : <SoundOutlined />} onClick={play}>{playing ? 'Dừng' : 'Nghe'}</Button>}
          {!test && <Button size="small" icon={<TranslationOutlined />} onClick={() => setVi((x) => !x)}>{vi ? 'Ẩn bản dịch' : 'Bản dịch'}</Button>}
        </span>
      </div>
      {qEn && (
        <div className="mb-2 rounded-md bg-white px-3 py-2 text-[13px]">
          <span className="font-semibold text-ink-2">Câu hỏi: </span>
          <span className="text-ink">{test ? qVi : qEn}</span>
          {!test && <span className="text-ink-3"> · {qVi}</span>}
        </div>
      )}
      {test && <p className="mt-0 mb-2 leading-relaxed text-ink-2"><Marked text={para.vi} /></p>}
      {hidden ? (
        <button type="button" onClick={() => setShown(true)} className="flex w-full cursor-pointer items-center gap-2 rounded-md border border-dashed border-primary-border bg-primary-soft px-2.5 py-1.5 text-left text-[13px] text-primary">
          <EyeOutlined /> Nói lại cả đoạn bằng tiếng Anh, rồi bấm để xem
        </button>
      ) : (
        <p className="m-0 leading-relaxed text-ink"><Marked text={para.en} /></p>
      )}
      {vi && !test && <p className="mt-2 mb-0 border-t border-line pt-2 leading-relaxed text-ink-2"><Marked text={para.vi} /></p>}
    </div>
  );
}
