import { useEffect, useRef, useState } from 'react';
import { AudioOutlined, ArrowUpOutlined, BookOutlined, CompassOutlined, MenuFoldOutlined, MenuUnfoldOutlined, SettingOutlined } from '@ant-design/icons';
import { useStore, setState } from '../store.js';
import { doneCount, TOTAL } from '../lib.js';

export default function Sidebar({ nav, active, resourcesActive, onSettings }) {
  const s = useStore();
  const collapsed = s.preferences.sidebarCollapsed;
  const [width, setWidth] = useState(s.preferences.sidebarWidth);
  const widthRef = useRef(width);
  const [resizing, setResizing] = useState(false);
  const learned = doneCount(s);

  useEffect(() => { widthRef.current = s.preferences.sidebarWidth; setWidth(s.preferences.sidebarWidth); }, [s.preferences.sidebarWidth]);
  useEffect(() => {
    document.documentElement.style.setProperty('--sidebar-width', `${collapsed ? 76 : width}px`);
    return () => document.documentElement.style.removeProperty('--sidebar-width');
  }, [collapsed, width]);
  useEffect(() => {
    if (!resizing) return;
    const move = (event) => { widthRef.current = Math.max(200, Math.min(320, event.clientX)); setWidth(widthRef.current); };
    const finish = () => { setResizing(false); setState((draft) => { draft.preferences.sidebarWidth = widthRef.current; }); };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', finish, { once: true });
    window.addEventListener('pointercancel', finish, { once: true });
    return () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', finish);
      window.removeEventListener('pointercancel', finish);
    };
  }, [resizing]);

  const resizeWithKeyboard = (event) => {
    const values = { ArrowLeft: width - 16, ArrowRight: width + 16, Home: 200, End: 320 };
    if (!(event.key in values)) return;
    event.preventDefault();
    const next = Math.max(200, Math.min(320, values[event.key]));
    widthRef.current = next; setWidth(next);
    setState((draft) => { draft.preferences.sidebarWidth = next; });
  };

  return (
    <aside className={`sidebar ${collapsed ? 'is-collapsed' : ''} ${resizing ? 'is-resizing' : ''}`} aria-label="Thanh điều hướng">
      <div className="sidebar-header">
        <a href="#/" className="brand" aria-label="English · Góc học tập">
          <span className="brand-mark"><AudioOutlined /></span>
          <span className="brand-wordmark">english<span className="brand-dot">.</span><small>DAILY SPEAKING SPACE</small></span>
        </a>
        <button
          type="button"
          className="sidebar-toggle"
          aria-label={collapsed ? 'Mở rộng sidebar' : 'Thu gọn sidebar'}
          aria-expanded={!collapsed}
          title={collapsed ? 'Mở rộng sidebar' : 'Thu gọn sidebar'}
          onClick={() => setState((draft) => { draft.preferences.sidebarCollapsed = !collapsed; })}
        >{collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}</button>
      </div>

      <div className="sidebar-scroll" tabIndex={0} aria-label="Nội dung sidebar có thể cuộn">
        <div className="sidebar-label">KHÔNG GIAN HỌC TẬP</div>
        <nav aria-label="Điều hướng chính" className="sidebar-nav">
          {nav.map((item) => (
            <a key={item.key} href={'#/' + item.key} className={`nav-item ${active === item.key ? 'active' : ''}`} aria-current={active === item.key ? 'page' : undefined} title={collapsed ? item.label : undefined} aria-label={item.label}>
              {item.icon}<span className="nav-label">{item.label}</span>
            </a>
          ))}
        </nav>
        <div className="sidebar-divider" />
        <a href="#/thu-vien/phuong-phap" className={`nav-item ${resourcesActive ? 'active' : ''}`} title={collapsed ? 'Cẩm nang học tập' : undefined} aria-label="Cẩm nang học tập">
          <BookOutlined /><span className="nav-label">Cẩm nang học tập</span>
        </a>
        {!collapsed && (
          <div className="sidebar-course">
            <span className="mini-eyebrow">MỤC TIÊU CỦA BẠN</span>
            <div className="course-icon"><CompassOutlined /></div>
            <h3>Tự tin trên sân khấu</h3>
            <p>Học một chút, nói tốt hơn mỗi ngày.</p>
            <div className="progress-track"><span style={{ width: `${learned / TOTAL * 100}%` }} /></div>
            <div className="course-meta"><span>{learned}/{TOTAL} buổi học</span><a href="#/lo-trinh" aria-label="Xem lộ trình"><ArrowUpOutlined className="rotate-45" /></a></div>
          </div>
        )}
      </div>

      <button type="button" className="sidebar-profile" onClick={onSettings} title={collapsed ? 'Cài đặt học tập' : undefined} aria-label="Cài đặt học tập từ sidebar">
        <span className="avatar">ME</span><span className="profile-copy">Người học mỗi ngày<small>Conference English</small></span><SettingOutlined />
      </button>
      {!collapsed && <div role="separator" tabIndex={0} aria-label="Điều chỉnh độ rộng sidebar" aria-orientation="vertical" aria-valuemin={200} aria-valuemax={320} aria-valuenow={width} className="sidebar-resizer" onPointerDown={(event) => { event.preventDefault(); setResizing(true); }} onKeyDown={resizeWithKeyboard} title="Kéo để đổi độ rộng; dùng phím trái/phải khi được chọn" />}
    </aside>
  );
}
