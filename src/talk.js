// Dàn bài nói ~10–11 phút (~1.100 từ, nói ~110 từ/phút), 8 phần nối nhau. Phần n được học trong tuần n (T2→T6, mỗi ngày 1 đoạn).
// Kịch bản = các câu bắt đầu bằng '* ' trong LESSONS[tuần] (xem lessons.js), nên học xong ngày nào
// là có ngay đoạn đó của bài. Câu cuối mỗi phần là câu nối sang phần sau.
import { LESSONS } from './lessons.js';

export const PARTS = [
  { n: 1, title: 'Mở đầu & vấn đề', slides: '1–2', sec: 75, why: 'Chào, gây chú ý, nêu bài toán MSA và vì sao dữ liệu thiếu là vấn đề.',
    days: ['Chào & giới thiệu', 'Câu mở đầu gây chú ý', 'MSA là gì', 'Vấn đề dữ liệu thiếu', 'Vì sao quan trọng → câu nối'] },
  { n: 2, title: 'Nghiên cứu trước & khoảng trống', slides: '3', sec: 75, why: 'Người khác đã làm gì, họ có chung công thức gì, còn thiếu gì.',
    days: ['Tổng quan', 'Hai công trình tiêu biểu', 'Công thức chung', 'Chưa ai tách riêng', 'Con số trung bình → câu nối'] },
  { n: 3, title: 'Câu hỏi nghiên cứu & đóng góp', slides: '4', sec: 65, why: 'Từ khoảng trống → câu hỏi của bạn, cách trả lời, 3 đóng góp, dàn ý phần còn lại.',
    days: ['Câu hỏi nghiên cứu', 'Cách tiếp cận', 'Ba đóng góp', 'Kết quả tóm gọn', 'Dàn ý → câu nối'] },
  { n: 4, title: 'Thiết kế 2×2 & mô hình', slides: '5–6', sec: 90, why: 'Định nghĩa, bốn biến thể, mô hình chung, hai công tắc PV và KD.',
    days: ['Định nghĩa', 'Thiết kế 2×2', 'Mô hình', 'Hai công tắc PV, KD', 'Sơ đồ → câu nối'] },
  { n: 5, title: 'Thiết lập thí nghiệm', slides: '7', sec: 80, why: 'Dữ liệu, cách làm hỏng đầu vào, huấn luyện, chọn checkpoint, cách đánh giá.',
    days: ['Dữ liệu', 'Làm hỏng đầu vào', 'Huấn luyện', 'Chọn checkpoint', 'Đánh giá → câu nối'] },
  { n: 6, title: 'Kết quả chính', slides: '8–9', sec: 90, why: 'Bảng chính: partial view tạo độ bền vững, distillation rất nhỏ.',
    days: ['Đầu vào đầy đủ', 'Giới thiệu bảng', 'Tác dụng của PV', 'Tác dụng của KD', 'Chi tiết quan trọng → câu nối'] },
  { n: 7, title: 'Phân tích sâu', slides: '10–11', sec: 85, why: 'Vì sao MOSI khác, phân rã sai số, văn bản chi phối, diễn giải thận trọng.',
    days: ['Nghịch lý MOSI', 'Lệch nhãn', 'Phân rã sai số', 'Văn bản chi phối', 'Diễn giải → câu nối'] },
  { n: 8, title: 'Khuyến nghị, hạn chế, kết luận', slides: '12–13', sec: 75, why: 'Bốn khuyến nghị, hạn chế, hướng tiếp theo, tóm lại, cảm ơn.',
    days: ['Khuyến nghị 1–2', 'Khuyến nghị 3–4', 'Hạn chế', 'Hướng tiếp + tóm lại', 'Cảm ơn, mời hỏi'] },
];

export const TOTAL_SEC = PARTS.reduce((x, p) => x + p.sec, 0);
export const partOfWeek = (wn) => PARTS.find((p) => p.n === wn) || null;
/** Thời lượng từ đầu bài đến hết phần n (giây). */
export const secUpTo = (n) => PARTS.filter((p) => p.n <= n).reduce((x, p) => x + p.sec, 0);
/** 215 → '3 phút 35', 300 → '5 phút' */
export const mmss = (s) => (s % 60 ? `${Math.floor(s / 60)} phút ${s % 60}` : `${s / 60} phút`);

const strip = (x) => x.slice(2);
const pair = (x) => { const k = x.indexOf(' = '); return [x.slice(0, k), x.slice(k + 3)]; };
/** Kịch bản phần n, chia theo ngày: [{ day: 'Chào & giới thiệu', d: 0, lines: [[en, vi]] }] */
export function scriptOf(n) {
  const p = partOfWeek(n), week = LESSONS[n] || [];
  return p.days.map((day, d) => ({ day, d, lines: (week[d]?.s || []).filter((x) => x.startsWith('* ')).map((x) => pair(strip(x))) }));
}
export const linesOf = (n) => scriptOf(n).flatMap((x) => x.lines);
