import { lazy, Suspense, useEffect, useState } from 'react';
import { App as AntApp, Button, Modal, Segmented } from 'antd';
import { AudioOutlined, ArrowUpOutlined, BookOutlined, CheckOutlined, CompassOutlined, FireOutlined, HomeOutlined, LineChartOutlined, SettingOutlined, SoundOutlined } from '@ant-design/icons';
import { useRoute, go, TOTAL } from './lib.js';
import { useStore, setState } from './store.js';
import { activityStreak, BANK, nextLesson } from './learning.js';
import { speak, stopSpeaking } from './speech.js';
import Today from './pages/Today.jsx';
const Study = lazy(() => import('./pages/Study.jsx'));
const Roadmap = lazy(() => import('./pages/Roadmap.jsx'));
const Progress = lazy(() => import('./pages/Progress.jsx'));
const Library = lazy(() => import('./pages/Library.jsx'));
const Talk = lazy(() => import('./pages/Talk.jsx'));

const NAV = [
  { key: '', label: 'Góc học tập', icon: <HomeOutlined /> },
  { key: 'tu-vung', label: 'Từ vựng của tôi', icon: <BookOutlined /> },
  { key: 'bai-noi', label: 'Nghe & nói', icon: <AudioOutlined /> },
  { key: 'lo-trinh', label: 'Lộ trình', icon: <CompassOutlined /> },
  { key: 'tien-do', label: 'Tiến bộ của tôi', icon: <LineChartOutlined /> },
];
const ALIAS = { 'phuong-phap': 'thu-vien/phuong-phap', 'tra-cuu': 'thu-vien/ngu-phap', prompt: 'thu-vien/prompt', diem: 'tien-do', 'thu-vien/tu-vung': 'tu-vung' };

export default function App() {
  const route = useRoute();
  const s = useStore();
  const { message } = AntApp.useApp();
  const [settings, setSettings] = useState(false);
  const [a, b, c] = route.split('/');
  const studying = a === 'hoc' || a === 'luyen';
  const navKey = ['ngay', 'hoc', 'luyen'].includes(a) ? '' : a;
  const nav = NAV.find((item) => item.key === navKey);
  const learned = Object.values(s.done).filter(Boolean).length;

  useEffect(() => { if (ALIAS[route]) location.replace('#/' + ALIAS[route]); }, [route]);
  useEffect(() => { stopSpeaking(); }, [route]);
  useEffect(() => {
    const warn = () => message.warning({ key: 'storage', content: 'Bộ nhớ trình duyệt đã đầy. Hãy sao lưu tiến độ trong trang Tiến bộ.' });
    window.addEventListener('learning-storage-error', warn);
    return () => window.removeEventListener('learning-storage-error', warn);
  }, [message]);
  useEffect(() => {
    document.title = `${studying ? 'Đang luyện tập' : nav?.label || 'Thư viện'} · Conference English`;
  }, [nav?.label, studying]);

  let page;
  if (a === 'hoc') {
    const value = Number(b);
    const day = Number.isInteger(value) && value >= 0 && value < TOTAL ? value : nextLesson(s);
    page = <Study key={route} i={day} mode={c || 'daily'} />;
  } else if (a === 'luyen') {
    let id; try { id = decodeURIComponent(b || ''); } catch { id = ''; }
    const item = BANK.find((entry) => entry.id === id);
    page = item ? <Study key={route} i={item.day} mode="single" single={item} /> : <Library tab="tu-vung" />;
  } else if (a === 'ngay') {
    const day = Number(b);
    page = <Today key={route} i={Number.isInteger(day) && day >= 0 && day < TOTAL ? day : undefined} />;
  } else if (a === 'bai-noi') page = <Talk />;
  else if (a === 'lo-trinh') page = <Roadmap />;
  else if (a === 'tien-do') page = <Progress />;
  else if (a === 'tu-vung') page = <Library key={a} tab="tu-vung" />;
  else if (a === 'thu-vien') page = <Library key={b} tab={b} />;
  else page = <Today />;

  return (
    <div className={`app-shell ${studying ? 'is-studying' : ''}`}>
      <a href="#main-content" className="skip-link" onClick={(event) => { event.preventDefault(); document.getElementById('main-content')?.focus(); }}>Đến nội dung chính</a>
      <aside className="sidebar">
        <a href="#/" className="brand"><span className="brand-mark"><AudioOutlined /></span><span>english<span className="brand-dot">.</span><small>YOUR DAILY SPEAKING SPACE</small></span></a>
        <div className="sidebar-label">KHÔNG GIAN CỦA BẠN</div>
        <nav aria-label="Điều hướng chính" className="sidebar-nav">
          {NAV.map((item) => <a key={item.key} href={'#/' + item.key} className={`nav-item ${navKey === item.key ? 'active' : ''}`} aria-current={navKey === item.key ? 'page' : undefined}>{item.icon}<span>{item.label}</span>{navKey === item.key && <i />}</a>)}
        </nav>
        <div className="sidebar-divider" />
        <a href="#/thu-vien/phuong-phap" className={`nav-item ${a === 'thu-vien' ? 'active' : ''}`}><BookOutlined /><span>Cẩm nang học tập</span></a>
        <div className="sidebar-course">
          <span className="mini-eyebrow">MỤC TIÊU CỦA BẠN</span>
          <div className="course-icon"><CompassOutlined /></div>
          <h3>Tự tin trên sân khấu</h3>
          <p>Từng câu hôm nay.<br />Một bài nói trọn vẹn ngày mai.</p>
          <div className="progress-track"><span style={{ width: `${learned / TOTAL * 100}%` }} /></div>
          <div className="course-meta"><span>{learned}/{TOTAL} buổi học</span><a href="#/lo-trinh"><ArrowUpOutlined className="rotate-45" /></a></div>
        </div>
        <button type="button" className="sidebar-profile" onClick={() => setSettings(true)}><span className="avatar">ME</span><span>Người học mỗi ngày<small>Conference English</small></span><SettingOutlined /></button>
      </aside>

      <div className="main-shell">
        <header className="topbar">
          <div className="breadcrumb"><span>Không gian học tập</span><span className="breadcrumb-slash">/</span><strong>{studying ? 'Luyện tập' : nav?.label || 'Cẩm nang'}</strong></div>
          <div className="topbar-right"><span className="topbar-date">{new Intl.DateTimeFormat('vi-VN', { weekday: 'long', day: 'numeric', month: 'long' }).format(new Date())}</span><span className="streak-pill"><FireOutlined /> {activityStreak(s)}<span> ngày</span></span><Button type="text" shape="circle" icon={<SettingOutlined />} onClick={() => setSettings(true)} aria-label="Cài đặt học tập" /></div>
        </header>
        <main id="main-content" className="page-content" tabIndex={-1}><Suspense fallback={<div className="page-loading" role="status"><span className="loading-leaf">✦</span>Đang mở góc học của bạn…</div>}>{page}</Suspense></main>
        <footer className="app-footer"><span><span className="brand-dot">✦</span> A little practice. A little more confidence.</span><span>Made for your learning journey</span></footer>
      </div>

      <nav className="mobile-nav" aria-label="Điều hướng trên điện thoại">{NAV.map((item) => <a key={item.key} href={'#/' + item.key} className={navKey === item.key ? 'active' : ''} aria-current={navKey === item.key ? 'page' : undefined}>{item.icon}<span>{item.key === 'tien-do' ? 'Tiến bộ' : item.key === 'tu-vung' ? 'Từ vựng' : item.label}</span></a>)}</nav>
      <Modal title="Nhịp học của bạn" open={settings} onCancel={() => { stopSpeaking(); setSettings(false); }} footer={<Button type="primary" icon={<CheckOutlined />} onClick={() => setSettings(false)}>Đã xong</Button>}>
        <p className="text-ink-2">Một mục tiêu vừa sức sẽ dễ duy trì hơn. Bạn có thể đổi bất cứ lúc nào.</p>
        <label className="setting-label">Thời lượng buổi học</label><Segmented block value={s.preferences.minutes} options={[10, 20, 30].map((v) => ({ value: v, label: `${v} phút` }))} onChange={(minutes) => setState((x) => { x.preferences.minutes = minutes; })} />
        <label className="setting-label">Tốc độ giọng đọc</label><Segmented block value={s.preferences.rate} options={[{ value: 0.7, label: 'Chậm · 0.7×' }, { value: 0.9, label: 'Vừa · 0.9×' }, { value: 1, label: 'Tự nhiên · 1×' }]} onChange={(rate) => setState((x) => { x.preferences.rate = rate; })} />
        <Button className="mt-4" icon={<SoundOutlined />} onClick={() => speak('A little practice every day makes a difference.', { rate: s.preferences.rate, onError: () => message.info('Trình duyệt chưa có giọng đọc tiếng Anh. Hãy kiểm tra giọng nói trong cài đặt thiết bị.') })}>Nghe thử giọng đọc</Button>
        <div className="settings-note">Giọng đọc sử dụng tính năng đọc tiếng Anh của thiết bị. Tiến độ được tự động lưu trên trình duyệt này.</div>
      </Modal>
    </div>
  );
}
