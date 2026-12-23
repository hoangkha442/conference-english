import { useState } from 'react';
import { App, Button, Collapse, InputNumber, Select, Upload } from 'antd';
import { AudioOutlined, BookOutlined, DownloadOutlined, FireOutlined, LineChartOutlined, UploadOutlined } from '@ant-design/icons';
import { useStore, setState } from '../store.js';
import { CRIT, doneCount, totalOf, TOTAL } from '../lib.js';
import { activityStreak, localDay } from '../learning.js';
import { PageHead } from '../components/ui.jsx';

function Chart({ scores }) {
  const points = Array.from({ length: 18 }, (_, wn) => [wn, totalOf(scores[wn])]).filter(([, value]) => value != null);
  if (points.length < 2) return <div className="chart-empty"><LineChartOutlined /><h3>Mỗi lần thử sức, bạn sẽ hiểu mình hơn</h3><p>Biểu đồ xuất hiện khi bạn có ít nhất 2 lần tự đánh giá.<br />Mở phần tự đánh giá bên dưới để ghi điểm đầu tiên.</p></div>;
  const width = 680, height = 240, left = 32, bottom = 31, top = 15;
  const x = (week) => left + week / 17 * (width - left - 18);
  const y = (value) => top + (1 - value / 20) * (height - top - bottom);
  const path = points.map(([week, value], index) => `${index ? 'L' : 'M'}${x(week)} ${y(value)}`).join(' ');
  return <svg viewBox={`0 0 ${width} ${height}`} className="block w-full" role="img" aria-label={`Điểm tự đánh giá: ${points.map(([week, value]) => `${week ? 'tuần ' + week : 'ban đầu'} ${value} trên 20`).join(', ')}`}><defs><linearGradient id="chart-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2457d6" stopOpacity=".2" /><stop offset="1" stopColor="#2457d6" stopOpacity="0" /></linearGradient></defs>{[0, 5, 10, 15, 20].map((value) => <g key={value}><line x1={left} x2={width - 18} y1={y(value)} y2={y(value)} stroke="#e1e7ef" strokeDasharray="4 5" /><text x={left - 10} y={y(value) + 4} textAnchor="end" fill="#64748b" fontSize="10">{value}</text></g>)}{[0, 4, 9, 14, 17].map((week) => <text key={week} x={x(week)} y={height - 6} textAnchor="middle" fontSize="10" fill="#64748b">{week ? `Tuần ${week}` : 'Ban đầu'}</text>)}<path d={`${path} L${x(points.at(-1)[0])} ${y(0)} L${x(points[0][0])} ${y(0)} Z`} fill="url(#chart-fill)" /><path d={path} fill="none" stroke="#2457d6" strokeWidth="2.5" strokeLinejoin="round" />{points.map(([week, value]) => <circle key={week} cx={x(week)} cy={y(value)} r="4" fill="white" stroke="#2457d6" strokeWidth="2"><title>{week ? `Tuần ${week}` : 'Ban đầu'}: {value}/20</title></circle>)}</svg>;
}

export default function Progress() {
  const s = useStore();
  const { message, modal } = App.useApp();
  const [week, setWeek] = useState(0);
  const memory = Object.values(s.memory);
  const totalSeconds = s.sessions.reduce((sum, session) => sum + (Number(session.seconds) || 0), 0);
  const dates = Array.from({ length: 28 }, (_, index) => { const date = new Date(); date.setDate(date.getDate() - 27 + index); return date; });
  const exportFile = (data = s) => {
    const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }));
    const a = document.createElement('a'); a.href = url; a.download = `english-daily-${localDay()}.json`; a.click(); setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  const importFile = (file) => {
    if (file.size > 5 * 1024 * 1024) { message.error('File quá lớn. Hãy chọn bản sao lưu dưới 5 MB.'); return false; }
    file.text().then((text) => {
      try {
        const data = JSON.parse(text);
        if (!data || typeof data !== 'object' || Array.isArray(data) || !['done', 'scores', 'memory', 'sessions'].some((key) => key in data)) throw new Error();
        const objectMaps = ['done', 'prep', 'scores', 'blocks', 'memory', 'activity', 'preferences'];
        if (objectMaps.some((key) => data[key] != null && (typeof data[key] !== 'object' || Array.isArray(data[key])))) throw new Error();
        if (data.memory && Object.values(data.memory).some((row) => !row || typeof row !== 'object' || typeof row.due !== 'string')) throw new Error();
        if (data.activity && Object.values(data.activity).some((row) => !row || typeof row !== 'object')) throw new Error();
        if (data.sessions && (!Array.isArray(data.sessions) || data.sessions.some((row) => !row || typeof row !== 'object'))) throw new Error();
        if (data.scores && Object.values(data.scores).some((row) => !row || typeof row !== 'object')) throw new Error();
        modal.confirm({ title: 'Khôi phục bản sao lưu này?', content: 'Dữ liệu trong file sẽ thay thế tiến độ hiện tại. Bạn có thể tải bản hiện tại trước khi khôi phục.', okText: 'Khôi phục', cancelText: 'Giữ hiện tại', onOk: () => { setState(() => ({ ...data, session: null })); message.success('Đã khôi phục tiến độ'); } });
      } catch { message.error('File không phải bản sao lưu hợp lệ của ứng dụng.'); }
    }).catch(() => message.error('Không đọc được file. Hãy thử lại.'));
    return false;
  };
  const setScore = (key, value) => setState((x) => { x.scores[week] ||= {}; x.scores[week][key] = value ?? ''; });
  return <div className="animate-in"><PageHead eyebrow="NHÌN LẠI ĐỂ THẤY MÌNH ĐÃ ĐI XA" title="Tiến bộ, theo cách của bạn" desc="Không cần so với ai. Chỉ cần thấy mình đang nói được nhiều hơn." extra={<span className="progress-summary-pill">{doneCount(s)}/{TOTAL} buổi hoàn thành</span>} /><div className="progress-stat-grid">{[
    { icon: <FireOutlined />, value: activityStreak(s), label: 'ngày giữ nhịp', color: 'peach' },
    { icon: <BookOutlined />, value: memory.filter((item) => item.kind === 'v').length, label: 'cụm từ đã học', color: 'green' },
    { icon: <AudioOutlined />, value: memory.filter((item) => item.kind === 's').length, label: 'câu đã luyện', color: 'purple' },
    { icon: <LineChartOutlined />, value: Math.floor(totalSeconds / 60), label: 'phút tập trung', color: 'green' },
  ].map((stat) => <div className="progress-stat panel" key={stat.label}><span className={`icon-tile ${stat.color}`}>{stat.icon}</span><strong>{stat.value}</strong><span>{stat.label}</span></div>)}</div><div className="progress-content-grid"><section className="panel"><div className="section-head"><h2>Những ngày bạn đã dành cho mình</h2><span className="eyebrow">28 NGÀY GẦN ĐÂY</span></div><div className="activity-grid">{dates.map((date) => { const count = s.activity[localDay(date)]?.count || 0; return <div className="activity-cell" key={localDay(date)} data-level={count >= 20 ? 3 : count >= 8 ? 2 : count ? 1 : 0} role="img" aria-label={`${date.toLocaleDateString('vi-VN')}: ${count} lượt luyện`} title={`${date.toLocaleDateString('vi-VN')} · ${count} lượt luyện`} />; })}</div><div className="activity-legend"><span>{dates[0].toLocaleDateString('vi-VN', { day: 'numeric', month: 'short' })}</span><span>Đậm hơn = nhiều lượt luyện hơn</span><span>Hôm nay</span></div></section><section className="panel"><div className="section-head"><h2>Những bước tiến gần đây</h2><span className="eyebrow">{s.sessions.length} BUỔI LUYỆN</span></div>{s.sessions.length ? <div className="recent-sessions">{s.sessions.slice(-5).reverse().map((session, index) => <div className="recent-session" key={session.id || index}><span className="icon-tile green"><AudioOutlined /></span><div><strong>Buổi {session.day + 1} · {({ daily: 'Buổi học đầy đủ', listen: 'Nghe & nói', vocab: 'Từ vựng', recall: 'Tự nhớ', review: 'Ôn tập', saved: 'Mục đã lưu', single: 'Luyện riêng', collection: 'Từ vựng đã chọn' })[session.mode] || 'Luyện tập'}</strong><span>{session.date} · {session.count} lượt luyện</span></div><span>{Math.floor(session.seconds / 60)}′ {session.seconds % 60}″</span></div>)}</div> : <div className="chart-empty small"><AudioOutlined /><p>Sau buổi học đầu tiên,<br />những bước tiến của bạn sẽ ở đây.</p></div>}</section></div><section className="panel progress-chart"><div className="section-head"><h2>Bạn tự tin hơn như thế nào?</h2><span className="eyebrow">ĐIỂM TỰ ĐÁNH GIÁ · /20</span></div><Chart scores={s.scores} /></section><Collapse className="mt-6 bg-white" expandIconPlacement="end" items={[{ key: 'self-score', label: <span className="font-medium text-ink-2">Tự đánh giá kỹ năng nói · tùy chọn</span>, children: <div className="self-score"><p>Mỗi tuần, thử nói một đoạn và nghe lại. Tự chấm 1–5 điểm cho mỗi tiêu chí; 1 là còn khó, 5 là rất tự tin.</p><Select value={week} onChange={setWeek} style={{ width: 180 }} options={Array.from({ length: 18 }, (_, index) => ({ value: index, label: index ? `Tuần ${index}` : 'Trước khi bắt đầu' }))} /><div className="score-fields">{CRIT.map(([key, label]) => <label key={key}><span>{label}</span><InputNumber min={1} max={5} aria-label={`${label} ${week ? `tuần ${week}` : 'ban đầu'}`} value={s.scores[week]?.[key] === '' ? null : s.scores[week]?.[key]} onChange={(value) => setScore(key, value)} placeholder="1–5" /></label>)}<label><span>Lần dừng / phút</span><InputNumber min={0} max={60} step={0.5} aria-label="Số lần dừng mỗi phút" value={s.scores[week]?.s === '' ? null : s.scores[week]?.s} onChange={(value) => setScore('s', value)} placeholder="0" /></label></div><div className="score-total">{totalOf(s.scores[week]) == null ? 'Điền đủ 4 tiêu chí để lưu một mốc trên biểu đồ.' : `Tổng điểm: ${totalOf(s.scores[week])}/20 · Đã tự động lưu`}</div></div> }]} /><section className="panel backup-panel"><div><h2>Giữ lại hành trình của bạn</h2><p>Dữ liệu lưu trong trình duyệt này. Tải bản sao để chuyển máy hoặc giữ an toàn khi xóa dữ liệu trình duyệt.</p></div><div className="backup-actions"><Button icon={<DownloadOutlined />} onClick={() => exportFile()}>Tải bản sao lưu</Button><Upload accept=".json,application/json" showUploadList={false} beforeUpload={importFile}><Button type="text" icon={<UploadOutlined />}>Khôi phục</Button></Upload></div></section></div>;
}
