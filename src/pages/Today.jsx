import { useState } from 'react';
import { App, Button, Segmented } from 'antd';
import { ArrowRightOutlined, AudioOutlined, BookOutlined, CheckOutlined, ClockCircleOutlined, FireOutlined, PlayCircleFilled, ReloadOutlined, RiseOutlined, RightOutlined, SoundOutlined, StarFilled, ThunderboltOutlined } from '@ant-design/icons';
import { useStore, setState } from '../store.js';
import { TOTAL, doneCount, go } from '../lib.js';
import { activityStreak, contentFor, dueItems, localDay, nextLesson, titleFor } from '../learning.js';
import { speak, canSpeak } from '../speech.js';
import { MicrophoneArt } from '../components/learning-ui.jsx';

export default function Today({ i: selected }) {
  const s = useStore();
  const { message } = App.useApp();
  const i = selected ?? nextLesson(s);
  const wn = Math.floor(i / 7) + 1;
  const lesson = contentFor(i);
  const due = dueItems(s);
  const minutes = s.preferences.minutes;
  const wordCount = Math.min(lesson.words.length, minutes === 10 ? 5 : 10);
  const sentenceCount = Math.min(lesson.sentences.length, minutes === 10 ? 3 : minutes === 20 ? 5 : 8);
  const savedSession = s.session?.day === i && s.session?.mode === 'daily' && s.session.index > 0;
  const studied = Object.values(s.memory);
  const words = studied.filter((entry) => entry.kind === 'v').length;
  const sentences = studied.filter((entry) => entry.kind === 's').length;
  const nDone = doneCount(s);
  const today = s.activity[localDay()];
  const goalSeconds = minutes * 60;
  const weekDates = Array.from({ length: 7 }, (_, index) => {
    const date = new Date(); const d = (date.getDay() + 6) % 7;
    date.setDate(date.getDate() - d + index);
    return date;
  });
  const weekCount = weekDates.filter((date) => s.activity[localDay(date)]).length;
  const quote = lesson.sentences.find((item) => item.star) || lesson.sentences[0];
  const [showTranslation, setShowTranslation] = useState(false);
  const steps = [
    { n: '01', title: 'Nạp một chút từ mới', desc: `${wordCount} từ & cụm từ trong ngữ cảnh`, icon: <BookOutlined />, color: 'green', mode: 'vocab', time: minutes === 10 ? 3 : 5 },
    { n: '02', title: 'Nghe kỹ, nói thành câu', desc: `${sentenceCount} câu mẫu · nghe và nhắc lại`, icon: <SoundOutlined />, color: 'purple', mode: 'listen', time: minutes === 10 ? 4 : minutes === 20 ? 10 : 15 },
    { n: '03', title: 'Thử nói không nhìn', desc: 'Nhìn ý tiếng Việt, tự nói tiếng Anh', icon: <AudioOutlined />, color: 'peach', mode: 'recall', time: minutes === 10 ? 3 : minutes === 20 ? 5 : 10 },
  ].filter((step) => step.mode !== 'vocab' || wordCount > 0);

  return (
    <div className="dashboard animate-in">
      <div className="welcome-row"><div><div className="eyebrow">MỖI NGÀY MỘT CHÚT, MỖI CHÚT MỘT BƯỚC XA</div><h1>{selected != null ? `Buổi học ${i + 1} của bạn` : 'Chào bạn, mình học một chút nhé'}<span className="hello-spark">✦</span></h1><p>{today ? 'Bạn đã dành thời gian cho tiếng Anh hôm nay. Tiếp tục theo nhịp của mình nhé.' : 'Không cần hoàn hảo. Chỉ cần tự tin hơn hôm qua một câu.'}</p></div><div className="welcome-badge"><span className="status-dot" /> Sẵn sàng cho một bước tiến</div></div>

      <div className="dashboard-columns">
        <div className="dashboard-main">
          <section className="hero-card">
            <div className="hero-copy"><div className="hero-eyebrow"><span className="tiny-pill"><span className="status-dot" /> {s.done[i] ? 'ÔN LẠI BÀI ĐÃ HỌC' : 'BUỔI HỌC DÀNH CHO BẠN'}</span><span>Tuần {wn} · Buổi {i + 1}</span></div><h2>Từng câu nhỏ.<br /><span>Tự tin hơn mỗi ngày.</span></h2><p>Học từ trong câu. Nghe để bắt nhịp.<br />Nói lại để biến kiến thức thành phản xạ.</p><div className="hero-session-title">{titleFor(i)}</div><div className="hero-meta"><span><ClockCircleOutlined /> Khoảng {minutes} phút</span>{wordCount > 0 && <span><BookOutlined /> {wordCount} cụm từ</span>}<span><AudioOutlined /> {sentenceCount} câu nói</span></div><Button type="primary" size="large" className="hero-cta" icon={<PlayCircleFilled />} onClick={() => go(`hoc/${i}/daily`)}>{savedSession ? 'Tiếp tục buổi học' : s.done[i] ? 'Luyện lại buổi này' : 'Bắt đầu buổi học'}<ArrowRightOutlined /></Button><span className="hero-footnote">{savedSession ? `Đã hoàn thành ${s.session.index}/${s.session.steps.length} lượt luyện` : 'Tập trung vào một việc, từng bước một.'}</span></div>
            <div className="hero-art"><MicrophoneArt /><span className="art-floating art-floating-top"><SoundOutlined /> Listen. Repeat.</span><span className="art-floating art-floating-bottom"><span className="little-check"><CheckOutlined /></span> You’ve got this!</span><span className="art-star star-one">✦</span><span className="art-star star-two">✧</span></div>
          </section>

          <div className="stats-row">
            {[{ icon: <FireOutlined />, value: activityStreak(s), label: 'ngày giữ nhịp', color: 'peach', hint: 'Một chút mỗi ngày' }, { icon: <BookOutlined />, value: words, label: 'cụm từ đã học', color: 'green', hint: 'Từ vựng có ngữ cảnh' }, { icon: <AudioOutlined />, value: sentences, label: 'câu đã luyện', color: 'purple', hint: 'Nói trọn câu, nhớ lâu hơn' }].map((stat) => <div className="stat-tile" key={stat.label}><span className={`icon-tile ${stat.color}`}>{stat.icon}</span><div><div className="stat-value">{stat.value}<span>{stat.label}</span></div><span className="stat-hint">{stat.hint}</span></div></div>)}
          </div>

          <section className="learning-plan"><div className="section-head"><div><span className="eyebrow">NHẸ NHÀNG MÀ CÓ ĐÍCH ĐẾN</span><h2>Hôm nay, học gì?</h2></div><Segmented aria-label="Thời lượng học" size="small" value={minutes} options={[10, 20, 30].map((value) => ({ value, label: `${value} phút` }))} onChange={(value) => setState((x) => { x.preferences.minutes = value; })} /></div><div className="plan-list">{steps.map((step) => <a href={`#/hoc/${i}/${step.mode}`} className="plan-row" key={step.n}><span className={`icon-tile ${step.color}`}>{step.icon}</span><div className="plan-row-copy"><h3>{step.title}</h3><p>{step.desc}</p></div><span className="plan-time">{step.time} phút</span><span className="plan-arrow"><ArrowRightOutlined /></span></a>)}</div><div className="plan-note"><span>✦</span> Các bước được nối sẵn trong buổi học. Bạn cũng có thể luyện riêng từng phần.</div></section>

          <section className="sentence-spotlight"><div className="spotlight-icon">“</div><div className="spotlight-body"><div className="section-head"><span className="eyebrow">MỘT CÂU ĐỂ MANG THEO HÔM NAY</span><button className="text-button" onClick={() => setShowTranslation((v) => !v)}>{showTranslation ? 'Ẩn nghĩa' : 'Xem nghĩa'}</button></div><p className="spotlight-sentence" lang="en">{quote?.en}</p>{showTranslation && <p className="spotlight-translation">{quote?.vi}</p>}<div className="spotlight-footer"><span>Nói to một lần. Thử dùng khi giới thiệu nghiên cứu.</span><button className="round-play" aria-label="Nghe câu hôm nay" disabled={!canSpeak} onClick={() => speak(quote?.en, { rate: s.preferences.rate, onError: () => message.info('Chưa phát được giọng đọc. Bạn có thể đọc to câu mẫu để luyện tiếp.') })}><SoundOutlined /></button></div></div></section>
        </div>

        <aside className="dashboard-rail">
          <section className="panel rhythm-panel"><div className="section-head"><h2>Nhịp học tuần này</h2><span className="small-icon"><RiseOutlined /></span></div><p className="panel-subtitle">Đều một chút, tiến xa một chút.</p><div className="week-dots">{weekDates.map((date, index) => { const done = !!s.activity[localDay(date)]; const isToday = localDay(date) === localDay(); return <div key={index} className={`week-day ${isToday ? 'today' : ''}`}><span>{['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'][index]}</span><span className={`day-bubble ${done ? 'done' : ''}`} title={`${date.toLocaleDateString('vi-VN')}: ${done ? 'Đã học' : 'Chưa học'}`}>{done ? <CheckOutlined /> : date.getDate()}</span><i /></div>; })}</div><div className="weekly-summary"><span><strong>{weekCount}</strong> ngày đã học</span><span>Mục tiêu <b>5 ngày</b></span></div><div className="progress-track"><span style={{ width: `${Math.min(weekCount / 5, 1) * 100}%` }} /></div><div className="rhythm-note"><span>🌱</span>{weekCount >= 5 ? 'Bạn đã đạt mục tiêu tuần. Một nhịp học rất tốt!' : weekCount ? 'Bạn đang xây một thói quen tốt. Cứ tiếp tục nhé.' : 'Một buổi học nhỏ là khởi đầu rất đẹp.'}</div></section>

          <section className={`review-panel ${due.length ? 'has-due' : 'is-clear'}`}><div className="review-top"><span className="icon-tile peach"><ReloadOutlined /></span><span className="mini-pill peach">ÔN ĐÚNG LÚC</span></div><h2>{due.length ? `${due.length} câu & cụm từ đang chờ` : 'Giữ những gì đã học'}</h2><p>{due.length ? 'Gặp lại một chút trước khi quên. Chỉ cần vài phút để nhớ chắc hơn.' : 'Câu còn khó sẽ quay lại ở đây. Việc ôn được sắp theo mức nhớ bạn tự đánh giá.'}</p><Button block onClick={() => go(`hoc/${i}/${due.length ? 'review' : 'recall'}`)}>{due.length ? 'Ôn nhanh 5 phút' : 'Thử nhớ câu hôm nay'}<ArrowRightOutlined /></Button></section>

          <section className="panel journey-panel"><div className="section-head"><h2>Chặng đường của bạn</h2><CompassIcon /></div><div className="journey-stage"><span className="stage-badge">{Math.min(Math.floor(i / 7) + 1, 17).toString().padStart(2, '0')}</span><div><span>ĐANG KHÁM PHÁ</span><h3>{wn <= 4 ? 'Xây nền tự tin' : wn <= 9 ? 'Ghép thành bài nói' : wn <= 13 ? 'Làm chủ câu chuyện' : 'Sẵn sàng lên sân khấu'}</h3></div></div><div className="journey-track">{[0, 1, 2, 3].map((index) => <span className={wn > [0, 4, 9, 13][index] ? 'filled' : ''} key={index} />)}</div><p>{nDone}/{TOTAL} buổi đã hoàn thành<br /><span>Học theo nhịp của bạn, không chạy theo lịch.</span></p><a href="#/lo-trinh" className="text-link">Khám phá lộ trình <RightOutlined /></a></section>

          <div className="gentle-note"><span><StarFilled /></span><div><strong>Hôm nay bận cũng không sao.</strong><p>Chọn 10 phút, nói vài câu thật trọn vẹn. Vẫn là một bước tiến.</p></div></div>
        </aside>
      </div>
      {selected != null && <div className="back-today"><Button onClick={() => go('')}>Về góc học tập</Button></div>}
    </div>
  );
}

function CompassIcon() { return <ThunderboltOutlined className="text-primary" />; }
