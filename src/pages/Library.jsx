import { useMemo, useState } from 'react';
import { Alert, Card, Input, Segmented, Table, Tabs, Tag } from 'antd';
import { SoundOutlined } from '@ant-design/icons';
import { GRAMMAR, VOCAB, ERRORS, PROMPTS, DAYS } from '../data.js';
import { LESSONS } from '../lessons.js';
import { canSpeak, speak } from '../speech.js';
import { go } from '../lib.js';
import { PageHead, Example, FixPair, CopyPrompt } from '../components/ui.jsx';

const TABS = [['phuong-phap', 'Phương pháp'], ['ngu-phap', 'Ngữ pháp'], ['tu-vung', 'Từ vựng'], ['loi-sai', 'Lỗi hay gặp'], ['prompt', 'Prompt AI']];
const USED = ['Khối 4 mỗi ngày (tuần 1–9)', 'Tuần 10–11, khi câu kịch bản còn dài', 'Tuần 12', 'Tuần 15–16, chế độ giọng nói'];

export default function Library({ tab }) {
  if (!TABS.some(([k]) => k === tab)) tab = 'phuong-phap';
  const body = { 'phuong-phap': <Method />, 'ngu-phap': <Grammar />, 'tu-vung': <Vocab />, 'loi-sai': <Errors />, prompt: <Prompts /> }[tab];
  return (
    <>
      <PageHead eyebrow="Tra cứu" title="Thư viện" />
      <Tabs activeKey={tab} onChange={(k) => go('thu-vien/' + k)} items={TABS.map(([key, label]) => ({ key, label }))} className="mb-2" />
      {body}
    </>
  );
}

function Grammar() {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {GRAMMAR.map(([n, f, u, e]) => (
        <Card key={n} size="small">
          <Example ex={{ type: 'node', node: <span className="font-medium">{e}</span> }} className="mb-3" />
          <div className="mb-2 flex flex-wrap gap-1.5"><Tag color="blue" className="m-0">{n}</Tag><Tag className="m-0 font-mono">{f}</Tag></div>
          <div className="text-[13px] text-ink-2">Dùng khi: {u}</div>
        </Card>
      ))}
    </div>
  );
}

/** Toàn bộ từ/cụm và câu mẫu mới trong lộ trình (bỏ qua các buổi ôn). */
const BANK = Object.entries(LESSONS).flatMap(([w, days]) => days.flatMap((d, k) => (d?.v ? [
  ...d.v.map((x, n) => ({ key: `${w}-${k}-v${n}`, kind: 'v', week: +w, day: k, ...split(x) })),
  ...d.s.map((x, n) => ({ key: `${w}-${k}-s${n}`, kind: 's', week: +w, day: k, ...split(x) })),
] : [])));
function split(x) { x = x.replace(/^\* /, ''); const i = x.indexOf(' = '); return { en: x.slice(0, i), vi: x.slice(i + 3) }; }

function Vocab() {
  const [kind, setKind] = useState('v');
  const [q, setQ] = useState('');
  const rows = useMemo(() => {
    const t = q.trim().toLowerCase();
    return BANK.filter((r) => r.kind === kind && (!t || r.en.toLowerCase().includes(t) || r.vi.toLowerCase().includes(t)));
  }, [kind, q]);
  const nV = BANK.filter((r) => r.kind === 'v').length, nS = BANK.length - nV;
  const columns = [
    { title: 'Buổi', key: 'when', width: 104, responsive: ['sm'], render: (_, r) => <span className="whitespace-nowrap text-[13px] text-ink-3">Tuần {r.week} · {DAYS[r.day]}</span> },
    { title: 'Tiếng Anh', dataIndex: 'en', render: (en, r) => (
      <span className="flex items-start gap-1.5">
        {canSpeak && <button type="button" aria-label="Nghe phát âm" onClick={() => speak(en)} className="mt-0.5 shrink-0 cursor-pointer rounded border-0 bg-transparent p-0.5 text-ink-3 hover:bg-primary-soft hover:text-primary"><SoundOutlined /></button>}
        <span><span className="font-medium text-ink">{en}</span><span className="block text-ink-2 sm:hidden">{r.vi}</span><span className="block text-xs text-ink-3 sm:hidden">Tuần {r.week} · {DAYS[r.day]}</span></span>
      </span>
    ) },
    { title: 'Tiếng Việt', dataIndex: 'vi', responsive: ['sm'], render: (vi) => <span className="text-ink-2">{vi}</span> },
  ];
  return (
    <div className="space-y-3">
      <Card size="small" title="Kho từ vựng theo bài báo của bạn" extra={<span className="text-[13px] text-ink-3">{nV} từ/cụm · {nS} câu</span>}>
        <div className="mb-3 flex flex-wrap gap-2">
          <Segmented value={kind} onChange={setKind} options={[{ label: 'Từ & cụm từ', value: 'v' }, { label: 'Câu mẫu', value: 's' }]} />
          <Input.Search allowClear placeholder="Tìm: distillation, MAE, tỉ lệ thiếu…" value={q} onChange={(e) => setQ(e.target.value)} className="w-full sm:w-72" />
        </div>
        <Table size="small" rowKey="key" columns={columns} dataSource={rows} pagination={{ pageSize: 20, showSizeChanger: false, size: 'small' }} />
      </Card>
      <div className="pt-2 text-xs font-semibold uppercase tracking-wide text-ink-3">Cụm học thuật dùng chung</div>
      {VOCAB.map(([g, list]) => (
        <Card key={g} size="small" title={g}>
          <div className="flex flex-wrap gap-1.5">{list.split(', ').map((p) => <Tag key={p} className="m-0 py-0.5 text-[13px]">{p}</Tag>)}</div>
        </Card>
      ))}
      <Alert type="info" showIcon title="Cách đọc thuật ngữ" description="Bấm loa để nghe. Thuật ngữ khó (distillation, correlation, modality…) kiểm tra thêm trên YouGlish để nghe người thật nói." />
    </div>
  );
}

function Errors() {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {ERRORS.map(([n, bad, good]) => (
        <Card key={n} size="small" title={n}><FixPair bad={bad} good={good} /></Card>
      ))}
    </div>
  );
}

function Prompts() {
  return (
    <div className="space-y-3">
      {PROMPTS.map(([t, p], k) => (
        <Card key={t} title={<div className="py-1"><div>{t}</div><div className="text-[13px] font-normal text-ink-3">Dùng ở: {USED[k]}</div></div>}
          extra={<CopyPrompt k={k} label="Copy" type="primary" ghost />}>
          <pre className="m-0 whitespace-pre-wrap rounded-md border border-line bg-page p-3 font-mono text-[13px] leading-relaxed text-ink-2">{p}<span className="text-primary">[dán nội dung của bạn]</span></pre>
        </Card>
      ))}
      <Card title="Lấy bản chữ từ bản ghi âm">
        <p className="m-0 text-ink-2">Google Docs → Công cụ → Nhập bằng giọng nói (chọn English), phát bản ghi gần micro; hoặc Word → Home → Dictate.</p>
      </Card>
    </div>
  );
}

/* ---------------- Phương pháp: ví dụ trước, nguyên tắc sau ---------------- */
const Li = ({ children }) => <li className="pl-1 text-ink-2 marker:text-ink-3">{children}</li>;
const B = ({ children }) => <b className="font-semibold text-ink">{children}</b>;
const Fix = ({ children }) => <b className="font-semibold text-success">{children}</b>;

const COMPARE = [
  ['Drill ngữ pháp', 'Không viết; nhìn mẫu câu rồi nói luôn', 'Chép 1–2 câu hay vào Anki'],
  ['Đoạn bài nói hằng ngày (tuần 1–8)', 'Có sẵn câu ★ trong kịch bản; thay [ngoặc vuông] bằng thông tin của bạn', 'Bản sửa, đọc to, nói lại'],
  ['Bỏ script (tuần 10–11)', 'Kịch bản đã có ở trang Bài nói', 'Rút dần: kịch bản → từ khóa → chỉ slide'],
  ['Hỏi đáp', 'Chỉ ghi ý theo A–R–E', 'Ghi lại ý trả lời tốt nhất'],
  ['Câu đầu Phần 1 + Phần 8 (tuần 13)', 'Học thuộc nguyên văn', '—'],
];

function Method() {
  return (
    <div className="space-y-4">
      <Card title="Một bài nói mẫu, từ đầu đến cuối">
        <Example title="Ví dụ · Đề: hiện trạng lĩnh vực" ex={{ type: 'flow', items: [
          ['1. Từ khóa (1′)', <i key="a">many methods – clean data – real world: noisy – a lack of – our goal</i>],
          ['2. Nói lần 1 (3′)', <i key="b">"There are many method for this task. But they is tested on clean data. In real world, data have a lot of noise, and… ờ… missing. There is lack of study about this."</i>],
          ['3. Bản sửa (AI)', <i key="c">"There are many <Fix>methods</Fix> for this task. However, <Fix>most of them are evaluated</Fix> on clean data. In real-world settings, data <Fix>is often noisy or incomplete</Fix>. <Fix>Little attention has been paid to</Fix> this problem."</i>],
          ['4. Cụm → Anki', <i key="d">most of them are evaluated on · is often noisy or incomplete · little attention has been paid to</i>],
          ['5. Nói lần 2, 3', 'Nói lại cùng nội dung trong 2′ rồi 1′30″, cố dùng đủ 3 cụm.'],
        ] }} />
        <p className="mt-4 mb-0 text-ink-2">Đây là đúng quy trình của khối 4 mỗi ngày. Phát âm của bạn đã ổn; điểm nghẽn là ghép câu kịp khi nói, nên mọi bước đều nhằm nạp <B>cụm từ và mẫu câu nguyên khối</B> rồi nói lặp lại đến mức tự động.</p>
      </Card>

      <Card title="Nói trước, viết sau">
        <Alert type="warning" showIcon className="mb-4" title={<>Tuần 1–9: <B>không viết câu trước khi nói</B>. Chỉ ghi 3–5 từ khóa, nói ngay, rồi mới viết bản sửa.</>}
          description="Viết sẵn rồi đọc là luyện đọc, không luyện kỹ năng bạn đang thiếu." />
        <Table size="small" pagination={false} rowKey="0" scroll={{ x: 560 }} dataSource={COMPARE}
          columns={[
            { title: 'Hoạt động', dataIndex: 0, render: (v) => <span className="font-medium">{v}</span> },
            { title: 'Trước khi nói', dataIndex: 1 },
            { title: 'Sau khi nói', dataIndex: 2 },
          ]} />
      </Card>

      <Card title="Khi bí từ hoặc bí câu">
        <Example ex={{ type: 'flow', items: [
          ['Bí', '"Phương pháp của tôi… ờ… cái phần kết hợp…"'],
          ['Khung câu + nói vòng', <i key="a">"What we did was… we built a kind of module that combines audio and text."</i>],
        ] }} />
        <ul className="mt-4 mb-0 space-y-1.5 pl-5">
          <Li><B>Bắt đầu bằng khung câu đã thuộc</B> (<i>The main problem is that… / What we did was… / The reason is that…</i>), rồi điền nội dung. Đừng nghĩ cả câu tiếng Việt rồi dịch.</Li>
          <Li><B>Chia câu dài thành 2–3 câu ngắn.</B></Li>
          <Li><B>Nói vòng:</B> <i>a kind of…, something that…, the part which…</i>; tra từ đúng sau buổi học.</Li>
          <Li><B>Câu đệm thay cho "ờ":</B> <i>Let me think… / What I mean is… / In other words…</i></Li>
          <Li><B>Không chuyển sang tiếng Việt, không dừng hẳn.</B></Li>
        </ul>
      </Card>

      <div className="grid gap-4 sm:grid-cols-2">
        <Card title="7 nguyên tắc của lộ trình">
          <ol className="m-0 space-y-1.5 pl-5">
            <Li><B>Lặp lại ngắt quãng:</B> Anki 10 phút mỗi ngày.</Li>
            <Li><B>Truy xuất chủ động:</B> nhìn tiếng Việt, nói to câu tiếng Anh trước khi lật thẻ.</Li>
            <Li><B>Học theo cụm:</B> <i>play a key role in</i>, không phải "role".</Li>
            <Li><B>Đầu vào dễ hiểu:</B> nghe tài liệu hiểu 80–90%.</Li>
            <Li><B>Nói ra và tự phát hiện lỗi:</B> ghi âm, nghe lại, sửa, nói lại.</Li>
            <Li><B>Kỹ thuật 4/3/2:</B> cùng nội dung, 3 lần, thời gian giảm dần.</Li>
            <Li><B>Gắn với nhiệm vụ thật:</B> mọi đề nói đều về nghiên cứu của bạn.</Li>
          </ol>
        </Card>
        <Card title="Để hiệu quả nhất">
          <ul className="m-0 space-y-1.5 pl-5">
            <Li><B>Lặp lại hơn đổi đề:</B> 1 nội dung nói 3 lần tốt hơn 3 nội dung mỗi cái 1 lần.</Li>
            <Li><B>Luôn nghe lại bản ghi:</B> bước hay bị bỏ nhất nhưng giá trị nhất.</Li>
            <Li><B>Mỗi buổi chỉ sửa 3 lỗi.</B></Li>
            <Li><B>Độ khó vừa phải:</B> dừng hẳn hơn 5 lần/phút → rút còn 1 phút hoặc thêm từ khóa; đã trôi chảy → bỏ từ khóa, nói lâu hơn.</Li>
            <Li><B>Nói to, đứng nói như thật.</B></Li>
          </ul>
        </Card>
      </div>

      <Card title="Thẻ Anki đúng cách">
        <Example ex={{ type: 'card', front: 'Mô hình của chúng tôi vượt trội các phương pháp cơ sở (o…)', back: 'Our model outperforms the baseline methods.' }} />
        <ul className="mt-4 mb-0 space-y-1.5 pl-5">
          <Li>Mặt trước: câu tiếng Việt + gợi ý chữ đầu. Mặt sau: câu tiếng Anh dưới 15 từ.</Li>
          <Li>Mỗi buổi có sẵn file thẻ (nút <B>Tải thẻ Anki</B>). Trong Anki đặt <i>New cards/day = 15</i> (mỗi buổi ~10 từ + 5 câu): thẻ dư tự dời sang hôm sau.</Li>
          <Li>Ngập ngừng quá 3 giây → <i>Again</i>.</Li>
          <Li>Nghỉ lâu, thẻ tồn nhiều: đặt 0 thẻ mới trong 2–3 ngày.</Li>
        </ul>
      </Card>

      <Card title="Khi bận hoặc lỡ buổi">
        <ul className="m-0 space-y-1.5 pl-5">
          <Li><B>Chỉ có 20 phút:</B> Anki 10′ + nói đề của ngày 1 lần có ghi âm 10′.</Li>
          <Li><B>Lỡ 1 buổi:</B> bỏ qua, học tiếp theo lịch.</Li>
          <Li><B>Lỡ 2–3 buổi:</B> học bù điểm ngữ pháp vào Chủ nhật.</Li>
          <Li><B>Lỡ cả tuần ở tuần 1–8:</B> vẫn học phần của tuần đó trước (bài nói phải đủ 8 phần), rồi rút bớt tuần 9 hoặc tuần 16.</Li>
          <Li>Quy tắc duy nhất: <B>không bỏ quá 2 ngày liên tiếp.</B></Li>
        </ul>
      </Card>
    </div>
  );
}
