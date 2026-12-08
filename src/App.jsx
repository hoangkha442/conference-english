import { useEffect } from 'react';
import { Layout, Menu } from 'antd';
import { BookOutlined, CompassOutlined, HomeOutlined, LineChartOutlined, SoundOutlined } from '@ant-design/icons';
import { DOC_URL } from './data.js';
import { useRoute, go, todayIdx } from './lib.js';
import Today from './pages/Today.jsx';
import Roadmap from './pages/Roadmap.jsx';
import Progress from './pages/Progress.jsx';
import Library from './pages/Library.jsx';
import Talk from './pages/Talk.jsx';

const NAV = [
  { key: '', label: 'Hôm nay', icon: <HomeOutlined /> },
  { key: 'bai-noi', label: 'Bài nói', icon: <SoundOutlined /> },
  { key: 'lo-trinh', label: 'Lộ trình', icon: <CompassOutlined /> },
  { key: 'tien-do', label: 'Tiến độ', icon: <LineChartOutlined /> },
  { key: 'thu-vien', label: 'Thư viện', icon: <BookOutlined /> },
];
const ALIAS = { 'phuong-phap': 'thu-vien/phuong-phap', 'tra-cuu': 'thu-vien/ngu-phap', prompt: 'thu-vien/prompt', diem: 'tien-do' };

export default function App() {
  const route = useRoute();
  useEffect(() => { if (ALIAS[route]) location.replace('#/' + ALIAS[route]); }, [route]);

  const [a, b] = route.split('/');
  const navKey = a === 'ngay' ? '' : a;
  let page;
  if (a === 'ngay') { const i = parseInt(b, 10) || 0; page = <Today key={i} i={i} />; }
  else if (a === 'bai-noi') page = <Talk />;
  else if (a === 'lo-trinh') page = <Roadmap />;
  else if (a === 'tien-do') page = <Progress />;
  else if (a === 'thu-vien') page = <Library tab={b} />;
  else { const i = todayIdx(); page = <Today key={i} i={i} />; }

  return (
    <Layout className="min-h-screen">
      <Layout.Header className="sticky top-0 z-20 border-b border-line">
        <div className="mx-auto flex h-full max-w-4xl items-center gap-6">
          <a href="#/" className="flex shrink-0 items-center gap-2.5 leading-none text-ink hover:text-ink">
            <span className="grid size-8 place-items-center rounded-lg bg-primary text-[13px] font-bold text-white">EN</span>
            <span className="text-[15px] font-semibold">Conference English</span>
          </a>
          <Menu
            mode="horizontal"
            disabledOverflow
            selectedKeys={[navKey]}
            items={NAV}
            onClick={({ key }) => go(key)}
            className="hidden flex-1 justify-end border-b-0 md:flex"
          />
        </div>
      </Layout.Header>

      <Layout.Content className="mx-auto w-full max-w-4xl px-4 pt-6 pb-28 md:pb-10">
        {page}
        <footer className="mt-10 text-center text-[13px] text-ink-3">
          Tài liệu đầy đủ: <a href={DOC_URL} target="_blank" rel="noopener noreferrer">lộ trình online</a> · File học tập: D:\Learning
        </footer>
      </Layout.Content>

      {/* thanh điều hướng dưới cho điện thoại */}
      <nav className="fixed inset-x-0 bottom-0 z-20 grid grid-cols-5 border-t border-line bg-white pb-[env(safe-area-inset-bottom)] md:hidden" aria-label="Điều hướng chính">
        {NAV.map((n) => {
          const on = n.key === navKey;
          return (
            <a key={n.key} href={'#/' + n.key} aria-current={on ? 'page' : undefined}
              className={`flex flex-col items-center gap-0.5 py-2 text-[11px] font-medium ${on ? 'text-primary' : 'text-ink-3 hover:text-ink-2'}`}>
              <span className="text-lg leading-none">{n.icon}</span>{n.label}
            </a>
          );
        })}
      </nav>
    </Layout>
  );
}
