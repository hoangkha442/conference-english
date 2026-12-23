import { useMemo, useState } from 'react';
import { Button, Card, Input, Pagination, Segmented, Select } from 'antd';
import { ArrowRightOutlined, AudioOutlined, BookOutlined, CheckOutlined, HeartFilled, HeartOutlined, ReloadOutlined, SearchOutlined, SoundOutlined, StarOutlined } from '@ant-design/icons';
import { GRAMMAR, ERRORS, PROMPTS } from '../data.js';
import { BANK, dueItems, nextLesson, toggleSaved } from '../learning.js';
import { useStore } from '../store.js';
import { go } from '../lib.js';
import { CopyPrompt, Example, FixPair, PageHead } from '../components/ui.jsx';
import { ListenButton } from '../components/learning-ui.jsx';

const RESOURCES = [['phuong-phap', 'Cách học hiệu quả'], ['ngu-phap', 'Ngữ pháp trong câu'], ['loi-sai', 'Lỗi thường gặp'], ['prompt', 'Trợ lý AI']];
const normalize = (text) => text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');

export default function Library({ tab }) {
  if (tab === 'tu-vung') return <Vocabulary />;
  const active = RESOURCES.some(([key]) => key === tab) ? tab : 'phuong-phap';
  return <div className="animate-in"><PageHead eyebrow="MỘT CHÚT HƯỚNG DẪN, ĐỂ HỌC DỄ HƠN" title="Cẩm nang học tập" desc="Mọi phương pháp đều quay về một điều: giúp bạn nói được thành câu." /><nav className="vocab-tabs" aria-label="Cẩm nang">{RESOURCES.map(([key, label]) => <a className={`vocab-tab ${active === key ? 'active' : ''}`} href={`#/thu-vien/${key}`} aria-current={active === key ? 'page' : undefined} key={key}>{label}</a>)}</nav>{active === 'phuong-phap' ? <Method /> : active === 'ngu-phap' ? <div className="method-grid">{GRAMMAR.map(([name, formula, usage, example]) => <Card key={name} title={name}><span className="mini-pill green">{formula}</span><p className="text-ink-2 text-xs leading-7">Dùng khi: {usage}</p><Example ex={{ type: 'node', node: <span lang="en">{example}</span> }} /><ListenButton text={example} className="mt-4" /></Card>)}</div> : active === 'loi-sai' ? <div className="method-grid">{ERRORS.map(([name, bad, good]) => <Card key={name} title={name}><FixPair bad={bad} good={good} /><ListenButton text={good} label="Nghe câu đúng" className="mt-4" /></Card>)}</div> : <div className="space-y-5">{PROMPTS.map(([title, prompt], index) => <Card title={title.replace(' (khối 4)', '')} key={title} extra={<CopyPrompt k={index} label="Sao chép" />}><pre className="whitespace-pre-wrap rounded-xl bg-page p-5 text-xs leading-7 text-ink-2">{prompt}<span className="text-primary">[Dán nội dung của bạn]</span></pre></Card>)}</div>}</div>;
}

function Vocabulary() {
  const s = useStore();
  const [kind, setKind] = useState('v');
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [week, setWeek] = useState(0);
  const [page, setPage] = useState(1);
  const dueIds = new Set(dueItems(s).map((item) => item.id));
  const counts = {
    all: BANK.filter((item) => item.kind === kind).length,
    learned: BANK.filter((item) => item.kind === kind && s.memory[item.id]).length,
    saved: BANK.filter((item) => item.kind === kind && s.saved.includes(item.id)).length,
    due: BANK.filter((item) => item.kind === kind && dueIds.has(item.id)).length,
  };
  const rows = useMemo(() => {
    const query = normalize(search.trim());
    return BANK.filter((item) => item.kind === kind && (!week || Math.floor(item.day / 7) + 1 === week) && (!query || normalize(`${item.en} ${item.vi}`).includes(query)) && (filter === 'all' || filter === 'saved' && s.saved.includes(item.id) || filter === 'learned' && s.memory[item.id] || filter === 'due' && dueIds.has(item.id)));
  }, [kind, week, search, filter, s.memory, s.saved]);
  const visiblePage = Math.min(page, Math.max(1, Math.ceil(rows.length / 12)));
  const change = (fn) => (value) => { fn(value); setPage(1); };
  const reset = () => { setSearch(''); setWeek(0); setFilter('all'); setPage(1); };
  return <div className="animate-in"><PageHead eyebrow="HỌC THEO CỤM · NHỚ TRONG CÂU" title="Từ vựng của tôi" desc="Những từ bạn muốn nhớ. Những câu bạn muốn nói được." extra={<Button type="primary" icon={<AudioOutlined />} onClick={() => go(`hoc/${nextLesson(s)}/${filter === 'saved' && counts.saved ? 'saved' : dueIds.size ? 'review' : 'daily'}`)}>{filter === 'saved' && counts.saved ? 'Luyện mục đã lưu' : dueIds.size ? 'Ôn câu đến hạn' : 'Bắt đầu luyện tập'}</Button>} /><div className="library-summary"><span><strong>{BANK.filter((item) => item.kind === 'v').length}</strong> từ & cụm từ</span><span><strong>{BANK.filter((item) => item.kind === 's').length}</strong> câu mẫu theo nghiên cứu của bạn</span><span><HeartOutlined /> <strong>{s.saved.length}</strong> mục đã lưu</span></div><div className="filter-bar"><div className="filter-controls"><Segmented aria-label="Loại nội dung" value={kind} onChange={change(setKind)} options={[{ value: 'v', label: 'Từ & cụm từ', icon: <BookOutlined /> }, { value: 's', label: 'Câu mẫu', icon: <SoundOutlined /> }]} /><Select aria-label="Lọc theo tuần" value={week} onChange={change(setWeek)} style={{ width: 122 }} options={[{ value: 0, label: 'Tất cả tuần' }, ...[...new Set(BANK.map((item) => Math.floor(item.day / 7) + 1))].map((value) => ({ value, label: `Tuần ${value}` }))]} /></div><Input className="filter-search" allowClear prefix={<SearchOutlined className="text-ink-3" />} placeholder="Tìm bằng tiếng Anh hoặc tiếng Việt…" aria-label="Tìm từ vựng" value={search} onChange={(event) => { setSearch(event.target.value); setPage(1); }} /></div><div className="vocab-tabs" role="tablist" aria-label="Bộ sưu tập">{[['all', 'Khám phá', <BookOutlined />], ['learned', 'Đã học', <CheckOutlined />], ['saved', 'Đã lưu', <HeartOutlined />], ['due', 'Cần ôn', <ReloadOutlined />]].map(([key, label, icon]) => <button type="button" role="tab" aria-selected={filter === key} className={`vocab-tab ${filter === key ? 'active' : ''}`} key={key} onClick={() => { setFilter(key); setPage(1); }}>{icon}{label}<span>{counts[key]}</span></button>)}</div>{rows.length ? <><div className="vocab-grid" role="tabpanel" aria-label="Danh sách từ và câu">{rows.slice((visiblePage - 1) * 12, visiblePage * 12).map((item) => { const saved = s.saved.includes(item.id); const memory = s.memory[item.id]; return <article className={`vocab-card panel ${kind === 's' ? 'is-sentence' : ''}`} key={item.id}><div className="vocab-card-top"><span className={`mini-pill ${dueIds.has(item.id) ? 'peach' : memory ? 'green' : 'purple'}`}>{dueIds.has(item.id) ? 'ĐẾN LÚC ÔN' : memory ? memory.level >= 3 ? 'ĐANG NHỚ TỐT' : 'ĐÃ GẶP' : item.star ? 'TRONG BÀI NÓI' : 'KHÁM PHÁ'}</span><button className={`save-button ${saved ? 'saved' : ''}`} aria-pressed={saved} aria-label={saved ? `Bỏ lưu ${item.en}` : `Lưu ${item.en}`} onClick={() => toggleSaved(item.id)}>{saved ? <HeartFilled /> : <HeartOutlined />}</button></div><h3 lang="en">{item.en}</h3><p>{item.vi}</p><div className="vocab-card-bottom"><a className="vocab-source" href={`#/ngay/${item.day}`}>Tuần {Math.floor(item.day / 7) + 1} · Buổi {item.day + 1}<br />Mở bài học liên quan ↗</a><ListenButton size="small" text={item.en} label="Nghe" /><Button size="small" type="text" aria-label={`Luyện ${item.en}`} onClick={() => go(`luyen/${encodeURIComponent(item.id)}`)} icon={<ArrowRightOutlined />} /></div></article>; })}</div><div className="pagination-wrap"><Pagination current={visiblePage} onChange={(value) => { setPage(value); document.getElementById('main-content')?.scrollIntoView({ behavior: 'smooth' }); }} pageSize={12} total={rows.length} showSizeChanger={false} hideOnSinglePage /></div></> : <div className="empty-state">{filter === 'saved' ? <HeartOutlined /> : filter === 'due' ? <CheckOutlined /> : <SearchOutlined />}<h2>{filter === 'saved' && !search ? 'Giữ lại điều bạn muốn nói' : filter === 'due' && !search ? 'Chưa có mục đến hạn ôn' : 'Chưa tìm thấy nội dung phù hợp'}</h2><p>{filter === 'saved' && !search ? 'Bấm trái tim ở một từ hoặc câu. Bạn có thể quay lại luyện riêng bất cứ lúc nào.' : filter === 'learned' && !search ? 'Sau buổi học đầu tiên, các từ đã luyện sẽ xuất hiện ở đây.' : 'Thử khám phá những câu mới, hoặc thay đổi bộ lọc.'}</p><Button onClick={reset}>Khám phá tất cả</Button></div>}</div>;
}

function Method() {
  return <div className="method-grid">{[
    { icon: <BookOutlined />, color: 'green', title: 'Học cụm từ, giữ nguyên ngữ cảnh', text: 'Bắt đầu bằng vài cụm từ gắn với bài nói của bạn. Nghe mẫu, đọc to hai lần, rồi nói một câu có dùng cụm đó.', example: '“work on” → “I work on robust models for sentiment analysis.”' },
    { icon: <SoundOutlined />, color: 'purple', title: 'Nghe một câu, nói lại một câu', text: 'Nghe để ý nhịp và từ được nhấn. Nói theo cả câu hai lần. Nếu câu quá dài, chia thành hai ý nhỏ, rồi ghép lại.', example: 'Nghe mẫu → nói theo → thu âm → nghe lại → thử thêm một lần.' },
    { icon: <StarOutlined />, color: 'peach', title: 'Nhớ bằng cách tự nói ra', text: 'Ở bước tự nhớ, câu tiếng Anh được ẩn. Nhìn ý tiếng Việt rồi nói to trước khi xem mẫu. Đánh giá thật: còn vấp, nhớ được hay rất tự tin.', example: 'Còn vấp? Câu sẽ xuất hiện thêm một lần trong buổi và được hẹn ôn sớm.' },
    { icon: <ReloadOutlined />, color: 'green', title: 'Gặp lại đúng lúc, từng chút một', text: 'Các câu đã luyện được hẹn ôn sau 1, 3, 7, 14 hoặc 30 ngày theo mức nhớ bạn chọn. Mục khó quay lại sớm hơn. Bạn không phải tự quản lý thẻ.', example: 'Đây là lịch ôn đơn giản theo tự đánh giá, không phải điểm phát âm hay đánh giá của AI.' },
  ].map((item) => <article key={item.title} className="method-card panel"><span className={`icon-tile ${item.color}`}>{item.icon}</span><h2>{item.title}</h2><p>{item.text}</p><div className="method-example">{item.example}</div></article>)}<div className="method-tip"><strong>Giữ việc học đủ nhẹ để muốn quay lại.</strong><br />Bận thì chọn 10 phút. Mỗi buổi chỉ sửa 1–3 lỗi. Thu âm là tùy chọn; nghe lại một câu cũng có ích. Lỡ một ngày, cứ tiếp tục từ bài còn dang dở. Bạn không phải chạy theo lịch để học tốt.</div></div>;
}
