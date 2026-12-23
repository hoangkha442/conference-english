import { useEffect, useMemo, useRef, useState } from 'react';
import { Button, Checkbox, Input, Popover, Segmented, Select } from 'antd';
import { AudioOutlined, BookFilled, BookOutlined, CheckOutlined, FilterOutlined, SearchOutlined } from '@ant-design/icons';
import { BANK, createCollectionSession, dueItems, toggleSaved } from '../learning.js';
import { useStore, setState } from '../store.js';
import { go } from '../lib.js';
import { ListenButton } from './learning-ui.jsx';

const VIEW_KEY = 'vocabulary-view';
const BATCH = 50;
const DEFAULT_VIEW = { query: '', kind: 'v', group: 'all', week: 0, learned: false, shown: BATCH };
const normalize = (text) => text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
function readView() {
  try { return { ...DEFAULT_VIEW, ...JSON.parse(sessionStorage.getItem(VIEW_KEY) || '{}') }; }
  catch { return DEFAULT_VIEW; }
}

export default function Vocabulary() {
  const s = useStore();
  const [view, setView] = useState(readView);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const search = useRef(null);
  const sentinel = useRef(null);
  const savedIds = useMemo(() => new Set(s.saved), [s.saved]);
  const dueIds = useMemo(() => new Set(dueItems(s).map((item) => item.id)), [s.memory]);
  const weeks = useMemo(() => [...new Set(BANK.map((item) => Math.floor(item.day / 7) + 1))], []);
  const update = (changes) => setView((old) => ({ ...old, ...changes, shown: BATCH }));
  const activeFilters = Number(view.week > 0) + Number(view.learned);

  useEffect(() => {
    try { sessionStorage.setItem(VIEW_KEY, JSON.stringify(view)); } catch { /* View preferences are optional. */ }
  }, [view]);
  useEffect(() => {
    const focusSearch = (event) => {
      if (event.key !== '/' || event.ctrlKey || event.metaKey || event.altKey || event.target.closest('input, textarea, [contenteditable="true"]')) return;
      event.preventDefault(); search.current?.focus();
    };
    window.addEventListener('keydown', focusSearch);
    return () => window.removeEventListener('keydown', focusSearch);
  }, []);

  const rows = useMemo(() => {
    const query = normalize(view.query.trim());
    return BANK.filter((item) => item.kind === view.kind
      && (!view.week || Math.floor(item.day / 7) + 1 === view.week)
      && (!view.learned || s.memory[item.id])
      && (!query || normalize(`${item.en} ${item.vi}`).includes(query))
      && (view.group === 'all' || view.group === 'saved' && savedIds.has(item.id) || view.group === 'due' && dueIds.has(item.id)));
  }, [view.query, view.kind, view.week, view.learned, view.group, s.memory, savedIds, dueIds]);

  useEffect(() => {
    if (!sentinel.current || view.shown >= rows.length || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setView((old) => ({ ...old, shown: old.shown + BATCH }));
    }, { rootMargin: '400px' });
    observer.observe(sentinel.current);
    return () => observer.disconnect();
  }, [view.shown, rows.length]);

  const counts = useMemo(() => {
    const items = BANK.filter((item) => item.kind === view.kind);
    return { all: items.length, saved: items.filter((item) => savedIds.has(item.id)).length, due: items.filter((item) => dueIds.has(item.id)).length };
  }, [view.kind, savedIds, dueIds]);
  const practiceCount = Math.min(10, rows.length);
  const startPractice = () => {
    if (!practiceCount) return;
    const title = view.group === 'due' ? 'Ôn từ đến hạn' : view.group === 'saved' ? 'Luyện mục đã lưu' : view.query ? `Luyện từ: ${view.query.trim()}` : 'Luyện từ vựng';
    const session = createCollectionSession(rows, s, title);
    setState((draft) => { draft.session = session; });
    go(`hoc/${session.day}/collection`);
  };
  const filters = (
    <div className="vocabulary-filters">
      <label htmlFor="vocabulary-week">Tuần trong lộ trình</label>
      <Select id="vocabulary-week" aria-label="Lọc theo tuần" value={view.week} onChange={(week) => update({ week })} options={[{ value: 0, label: 'Tất cả tuần' }, ...weeks.map((week) => ({ value: week, label: `Tuần ${week}` }))]} />
      <Checkbox checked={view.learned} onChange={(event) => update({ learned: event.target.checked })}>Chỉ hiện mục đã học</Checkbox>
      <div className="vocabulary-filter-actions"><Button type="text" onClick={() => update({ week: 0, learned: false })}>Xóa bộ lọc</Button><Button type="primary" onClick={() => setFiltersOpen(false)}>Xong</Button></div>
    </div>
  );

  return (
    <div className="vocabulary-page animate-in">
      <header className="vocabulary-heading">
        <div><h1>Từ vựng của tôi</h1><p>Tìm, nghe và học ngay trong một danh sách.</p></div>
        <Button type="primary" size="large" icon={<AudioOutlined />} disabled={!practiceCount} onClick={startPractice}>Học {practiceCount || ''} mục</Button>
      </header>

      <div className="vocabulary-toolbar">
        <Input ref={search} size="large" allowClear prefix={<SearchOutlined />} suffix={<kbd>/</kbd>} placeholder="Tìm tiếng Anh hoặc tiếng Việt…" aria-label="Tìm từ vựng" value={view.query} onChange={(event) => update({ query: event.target.value })} />
        <Segmented aria-label="Loại nội dung" value={view.kind} onChange={(kind) => update({ kind })} options={[{ value: 'v', label: 'Từ vựng' }, { value: 's', label: 'Câu mẫu' }]} />
      </div>

      <div className="vocabulary-scope">
        <div className="vocabulary-groups" role="group" aria-label="Nhóm từ vựng">
          {[['all', 'Tất cả'], ['saved', 'Đã lưu'], ['due', 'Cần ôn']].map(([group, label]) => (
            <button key={group} type="button" className={view.group === group ? 'active' : ''} aria-pressed={view.group === group} onClick={() => update({ group })}>{label}<span>{counts[group]}</span></button>
          ))}
        </div>
        <Popover placement="bottomRight" trigger="click" open={filtersOpen} onOpenChange={setFiltersOpen} content={filters}>
          <Button type={activeFilters ? 'primary' : 'text'} ghost={!!activeFilters} icon={<FilterOutlined />} aria-expanded={filtersOpen}>Lọc{activeFilters ? ` · ${activeFilters}` : ''}</Button>
        </Popover>
      </div>

      {rows.length > 0 ? (
        <>
          <div className="vocabulary-list" aria-label="Danh sách từ và câu">
            <div className="vocabulary-list-head" aria-hidden="true"><span /> <span>TIẾNG ANH</span><span>NGHĨA TIẾNG VIỆT</span><span /></div>
            {rows.slice(0, view.shown).map((item) => {
              const saved = savedIds.has(item.id);
              return (
                <article className="vocabulary-row" key={item.id}>
                  <ListenButton text={item.en} label="" className="vocabulary-listen" ariaLabel={`Nghe ${item.en}`} />
                  <span className="vocabulary-english" lang="en">{item.en}</span>
                  <span className="vocabulary-meaning">{item.vi}</span>
                  <div className="vocabulary-row-actions">
                    <button type="button" className={`vocabulary-save ${saved ? 'is-saved' : ''}`} aria-label={saved ? `Bỏ lưu ${item.en}` : `Lưu ${item.en}`} aria-pressed={saved} title={saved ? 'Bỏ lưu' : 'Lưu lại'} onClick={() => toggleSaved(item.id)}>{saved ? <BookFilled /> : <BookOutlined />}</button>
                    <button type="button" className="vocabulary-practice" onClick={() => go(`luyen/${encodeURIComponent(item.id)}`)} aria-label={`Học ${item.en}`}>Học</button>
                  </div>
                </article>
              );
            })}
          </div>
          <div ref={sentinel} className="vocabulary-list-end" role="status">
            {view.shown < rows.length ? <>Đã hiện {Math.min(view.shown, rows.length)}/{rows.length} mục · cuộn để xem tiếp{!('IntersectionObserver' in window) && <Button onClick={() => setView((old) => ({ ...old, shown: old.shown + BATCH }))}>Xem tiếp</Button>}</> : `${rows.length} mục · đã hiện toàn bộ`}
          </div>
        </>
      ) : (
        <div className="empty-state">
          {view.group === 'saved' ? <BookOutlined /> : view.group === 'due' ? <CheckOutlined /> : <SearchOutlined />}
          <h2>{view.query || activeFilters ? 'Chưa có kết quả phù hợp' : view.group === 'saved' ? 'Những từ bạn lưu sẽ ở đây' : 'Chưa có mục cần ôn'}</h2>
          <p>{view.group === 'saved' && !view.query ? 'Bấm biểu tượng lưu cạnh một từ để giữ lại.' : 'Bạn có thể tìm từ khác hoặc xem toàn bộ kho từ vựng.'}</p>
          <Button onClick={() => setView({ ...DEFAULT_VIEW, kind: view.kind })}>Xem tất cả</Button>
        </div>
      )}
    </div>
  );
}
