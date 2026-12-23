import { useState } from 'react';
import { Button, Checkbox, Progress } from 'antd';
import { ArrowRightOutlined, AudioOutlined, CheckOutlined, CompassOutlined, PlayCircleFilled } from '@ant-design/icons';
import { DAY_CHECKLIST, DAYS, PHASES, WEEKS } from '../data.js';
import { useStore, setState } from '../store.js';
import { doneCount, go, TOTAL } from '../lib.js';
import { contentFor, nextLesson, titleFor } from '../learning.js';
import { PageHead } from '../components/ui.jsx';

const PHASE_COPY = [
  { name: 'Xây nền tự tin', desc: 'Từ giới thiệu bản thân đến trình bày thiết kế nghiên cứu. Mỗi tuần ghép thêm một phần của bài nói.', goal: 'Nói được nửa đầu bài: mở đầu, nghiên cứu trước, câu hỏi và thiết kế.' },
  { name: 'Ghép thành bài nói', desc: 'Đi từ thí nghiệm đến kết luận, rồi kết nối các phần thành một câu chuyện trọn vẹn.', goal: 'Ghép đủ 8 phần. Thử nói toàn bài với câu mẫu hoặc từ khóa.' },
  { name: 'Làm chủ câu chuyện', desc: 'Giảm dần câu mẫu, tăng phản xạ. Tập trả lời những câu hỏi thật về nghiên cứu của bạn.', goal: 'Nói với slide và trả lời câu hỏi bằng ý của mình.' },
  { name: 'Sẵn sàng lên sân khấu', desc: 'Luyện trong điều kiện gần thực tế, sửa vài điểm quan trọng và giữ phong độ.', goal: 'Tự tin trình bày, kiểm soát thời gian và xử lý hỏi đáp.' },
];

export default function Roadmap() {
  const s = useStore();
  const current = nextLesson(s);
  const currentWeek = Math.floor(current / 7) + 1;
  const [phase, setPhase] = useState(PHASES.find((p) => currentWeek >= p.weeks[0] && currentWeek <= p.weeks[1])?.n || 1);
  const count = doneCount(s);
  const copy = PHASE_COPY[phase - 1];
  return <div className="animate-in"><PageHead eyebrow="MỘT HÀNH TRÌNH, TỪNG BƯỚC VỪA SỨC" title="Từ câu đầu tiên đến sân khấu" desc="17 tuần nội dung. Học theo tiến độ của bạn, quay lại bất cứ bài nào bạn cần." /><section className="roadmap-overview panel"><div><h2>{count ? `Bạn đã đi qua ${count} buổi học` : 'Một câu đầu tiên là đủ để bắt đầu'}</h2><p>{count}/{TOTAL} buổi · {Math.round(count / TOTAL * 100)}% hành trình đã hoàn thành</p><Progress percent={Math.round(count / TOTAL * 100)} showInfo={false} size="small" strokeColor="#85a46e" /><p>Mỗi buổi hoàn thành sẽ tự cập nhật ở đây. Các bài luôn mở để bạn tự chọn.</p></div><Button type="primary" icon={<PlayCircleFilled />} onClick={() => go(`hoc/${current}/daily`)}>Tiếp tục buổi {current + 1}</Button></section><div className="phase-tabs" role="tablist" aria-label="Giai đoạn học">{PHASES.map((p) => <button className={`phase-tab ${phase === p.n ? 'active' : ''}`} role="tab" aria-selected={phase === p.n} key={p.n} onClick={() => setPhase(p.n)}><span>CHẶNG 0{p.n}</span><strong>{PHASE_COPY[p.n - 1].name}</strong><small>Tuần {p.weeks[0]}–{p.weeks[1]}</small></button>)}</div><div className="roadmap-description"><CompassOutlined /><span><strong>{copy.name}.</strong> {copy.desc}<br />Đích đến: {copy.goal}</span></div><div role="tabpanel" aria-label={`Chặng ${phase}`}>{WEEKS.filter((week) => week.phase === phase).map((week) => { const base = (week.n - 1) * 7; const done = Array.from({ length: 7 }, (_, d) => s.done[base + d]).filter(Boolean).length; return <section className="roadmap-week" key={week.n}><div className="week-heading"><span className="stage-badge">{String(week.n).padStart(2, '0')}</span><div><h2>{week.title.replace(/ — .*/, '')}</h2><p>Tuần {week.n} · {done}/7 buổi đã hoàn thành</p></div><span className={`mini-pill ${done === 7 ? 'green' : 'purple'}`}>{done === 7 ? <><CheckOutlined /> ĐÃ HOÀN THÀNH</> : week.n === currentWeek ? 'CHẶNG ĐANG HỌC' : 'TỰ DO KHÁM PHÁ'}</span></div><div className="roadmap-days">{week.days.map((_, d) => { const i = base + d; const lesson = contentFor(i); return <a href={`#/ngay/${i}`} className={`roadmap-day ${s.done[i] ? 'complete' : ''} ${i === current ? 'current' : ''}`} aria-current={i === current ? 'step' : undefined} key={i}><div className="roadmap-day-top"><span>{DAYS[d]}</span>{s.done[i] ? <CheckOutlined /> : <AudioOutlined />}</div><span className="roadmap-day-num">{s.done[i] ? <CheckOutlined /> : String(i + 1).padStart(2, '0')}</span><h3>{titleFor(i).replace(/^KIỂM TRA[^:]*:\s*/, '').replace(/^TỔNG DUYỆT \d+:\s*/, '').split(';')[0]}</h3><span className="roadmap-day-bottom">{d === 6 ? 'Ghép bài & thử sức' : `${Math.min(lesson.sentences.length, 5)} câu để luyện`}<ArrowRightOutlined /></span></a>; })}</div></section>; })}</div><section className="checklist-panel panel"><h2>Trước khi bước lên sân khấu</h2>{DAY_CHECKLIST.map((text, index) => <label className="checklist-row" key={text}><Checkbox checked={!!s.prep['f' + index]} onChange={(event) => setState((x) => { x.prep['f' + index] = event.target.checked; })} /><span className={s.prep['f' + index] ? 'line-through opacity-60' : ''}>{text}</span></label>)}</section></div>;
}
