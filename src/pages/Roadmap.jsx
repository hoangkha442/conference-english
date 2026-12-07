import { Alert, Card, Checkbox, Collapse, Progress, Tag } from 'antd';
import { PHASES, WEEKS, DAYS, DAY_CHECKLIST } from '../data.js';
import { useStore, setState } from '../store.js';
import { TOTAL, dateOf, dm, fmt, todayIdx, isTestDay, doneCount } from '../lib.js';
import { PageHead } from '../components/ui.jsx';

const T = ({ color, children }) => <Tag color={color} className="m-0 mr-2 w-9 text-center">{children}</Tag>;

export default function Roadmap() {
  const s = useStore();
  const ti = todayIdx();
  const curW = ti < 0 ? 1 : ti >= TOTAL ? 17 : Math.floor(ti / 7) + 1;
  const n = doneCount(s);

  const toggle = (i, v) => setState((x) => { x.done[i] = v; if (!v) x.blocks[i] = []; });

  return (
    <>
      <PageHead eyebrow={`${fmt(dateOf(0))} – ${fmt(dateOf(TOTAL - 1))}`} title="Lộ trình 17 tuần"
        desc="Bấm vào một ngày để mở buổi học. Tick ô vuông để đánh dấu đã học." />
      <Card size="small" className="mb-6">
        <Progress percent={Math.round((n / TOTAL) * 100)} />
        <div className="text-[13px] text-ink-3">{n}/{TOTAL} buổi đã học</div>
      </Card>

      {PHASES.map((ph) => (
        <section key={ph.n} className="mb-8">
          <div className="mb-3 flex items-start gap-3">
            <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-primary text-sm font-semibold text-white">{ph.n}</span>
            <div>
              <h2 className="m-0 text-lg font-semibold">{ph.title}</h2>
              <p className="mt-0.5 mb-0 text-[13px] text-ink-2">Tuần {ph.weeks[0]}–{ph.weeks[1]} · {ph.goal}</p>
            </div>
          </div>
          <Collapse
            className="bg-white"
            expandIconPlacement="end"
            defaultActiveKey={[String(curW)]}
            items={WEEKS.filter((w) => w.phase === ph.n).map((w) => {
              const base = (w.n - 1) * 7;
              const wd = w.days.filter((_, d) => s.done[base + d]).length;
              const cur = w.n === curW;
              return {
                key: String(w.n),
                label: (
                  <div>
                    <div className="font-semibold">Tuần {w.n}: {w.title}</div>
                    <div className="text-[13px] text-ink-3">{dm(dateOf(base))} – {dm(dateOf(base + 6))}</div>
                  </div>
                ),
                extra: (
                  <div className="flex gap-1.5">
                    {cur && <Tag color="orange" className="m-0">Tuần này</Tag>}
                    <Tag color={wd === 7 ? 'success' : undefined} className="m-0">{wd}/7</Tag>
                  </div>
                ),
                children: (
                  <div className="-mx-1">
                    {w.note && <Alert className="mx-1 mb-3" type="info" showIcon title={w.note} />}
                    {w.days.map(([k3, k4], d) => {
                      const i = base + d, test = isTestDay(w.n, d), today = i === ti;
                      return (
                        <div key={d} className={`grid grid-cols-[auto_56px_1fr] items-start gap-3 rounded-md px-2 py-2.5 ${today ? 'bg-warning-soft' : 'hover:bg-page'} ${d < 6 ? 'border-b border-line' : ''}`}>
                          <Checkbox className="mt-0.5" checked={!!s.done[i]} onChange={(e) => toggle(i, e.target.checked)} aria-label={`Đã học ${DAYS[d]} ${dm(dateOf(i))}`} />
                          <a href={`#/ngay/${i}`} className="leading-tight">
                            <div className="font-semibold">{DAYS[d]}</div>
                            <div className={`text-xs ${today ? 'text-warning' : 'text-ink-3'}`}>{dm(dateOf(i))}</div>
                          </a>
                          <div className="space-y-1 text-[14px]">
                            {w.phase === 4 || d === 6 ? (
                              <div className="flex items-start"><T color={test ? 'orange' : 'blue'}>{test ? 'KT' : 'Việc'}</T><span className="font-medium">{k4}</span></div>
                            ) : (
                              <>
                                <div className="flex items-start"><T>K3</T><span className="text-ink-2">{k3}</span></div>
                                <div className="flex items-start"><T color="blue">K4</T><span className="font-medium">{k4}</span></div>
                              </>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ),
              };
            })}
          />
        </section>
      ))}

      <h2 className="mb-3 text-lg font-semibold">Checklist ngày báo cáo</h2>
      <Card styles={{ body: { padding: 8 } }}>
        {DAY_CHECKLIST.map((t, k) => (
          <label key={k} className="flex cursor-pointer gap-3 rounded-md px-3 py-2.5 hover:bg-page">
            <Checkbox checked={!!s.prep['f' + k]} onChange={(e) => setState((x) => { x.prep['f' + k] = e.target.checked; })} />
            <span className={s.prep['f' + k] ? 'text-ink-3 line-through' : ''}>{t}</span>
          </label>
        ))}
      </Card>
    </>
  );
}
