import Vocabulary from '../components/Vocabulary.jsx';
import { Card } from 'antd';
import { BookOutlined, ReloadOutlined, SoundOutlined, StarOutlined } from '@ant-design/icons';
import { GRAMMAR, ERRORS, PROMPTS } from '../data.js';
import { CopyPrompt, Example, FixPair, PageHead } from '../components/ui.jsx';
import { ListenButton } from '../components/learning-ui.jsx';

const RESOURCES = [['phuong-phap', 'Cách học hiệu quả'], ['ngu-phap', 'Ngữ pháp trong câu'], ['loi-sai', 'Lỗi thường gặp'], ['prompt', 'Trợ lý AI']];

export default function Library({ tab }) {
  if (tab === 'tu-vung') return <Vocabulary />;
  const active = RESOURCES.some(([key]) => key === tab) ? tab : 'phuong-phap';
  return <div className="animate-in"><PageHead eyebrow="MỘT CHÚT HƯỚNG DẪN, ĐỂ HỌC DỄ HƠN" title="Cẩm nang học tập" desc="Mọi phương pháp đều quay về một điều: giúp bạn nói được thành câu." /><nav className="vocab-tabs" aria-label="Cẩm nang">{RESOURCES.map(([key, label]) => <a className={`vocab-tab ${active === key ? 'active' : ''}`} href={`#/thu-vien/${key}`} aria-current={active === key ? 'page' : undefined} key={key}>{label}</a>)}</nav>{active === 'phuong-phap' ? <Method /> : active === 'ngu-phap' ? <div className="method-grid">{GRAMMAR.map(([name, formula, usage, example]) => <Card key={name} title={name}><span className="mini-pill green">{formula}</span><p className="text-ink-2 text-xs leading-7">Dùng khi: {usage}</p><Example ex={{ type: 'node', node: <span lang="en">{example}</span> }} /><ListenButton text={example} className="mt-4" /></Card>)}</div> : active === 'loi-sai' ? <div className="method-grid">{ERRORS.map(([name, bad, good]) => <Card key={name} title={name}><FixPair bad={bad} good={good} /><ListenButton text={good} label="Nghe câu đúng" className="mt-4" /></Card>)}</div> : <div className="space-y-5">{PROMPTS.map(([title, prompt], index) => <Card title={title.replace(' (khối 4)', '')} key={title} extra={<CopyPrompt k={index} label="Sao chép" />}><pre className="whitespace-pre-wrap rounded-xl bg-page p-5 text-xs leading-7 text-ink-2">{prompt}<span className="text-primary">[Dán nội dung của bạn]</span></pre></Card>)}</div>}</div>;
}

function Method() {
  return <div className="method-grid">{[
    { icon: <BookOutlined />, color: 'green', title: 'Học cụm từ, giữ nguyên ngữ cảnh', text: 'Bắt đầu bằng vài cụm từ gắn với bài nói của bạn. Nghe mẫu, đọc to hai lần, rồi nói một câu có dùng cụm đó.', example: '“work on” → “I work on robust models for sentiment analysis.”' },
    { icon: <SoundOutlined />, color: 'purple', title: 'Nghe một câu, nói lại một câu', text: 'Nghe để ý nhịp và từ được nhấn. Nói theo cả câu hai lần. Nếu câu quá dài, chia thành hai ý nhỏ, rồi ghép lại.', example: 'Nghe mẫu → nói theo → thu âm → nghe lại → thử thêm một lần.' },
    { icon: <StarOutlined />, color: 'peach', title: 'Nhớ bằng cách tự nói ra', text: 'Ở bước tự nhớ, câu tiếng Anh được ẩn. Nhìn ý tiếng Việt rồi nói to trước khi xem mẫu. Đánh giá thật: còn vấp, nhớ được hay rất tự tin.', example: 'Còn vấp? Câu sẽ xuất hiện thêm một lần trong buổi và được hẹn ôn sớm.' },
    { icon: <ReloadOutlined />, color: 'green', title: 'Gặp lại đúng lúc, từng chút một', text: 'Các câu đã luyện được hẹn ôn sau 1, 3, 7, 14 hoặc 30 ngày theo mức nhớ bạn chọn. Mục khó quay lại sớm hơn. Bạn không phải tự quản lý thẻ.', example: 'Đây là lịch ôn đơn giản theo tự đánh giá, không phải điểm phát âm hay đánh giá của AI.' },
  ].map((item) => <article key={item.title} className="method-card panel"><span className={`icon-tile ${item.color}`}>{item.icon}</span><h2>{item.title}</h2><p>{item.text}</p><div className="method-example">{item.example}</div></article>)}<div className="method-tip"><strong>Giữ việc học đủ nhẹ để muốn quay lại.</strong><br />Bận thì chọn 10 phút. Mỗi buổi chỉ sửa 1–3 lỗi. Thu âm là tùy chọn; nghe lại một câu cũng có ích. Lỡ một ngày, cứ tiếp tục từ bài còn dang dở. Bạn không phải chạy theo lịch để học tốt.</div></div>;
}
