import { useState } from 'react';
import { App, Button, Collapse, Segmented } from 'antd';
import { AudioOutlined, CheckOutlined, CopyOutlined, EyeOutlined, HeartFilled, HeartOutlined, SoundOutlined } from '@ant-design/icons';
import { PARTS, linesOf, scriptOf, TOTAL_SEC } from '../talk.js';
import { useStore } from '../store.js';
import { itemId, nextLesson, toggleSaved } from '../learning.js';
import { PageHead } from '../components/ui.jsx';
import { ListenButton } from '../components/learning-ui.jsx';
import { go } from '../lib.js';
import ModelParagraph from '../components/ModelParagraph.jsx';
import { PARAS } from '../paragraphs.js';

export default function Talk() {
  const s = useStore();
  const { message } = App.useApp();
  const [test, setTest] = useState(false);
  const [revealed, setRevealed] = useState(new Set());
  const currentWeek = Math.min(Math.floor(nextLesson(s) / 7) + 1, 8);
  const [active, setActive] = useState([String(currentWeek)]);
  const allLines = PARTS.flatMap((part) => linesOf(part.n).map(([en]) => en));
  const learnedLines = allLines.filter((en) => s.memory[itemId('s', en)]).length;
  const copy = async () => {
    try { await navigator.clipboard.writeText(PARTS.map((part) => `${part.title}\n${linesOf(part.n).map(([en]) => en).join('\n')}`).join('\n\n')); message.success('Đã sao chép toàn bộ bài nói'); }
    catch { message.info('Chưa sao chép được. Bạn có thể chọn trực tiếp nội dung câu để sao chép.'); }
  };
  const items = PARTS.map((part) => {
    const script = scriptOf(part.n);
    const lines = linesOf(part.n);
    const learned = lines.filter(([en]) => s.memory[itemId('s', en)]).length;
    return {
      key: String(part.n),
      label: <div className="talk-part-heading"><span className="icon-tile purple">{learned === lines.length ? <CheckOutlined /> : String(part.n).padStart(2, '0')}</span><div><h2>{part.title}</h2><p>Slide {part.slides} · khoảng {Math.round(part.sec / 60 * 10) / 10} phút · {learned}/{lines.length} câu đã luyện</p></div></div>,
      children: <div><div className="talk-actions"><ListenButton text={lines.map(([en]) => en)} label="Nghe cả phần" /><Button type="primary" ghost icon={<AudioOutlined />} onClick={() => go(`hoc/${(part.n - 1) * 7}/listen`)}>Luyện từ đoạn đầu</Button></div>{script.map((chunk) => { const day = (part.n - 1) * 7 + chunk.d; const para = PARAS[`${part.n}-${chunk.d}`]; return <div className="talk-script" key={chunk.d}><div className="talk-script-title"><span>ĐOẠN {chunk.d + 1} · {chunk.day}</span><a href={`#/hoc/${day}/listen`}>Luyện đoạn này ↗</a></div>{chunk.lines.map(([en, vi], index) => { const id = itemId('s', en); const k = `${part.n}-${chunk.d}-${index}`; const hidden = test && !revealed.has(k); const saved = s.saved.includes(id); return <div className="talk-line" key={id}><ListenButton text={en} size="small" label="" /><div>{hidden ? <><p>{vi}</p><Button size="small" type="dashed" icon={<EyeOutlined />} onClick={() => setRevealed((old) => new Set(old).add(k))}>Tôi đã nói · Xem câu mẫu</Button></> : <><p lang="en">{en}</p><small>{vi}</small></>}</div><button className={`save-button ${saved ? 'saved' : ''}`} aria-label={saved ? `Bỏ lưu ${en}` : `Lưu ${en}`} aria-pressed={saved} onClick={() => toggleSaved(id)}>{saved ? <HeartFilled /> : <HeartOutlined />}</button></div>; })}{para && <details className="talk-para"><summary className="cursor-pointer text-xs text-secondary">Mở đoạn mẫu dùng từ vựng trong ngữ cảnh</summary><div className="mt-4"><ModelParagraph key={`${part.n}-${chunk.d}-${test}`} para={para} test={test} title="Đoạn mẫu mở rộng" count={0} /></div></details>}</div>; })}</div>,
    };
  });
  return <div className="animate-in"><PageHead eyebrow="NGHE THÀNH NHỊP · NÓI THÀNH CÂU" title="Tiếng Anh, bằng giọng của bạn" desc="8 phần của bài nói nghiên cứu. Chọn một đoạn, nghe kỹ rồi nói lại." extra={<Button type="primary" icon={<AudioOutlined />} onClick={() => go(`hoc/${nextLesson(s)}/listen`)}>Luyện câu hôm nay</Button>} /><section className="talk-intro"><span className="icon-tile purple"><SoundOutlined /></span><div><h2>Một câu chuyện, từ mở đầu đến kết luận</h2><p>{learnedLines}/{allLines.length} câu đã luyện · {PARTS.length} phần · giọng mẫu khoảng {Math.round(TOTAL_SEC / 60)} phút<br />Chỗ [ngoặc vuông] là thông tin bạn cần thay khi nói. Nghe để bắt nhịp, rồi diễn đạt theo cách của mình.</p></div></section><div className="filter-bar"><Segmented value={test ? 'recall' : 'read'} options={[{ value: 'read', label: 'Nghe & xem câu' }, { value: 'recall', label: 'Che câu, tự nói' }]} onChange={(value) => { setTest(value === 'recall'); setRevealed(new Set()); }} /><div className="talk-actions mb-0"><ListenButton text={allLines} label="Nghe toàn bài" /><Button icon={<CopyOutlined />} onClick={copy}>Sao chép</Button></div></div><Collapse activeKey={active} onChange={setActive} items={items} expandIconPlacement="end" className="bg-white" /></div>;
}
