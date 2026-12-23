import { useEffect, useRef, useState } from 'react';
import { Button, Progress, Segmented } from 'antd';
import { ArrowLeftOutlined, ArrowRightOutlined, BookOutlined, CheckCircleFilled, CheckOutlined, ClockCircleOutlined, EyeOutlined, HeartFilled, HeartOutlined, ReloadOutlined, SoundOutlined, StarOutlined, TrophyOutlined } from '@ant-design/icons';
import { getState, setState, useStore } from '../store.js';
import { createCollectionSession, createSession, localDay, rateItem, titleFor, toggleSaved } from '../learning.js';
import { go } from '../lib.js';
import { stopSpeaking } from '../speech.js';
import { ListenButton, VoiceRecorder } from '../components/learning-ui.jsx';

const STAGES = {
  vocab: { title: 'Làm quen với cụm từ', short: 'Từ & cụm từ', desc: 'Nghe mẫu, đọc to hai lần, rồi chọn mức độ nhớ bên dưới để tiếp tục.', color: 'green', icon: <BookOutlined /> },
  listen: { title: 'Nghe kỹ. Nói lại cả câu.', short: 'Nghe & nói lại', desc: 'Nghe nhịp câu, nhấn giọng và chỗ ngắt. Sau đó nói lại bằng giọng của bạn.', color: 'purple', icon: <SoundOutlined /> },
  recall: { title: 'Thử nói bằng trí nhớ', short: 'Tự nhớ & nói', desc: 'Nhìn ý tiếng Việt và nói to câu tiếng Anh. Nói xong rồi mới mở câu mẫu nhé.', color: 'peach', icon: <StarOutlined /> },
  review: { title: 'Gặp lại để nhớ lâu hơn', short: 'Ôn đúng lúc', desc: 'Đừng vội mở đáp án. Thử nói lại bằng tiếng Anh trước, dù chỉ nhớ một phần.', color: 'peach', icon: <ReloadOutlined /> },
};
const formatTime = (value) => `${Math.floor(value / 60)}:${String(value % 60).padStart(2, '0')}`;

export default function Study({ i, mode, single }) {
  const s = useStore();
  const key = single?.id || `${i}-${mode}`;
  const backPath = single || mode === 'collection' ? 'tu-vung' : '';
  const [session, setSession] = useState(() => s.session?.key === key ? s.session : createSession(i, mode, s, single));
  const [seconds, setSeconds] = useState(session.seconds || 0);
  const secondsRef = useRef(seconds);
  const finished = session.steps.length > 0 && session.index >= session.steps.length;
  const item = session.steps[session.index];
  const stage = STAGES[item?.stage];

  useEffect(() => {
    if (!session.steps.length || finished) return;
    setState((x) => { x.session = { ...session, seconds: secondsRef.current }; });
  }, [session, finished]);
  useEffect(() => {
    if (finished || !session.steps.length) return;
    const timer = setInterval(() => {
      if (document.visibilityState === 'hidden') return;
      secondsRef.current++;
      setSeconds(secondsRef.current);
      if (secondsRef.current % 5 === 0) setState((x) => { if (x.session?.key === key) x.session.seconds = secondsRef.current; });
    }, 1000);
    return () => clearInterval(timer);
  }, [finished, key, session.steps.length]);
  useEffect(() => {
    const persist = () => setState((x) => { if (x.session?.key === key) x.session.seconds = secondsRef.current; });
    window.addEventListener('pagehide', persist);
    return () => { window.removeEventListener('pagehide', persist); persist(); stopSpeaking(); };
  }, [key]);
  useEffect(() => {
    if (!finished) return;
    const id = `${session.key}-${session.startedAt}`;
    if (getState().sessions.some((row) => row.id === id)) return;
    setState((x) => {
      x.sessions.push({ id, day: i, mode, date: localDay(), seconds: secondsRef.current, count: session.ratings.length, again: session.ratings.filter((r) => r.rating === 'again').length });
      x.blocks[i] ||= [];
      const block = `study-${mode}`;
      if (!x.blocks[i].includes(block)) x.blocks[i].push(block);
      if (mode === 'daily' || ['vocab', 'listen', 'recall'].every((part) => x.blocks[i].includes(`study-${part}`))) x.done[i] = true;
      x.activity[localDay()] ||= { count: 0, seconds: 0 };
      x.activity[localDay()].seconds += secondsRef.current;
      if (x.session?.key === key) x.session = null;
    });
  }, [finished, i, key, mode, session]);

  const advance = (rating) => {
    stopSpeaking();
    rateItem(item, rating);
    setSession((old) => {
      const steps = [...old.steps];
      if (rating === 'again' && !item.retried && item.stage !== 'listen') steps.push({ ...item, retried: true });
      return { ...old, steps, index: old.index + 1, seconds: secondsRef.current, ratings: [...old.ratings, { id: item.id, rating }] };
    });
  };
  const restart = () => {
    secondsRef.current = 0; setSeconds(0);
    setSession(mode === 'collection' ? createCollectionSession(session.steps, getState(), session.title) : createSession(i, mode, getState(), single));
  };

  if (!session.steps.length) return <div className="study-empty panel animate-in"><span className="completion-emblem"><CheckOutlined /></span><h1>{mode === 'saved' ? 'Sổ tay đang chờ câu đầu tiên' : mode === 'vocab' ? 'Buổi này dành cho luyện câu' : 'Bạn đã ôn hết câu đến hạn'}</h1><p>{mode === 'saved' ? 'Bấm trái tim cạnh một câu hoặc cụm từ để giữ lại và luyện riêng.' : 'Bạn có thể luyện câu mới hoặc trở lại khi có nội dung cần ôn.'}</p><Button type="primary" onClick={() => go(mode === 'saved' ? 'tu-vung' : `hoc/${i}/listen`)}>{mode === 'saved' ? 'Khám phá từ vựng' : 'Luyện nghe & nói'}</Button><Button onClick={() => go(backPath)}>{backPath ? 'Về từ vựng' : 'Về góc học tập'}</Button></div>;

  if (finished) {
    const count = new Set(session.ratings.map((rating) => rating.id)).size;
    const hard = new Set(session.ratings.filter((rating) => rating.rating === 'again').map((rating) => rating.id)).size;
    return <div className="completion panel animate-in"><span className="completion-confetti">✦ <span>✧</span> ✦</span><span className="completion-emblem"><TrophyOutlined /></span><span className="eyebrow">THÊM MỘT BƯỚC TIẾN CHO BẠN</span><h1>Bạn vừa làm rất tốt!</h1><p>Mỗi lần nói ra là một lần tự tin hơn.<br />Cho mình một chút nghỉ ngơi nhé.</p><div className="completion-stats"><div><strong>{count}</strong><span>câu & cụm từ đã luyện</span></div><div><strong>{formatTime(seconds)}</strong><span>thời gian tập trung</span></div><div><strong>{hard}</strong><span>mục cần gặp lại</span></div></div><div className="completion-note"><CheckCircleFilled /> Tiến độ đã được ghi lại. Các mục cần ôn sẽ trở lại theo mức nhớ của bạn.</div><div className="completion-actions"><Button type="primary" size="large" onClick={() => go(backPath)}>{backPath ? 'Về từ vựng' : 'Về góc học tập'}<ArrowRightOutlined /></Button><Button size="large" onClick={restart}>Luyện thêm một lượt</Button></div></div>;
  }

  const stages = [...new Set(session.steps.map((step) => step.stage))];
  return <div className="study-page animate-in"><div className="study-header"><Button type="text" icon={<ArrowLeftOutlined />} onClick={() => go(backPath)}>{backPath ? 'Về từ vựng' : 'Về góc học tập'}</Button><span><ClockCircleOutlined /> {formatTime(seconds)}</span></div><div className="study-title"><span className="eyebrow">BUỔI {i + 1} · TUẦN {Math.floor(i / 7) + 1}</span><h1>{session.title || (single ? 'Luyện câu này' : titleFor(i))}</h1></div><div className="study-stage-tabs">{stages.map((name, index) => <span className={item.stage === name ? 'active' : ''} key={name}><i>{session.steps.findIndex((step) => step.stage === name) < session.index && name !== item.stage ? <CheckOutlined /> : index + 1}</i>{STAGES[name].short}</span>)}</div><div className="study-progress"><Progress percent={Math.round(session.index / session.steps.length * 100)} showInfo={false} strokeColor="var(--color-primary)" size="small" /><span>{session.index}/{session.steps.length} lượt luyện</span></div><PracticeCard key={`${session.index}-${item.id}`} item={item} stage={stage} saved={s.saved.includes(item.id)} onSave={() => toggleSaved(item.id)} onAdvance={advance} /><div className="study-bottom-note">Tiến độ được tự động lưu. Bạn có thể dừng và quay lại bất cứ lúc nào.</div></div>;
}

function PracticeCard({ item, stage, saved, onSave, onAdvance }) {
  const s = useStore();
  const recall = item.stage === 'recall' || item.stage === 'review';
  const [revealed, setRevealed] = useState(!recall);
  const [translation, setTranslation] = useState(item.stage === 'vocab');
  const [heard, setHeard] = useState(false);
  return <section className={`practice-card panel ${stage.color}`}><div className="practice-card-top"><span className={`mini-pill ${stage.color}`}>{stage.icon} {stage.short}</span><button className={`save-button ${saved ? 'saved' : ''}`} aria-label={saved ? 'Bỏ lưu câu này' : 'Lưu câu này'} aria-pressed={saved} onClick={onSave}>{saved ? <HeartFilled /> : <HeartOutlined />}<span>{saved ? 'Đã lưu' : 'Lưu lại'}</span></button></div><h2>{stage.title}</h2><p className="practice-description">{stage.desc}</p>{item.retried && <div className="retry-note"><ReloadOutlined /> Gặp lại một lần nữa. Cứ chậm rãi nhé.</div>}<div className="practice-content" aria-live="polite">{recall && <p className="recall-prompt">{item.vi}</p>}{revealed ? <><p className={`practice-english ${item.kind === 'v' ? 'is-word' : ''}`} lang="en">{item.en}</p>{translation && !recall && <p className="practice-translation">{item.vi}</p>}</> : <div className="hidden-sentence"><span>•••</span><p>Dành vài giây để tự nói trước nhé.</p></div>}</div>{revealed && <div className="practice-tools"><ListenButton text={item.en} label={heard ? 'Nghe lại' : 'Nghe mẫu'} onPlayed={() => setHeard(true)} />{!recall && <Button type="text" onClick={() => setTranslation((v) => !v)}><EyeOutlined /> {translation ? 'Ẩn nghĩa' : 'Xem nghĩa'}</Button>}<Segmented size="small" aria-label="Tốc độ giọng đọc" value={s.preferences.rate} options={[{ value: 0.7, label: '0.7×' }, { value: 0.9, label: '0.9×' }, { value: 1, label: '1×' }]} onChange={(rate) => setState((x) => { x.preferences.rate = rate; })} /></div>}{item.stage === 'listen' && <div className="shadowing-box"><div className="sound-wave" aria-hidden="true">{[10, 19, 30, 16, 36, 23, 13, 28, 38, 17, 26, 12, 22, 31, 14].map((height, n) => <i key={n} style={{ height }} />)}</div><span>Đến lượt giọng nói của bạn</span><p>Nói theo cả câu 2 lần. Bạn có thể thu âm để so với mẫu.</p><VoiceRecorder /></div>}<div className="practice-actions">{!revealed ? <Button type="primary" size="large" icon={<EyeOutlined />} onClick={() => setRevealed(true)}>Tôi đã nói · Xem câu mẫu</Button> : item.stage === 'listen' ? <Button type="primary" size="large" onClick={() => onAdvance('good')}>Đã nói lại · Tiếp tục <ArrowRightOutlined /></Button> : <><p className="rating-question">{recall ? 'Bạn vừa nhớ được đến đâu?' : 'Cụm từ này đã quen hơn chưa?'}</p><div className="rating-options"><button className="rating-again" onClick={() => onAdvance('again')}><ReloadOutlined /><strong>{recall ? 'Còn vấp' : 'Còn mới'}</strong><small>Gặp lại trong buổi này</small></button><button className="rating-good" onClick={() => onAdvance('good')}><CheckOutlined /><strong>{recall ? 'Nhớ được' : 'Đã quen'}</strong><small>Ôn lại sau 1–3 ngày</small></button><button className="rating-easy" onClick={() => onAdvance('easy')}><StarOutlined /><strong>Rất tự tin</strong><small>Giãn khoảng ôn hơn</small></button></div></>}</div></section>;
}
