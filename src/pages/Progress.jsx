import { App, Button, Card, Col, InputNumber, Row, Statistic, Table, Upload } from 'antd';
import { DownloadOutlined, FireOutlined, CheckCircleOutlined, TrophyOutlined, UploadOutlined } from '@ant-design/icons';
import { BLOCKS } from '../blocks.js';
import { useStore, setState } from '../store.js';
import { TOTAL, CRIT, totalOf, doneCount, streak } from '../lib.js';
import { PageHead, Example } from '../components/ui.jsx';

const weekName = (wn) => (wn ? `Tuần ${wn}` : 'Baseline');

function Chart({ scores }) {
  const pts = [];
  for (let wn = 0; wn <= 17; wn++) { const t = totalOf(scores[wn]); if (t != null) pts.push([wn, t]); }
  if (pts.length < 2) return (
    <Example ex={{ type: 'node', node: <span className="text-ink-2">Biểu đồ hiện khi có điểm của ít nhất 2 tuần (tính cả baseline). Ví dụ: Baseline 9 → Tuần 1 11 → Tuần 2 13.</span> }} />
  );
  const W = 640, H = 230, L = 34, R = 16, T = 14, B = 30;
  const x = (wn) => L + (wn / 17) * (W - L - R), y = (v) => T + (1 - v / 20) * (H - T - B);
  const line = pts.map(([a, b], k) => `${k ? 'L' : 'M'}${x(a)},${y(b)}`).join(' ');
  const area = `${line} L${x(pts.at(-1)[0])},${y(0)} L${x(pts[0][0])},${y(0)} Z`;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="block h-auto w-full" role="img" aria-label="Tổng điểm theo tuần">
      {[0, 5, 10, 15, 20].map((v) => (
        <g key={v}>
          <line x1={L} x2={W - R} y1={y(v)} y2={y(v)} className="stroke-line" />
          <text x={L - 8} y={y(v) + 4} textAnchor="end" className="fill-ink-3 text-[11px]">{v}</text>
        </g>
      ))}
      {[[0, 'Gốc'], [4, 'T4'], [9, 'T9'], [14, 'T14'], [17, 'T17']].map(([wn, t]) => (
        <text key={wn} x={x(wn)} y={H - 8} textAnchor="middle" className="fill-ink-3 text-[11px]">{t}</text>
      ))}
      <path d={area} className="fill-primary/10" />
      <path d={line} className="fill-none stroke-primary stroke-[2.5]" strokeLinejoin="round" />
      {pts.map(([a, b]) => (
        <circle key={a} cx={x(a)} cy={y(b)} r="5" className="fill-white stroke-primary stroke-[2.5]"><title>{weekName(a)}: {b}/20</title></circle>
      ))}
    </svg>
  );
}

export default function Progress() {
  const s = useStore();
  const { message } = App.useApp();
  let last = null;
  for (let wn = 17; wn >= 0; wn--) { const t = totalOf(s.scores[wn]); if (t != null) { last = [wn, t]; break; } }

  const setScore = (wn, k, v) => setState((x) => { x.scores[wn] ||= {}; x.scores[wn][k] = v ?? ''; });
  const cell = (wn, k, props) => (
    <InputNumber size="small" controls={false} className="w-14" value={s.scores[wn]?.[k] === '' ? null : s.scores[wn]?.[k]}
      onChange={(v) => setScore(wn, k, v)} {...props} />
  );
  const columns = [
    { title: 'Tuần', dataIndex: 'wn', fixed: 'left', width: 96, render: weekName },
    ...CRIT.map(([k, n]) => ({ title: n, key: k, align: 'center', render: (_, r) => cell(r.wn, k, { min: 1, max: 5, 'aria-label': `${n} ${weekName(r.wn)}` }) })),
    { title: 'Dừng/phút', key: 's', align: 'center', render: (_, r) => cell(r.wn, 's', { min: 0, step: 0.5, 'aria-label': 'Số lần dừng mỗi phút' }) },
    { title: 'Tổng', key: 't', align: 'center', render: (_, r) => { const t = totalOf(s.scores[r.wn]); return t == null ? <span className="text-ink-3">–</span> : <b className="text-primary">{t}</b>; } },
  ];

  const exportFile = () => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify(s, null, 2)], { type: 'application/json' }));
    a.download = `conference-english-${new Date().toISOString().slice(0, 10)}.json`; a.click();
  };
  const importFile = (file) => {
    file.text().then((txt) => {
      try { const data = JSON.parse(txt); setState(() => data); message.success('Đã nhập dữ liệu'); } catch { message.error('File không hợp lệ'); }
    });
    return false;
  };

  return (
    <>
      <PageHead eyebrow="Đo bằng số" title="Tiến độ" desc="Mỗi Chủ nhật, chấm bài kiểm tra theo 4 tiêu chí (1–5 điểm) và nhập vào bảng." />
      <Row gutter={[12, 12]} className="mb-6">
        <Col xs={24} sm={8}><Card><Statistic title="Buổi đã học" value={doneCount(s)} suffix={`/ ${TOTAL}`} prefix={<CheckCircleOutlined />} styles={{ content: { color: '#52c41a' } }} /></Card></Col>
        <Col xs={12} sm={8}><Card><Statistic title="Ngày liên tiếp" value={streak(s)} prefix={<FireOutlined />} styles={{ content: { color: '#fa8c16' } }} /></Card></Col>
        <Col xs={12} sm={8}><Card><Statistic title={last ? `Điểm ${last[0] ? 'tuần ' + last[0] : 'baseline'}` : 'Điểm gần nhất'} value={last ? last[1] : '–'} suffix={last ? '/ 20' : ''} prefix={<TrophyOutlined />} styles={{ content: { color: '#1677ff' } }} /></Card></Col>
      </Row>

      <Card title="Tổng điểm theo tuần" extra={<span className="text-[13px] text-ink-3">tối đa 20</span>} className="mb-6">
        <Chart scores={s.scores} />
      </Card>

      <Card title="Bảng điểm Chủ nhật" className="mb-6">
        <Example ex={BLOCKS.sunScore.example} className="mb-4" />
        <Table size="small" pagination={false} rowKey="wn" columns={columns} scroll={{ x: 560 }}
          dataSource={Array.from({ length: 18 }, (_, wn) => ({ wn }))} />
        <p className="mt-3 mb-0 text-[13px] text-ink-2">Điểm không tăng sau 2 tuần liền → lặp lại tuần yếu nhất thay vì học tiếp.</p>
      </Card>

      <Card title="Sao lưu">
        <p className="mt-0 text-ink-2">Tiến độ chỉ lưu trên trình duyệt này. Chuyển sang máy khác: tải file sao lưu, rồi nhập ở máy kia.</p>
        <div className="flex flex-wrap gap-2">
          <Button type="primary" icon={<DownloadOutlined />} onClick={exportFile}>Tải file sao lưu</Button>
          <Upload accept="application/json" showUploadList={false} beforeUpload={importFile}>
            <Button icon={<UploadOutlined />}>Nhập file sao lưu</Button>
          </Upload>
        </div>
      </Card>
    </>
  );
}
