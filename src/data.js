// Nội dung lộ trình 17 tuần. Mỗi ngày: [khối 3 (ngữ pháp / việc viết), khối 4 (đề nói)]. Thứ tự ngày: T2..T7, CN.
export const START = '2026-12-07';
export const DAYS = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];
export const DOC_URL = 'https://claude.ai/artifact/FHwM1iJodPTgjfRbGfXaQ6';

export const PHASES = [
  { n: 1, title: 'Nửa đầu bài nói: Mở đầu → Thiết kế', weeks: [1, 4], goal: 'Mỗi tuần nói được 1 phần của bài (Phần 1–4, ~5 phút), phần sau nối liền phần trước; ~200 từ/cụm + 100 câu mẫu trong Anki.',
    listen: 'BBC Learning English – 6 Minute English (có transcript), mỗi ngày một tập; ưu tiên tập về khoa học, công nghệ.', cards: '~15 thẻ Anki mới/ngày (10 từ + 5 câu)' },
  { n: 2, title: 'Nửa sau bài nói: Thí nghiệm → Kết luận', weeks: [5, 9], goal: 'Phần 5–8; hết tuần 9 (07/02/2027) nói được TOÀN BÀI ~10–11 phút, sớm hơn hạn báo cáo khoảng 8 tuần.',
    listen: 'Tuần 5–6: video Three Minute Thesis (3MT) trên YouTube. Tuần 7–9: TED Talks khoa học/công nghệ, bật transcript.', cards: '~15 thẻ Anki mới/ngày (10 từ + 5 câu)' },
  { n: 3, title: 'Bỏ script + hỏi đáp', weeks: [10, 13], goal: 'Toàn bài chỉ nhìn slide, đúng giờ; trả lời được 20 câu hỏi dự đoán.',
    listen: 'Bài nói hội nghị trong lĩnh vực của bạn trên YouTube (tên hội nghị + "talk"), 2–3 phút shadowing.', cards: 'Thẻ mới: mẫu câu hỏi đáp + câu bạn tự sửa' },
  { n: 4, title: 'Ôn & tổng duyệt', weeks: [14, 17], goal: 'Chạy toàn bài nhiều lần, 3 buổi tổng duyệt trước người nghe thật; xử lý câu hỏi lạ bình tĩnh.',
    listen: 'Như giai đoạn 3.', cards: 'Không thêm thẻ mới, chỉ ôn' },
];

const w = (n, phase, title, days, note) => ({ n, phase, title, days, note });
/** Tuần 1–8: mỗi ngày T2–T6 học 1 đoạn của phần n; T7 nói liền phần, CN kiểm tra từ đầu bài đến hết phần. */
const part = (n, phase, title, days, upTo, note) => w(n, phase, `Phần ${n} · ${title}`, [
  ...days.map(([k3, k4], d) => [k3, d === 0 ? `${k4}. Nói 2 câu ★ của hôm nay${n > 1 ? `, mở đầu bằng câu nối cuối Phần ${n - 1}` : ''}` : d === 4 ? `${k4}. Nói cả Phần ${n} nhìn câu mẫu` : `${k4}. Nói nối các đoạn từ T2 đến hôm nay`]),
  ['Ôn: che tiếng Anh các câu ★ của tuần, tự nói lại', `Nói liền ${n > 1 ? `Phần ${n - 1} → ${n}` : 'Phần 1'} 3 lần: nhìn câu mẫu → nhìn từ khóa → không nhìn`],
  ['Ôn tuần', `KIỂM TRA: nói từ đầu bài đến hết Phần ${n} (~${upTo}), ghi âm`],
], note);

export const WEEKS = [
  part(1, 1, 'Mở đầu & vấn đề — hiện tại đơn, It is', [
    ['Hiện tại đơn khi giới thiệu: My name is… / I\'m from… / Today I\'d like to talk about…', 'Đoạn 1 – Chào & giới thiệu'],
    ['Câu hỏi "Have you ever…?" và "Imagine…": Have you ever watched…? / Now imagine a system that…', 'Đoạn 2 – Câu mở đầu gây chú ý'],
    ['Hiện tại đơn mô tả sự thật: This is the task of… / An MSA model predicts…', 'Đoạn 3 – MSA là gì'],
    ['Hiện tại đơn + "but" (đối lập): Most models work well when… / But in real use, …', 'Đoạn 4 – Vấn đề dữ liệu thiếu'],
    ['Chủ ngữ giả + câu hỏi chuyển ý: It is important to… / So, how do current methods…?', 'Đoạn 5 – Vì sao quan trọng + câu nối'],
  ], '1 phút 15', 'Từ tuần này: mỗi ngày học 1 đoạn (các câu có dấu ★ ở thẻ Học hôm nay). Ghép 5 đoạn của tuần = 1 phần của bài nói. Xem toàn bộ ở trang Bài nói.'),
  part(2, 1, 'Nghiên cứu trước & khoảng trống — quá khứ đơn, hiện tại hoàn thành', [
    ['Hiện tại hoàn thành + động từ bất quy tắc: Researchers have proposed… / Most of them have focused on…', 'Đoạn 1 – Tổng quan nghiên cứu trước'],
    ['Quá khứ đơn với mốc năm: In 2021, TFR-Net removed… / In 2024, CorrKD distilled…', 'Đoạn 2 – Hai công trình tiêu biểu'],
    ['Mệnh đề "which" + "such as": partial views, which are… / an auxiliary objective, such as distillation', 'Đoạn 3 – Công thức chung'],
    ['However + hiện tại hoàn thành: However, they have always been introduced together. / Nobody has tested…', 'Đoạn 4 – Chưa ai tách riêng'],
    ['Bổ sung + câu chuyển phần: In addition, … / That brings me to…', 'Đoạn 5 – Con số trung bình + câu nối'],
  ], '2 phút 30'),
  part(3, 1, 'Câu hỏi nghiên cứu & đóng góp — instead of, liệt kê, will', [
    ['Câu hỏi lựa chọn: Does it come from augmentation or from distillation? / In other words, …', 'Đoạn 1 – Câu hỏi nghiên cứu'],
    ['Instead of + V-ing: Instead of proposing another method, we… / We keep… and switch…', 'Đoạn 2 – Cách tiếp cận'],
    ['Liệt kê: Our contributions are threefold. / First, … second, … and third, …', 'Đoạn 3 – Ba đóng góp'],
    ['Tóm gọn + tương lai: In a nutshell, … / I\'ll show you the numbers…', 'Đoạn 4 – Kết quả tóm gọn'],
    ['Dàn ý với first / then / finally: My talk has three more parts… / Let\'s start with…', 'Đoạn 5 – Dàn ý + câu nối'],
  ], '3 phút 35'),
  part(4, 1, 'Thiết kế 2×2 & mô hình — mệnh đề quan hệ, rút gọn', [
    ['Định nghĩa với in which / that: A partial view is an input in which… / the probability that…', 'Đoạn 1 – Định nghĩa'],
    ['"which" nối cả mệnh đề: …two switches, which gives four variants. / then we add…', 'Đoạn 2 – Thiết kế 2×2'],
    ['Rút gọn mệnh đề: a model based on BERT / audio encoded with small transformers', 'Đoạn 3 – Mô hình'],
    ['With + N + on: With partial views on, … / With distillation on, … acts as a teacher', 'Đoạn 4 – Hai công tắc PV, KD'],
    ['Chỉ vào hình: As shown in this figure, … / So any difference comes from…', 'Đoạn 5 – Sơ đồ + câu nối'],
  ], '5 phút', 'Chủ nhật là KIỂM TRA GIAI ĐOẠN: so bản ghi với baseline.'),
  part(5, 2, 'Thiết lập thí nghiệm — câu bị động, mục đích', [
    ['Bị động quá khứ & hiện tại: The experiments were conducted on… / Each utterance is labelled with…', 'Đoạn 1 – Dữ liệu'],
    ['To + V (mục đích) + bị động: To simulate missing data, each word is removed… / is replaced by…', 'Đoạn 2 – Làm hỏng đầu vào'],
    ['Bị động + "so": Each variant was trained with… / No variant was tuned separately, so…', 'Đoạn 3 – Huấn luyện'],
    ['Mệnh đề quan hệ + This way: a rule that never sees… / This way, the selection cannot…', 'Đoạn 4 – Chọn checkpoint'],
    ['Hiện tại đơn khi báo cáo: We evaluate… and report… / As a reference, we also show…', 'Đoạn 5 – Đánh giá + câu nối'],
  ], '6 phút 25'),
  part(6, 2, 'Kết quả chính — đọc số, so sánh, mô tả bảng', [
    ['Đọc số thập phân: 0.527 = zero point five two seven / comparable to', 'Đoạn 1 – Kết quả với đầu vào đầy đủ'],
    ['Mô tả bảng: This table compares… / Each row is… / the columns show…', 'Đoạn 2 – Giới thiệu bảng'],
    ['So sánh + lower … by …: a clearly lower MAE / lower the averaged MAE by six to seven percent', 'Đoạn 3 – Tác dụng của partial view'],
    ['Đối lập + "times smaller": on the other hand / sixteen to eighteen times smaller', 'Đoạn 4 – Tác dụng của distillation'],
    ['Hướng sự chú ý: I\'d like to draw your attention to… / So the robustness comes from…', 'Đoạn 5 – Chi tiết quan trọng + câu nối'],
  ], '8 phút'),
  part(7, 2, 'Phân tích sâu — xu hướng, nguyên nhân, nói thận trọng', [
    ['Xu hướng + But: the gain is about 0.1 / it almost vanishes', 'Đoạn 1 – Nghịch lý MOSI'],
    ['Nêu nguyên nhân: The reason is… / while…', 'Đoạn 2 – Lệch nhãn'],
    ['Động từ báo cáo: When we decompose…, the bias term explains… / This shows that…', 'Đoạn 3 – Phân rã sai số'],
    ['Đối lập với "while": Corrupted text explains…, while audio and vision leave…', 'Đoạn 4 – Văn bản chi phối'],
    ['Nói thận trọng: A plausible reason is… / may matter more', 'Đoạn 5 – Diễn giải + câu nối'],
  ], '9 phút 20'),
  part(8, 2, 'Khuyến nghị, hạn chế, kết luận — điều kiện, kết luận', [
    ['Khuyến nghị: Based on these findings, … / always include…', 'Đoạn 1 – Khuyến nghị 1–2'],
    ['Câu điều kiện loại 1: if you check only one, you may draw the wrong conclusion', 'Đoạn 2 – Khuyến nghị 3–4'],
    ['Nói về hạn chế: Our study has some limitations: … / It also does not cover…', 'Đoạn 3 – Hạn chế'],
    ['Tương lai + kết luận: In future work, we plan to… / To sum up, …', 'Đoạn 4 – Hướng tiếp theo + tóm lại'],
    ['Cảm ơn & mời hỏi: Thank you very much for your attention. / I\'d be happy to take any questions.', 'Đoạn 5 – Cảm ơn'],
  ], '10–11 phút: TOÀN BÀI lần đầu, được nhìn câu mẫu'),
  w(9, 2, 'Ghép toàn bài lần 1 (tuần Tết)', [
    ['Ôn kịch bản Phần 1–2', 'Nói liền Phần 1 → 2 không nhìn'],
    ['Ôn kịch bản Phần 3–4', 'Nói liền Phần 1 → 4'],
    ['Ôn kịch bản Phần 5–6', 'Nói liền Phần 5 → 6'],
    ['Ôn kịch bản Phần 7–8', 'Nói liền Phần 5 → 8'],
    ['Chỉ Anki', 'Nghỉ Tết'],
    ['Chỉ Anki', 'Nghỉ'],
    ['Anki + ôn 10 phút', 'KIỂM TRA GIAI ĐOẠN: TOÀN BÀI (~10–11 phút) không nhìn kịch bản. Từ đây bạn đã nói được cả bài, còn ~8 tuần để ôn (nếu chưa nghỉ Tết thì lùi sang T2 tuần 10)'],
  ], 'Tuần này có thể học 30–40 phút/buổi. Ngày Tết chỉ cần giữ Anki 10 phút để không đứt chuỗi.'),
  w(10, 3, 'Bỏ script nửa đầu: Phần 1–4 → từ khóa → slide', [
    ['Làm slide 1–2 và ghi 3–5 từ khóa/slide từ kịch bản Phần 1', 'Phần 1 nhìn từ khóa, 3 lần, bấm giờ'],
    ['Làm slide 3 + từ khóa Phần 2', 'Phần 1 → 2 nhìn từ khóa'],
    ['Làm slide 4 + từ khóa Phần 3; câu nào còn dài thì sửa bằng AI (prompt 2)', 'Phần 1 → 3 nhìn từ khóa'],
    ['Làm slide 5–6 + từ khóa Phần 4', 'Phần 1 → 4 nhìn từ khóa'],
    ['Đánh dấu chỗ ngắt ( / ) và từ cần nhấn trong kịch bản Phần 1–4', 'Phần 1 → 4 chỉ nhìn slide'],
    ['Viết 6 câu hỏi khán giả có thể hỏi về Phần 1–4', 'Trả lời 6 câu, mỗi câu tối đa 45 giây'],
    ['Ôn', 'KIỂM TRA: Phần 1 → 4 chỉ nhìn slide, đúng giờ (~5 phút)'],
  ]),
  w(11, 3, 'Bỏ script nửa sau: Phần 5–8 → từ khóa → slide', [
    ['Làm slide 7 + từ khóa Phần 5', 'Phần 5 nhìn từ khóa, 3 lần'],
    ['Làm slide 8–9 + từ khóa Phần 6; kiểm tra lại mọi con số với bài báo', 'Phần 5 → 6 nhìn từ khóa'],
    ['Làm slide 10–11 + từ khóa Phần 7', 'Phần 5 → 7 nhìn từ khóa'],
    ['Làm slide 12–13 + từ khóa Phần 8', 'Phần 5 → 8 nhìn từ khóa'],
    ['Đánh dấu chỗ ngắt và từ cần nhấn Phần 5–8', 'Phần 5 → 8 chỉ nhìn slide'],
    ['Viết 8 câu hỏi về phương pháp và kết quả', 'Trả lời 8 câu theo khung A–R–E'],
    ['Ôn', 'KIỂM TRA: TOÀN BÀI chỉ nhìn slide, ghi âm, bấm giờ'],
  ]),
  w(12, 3, 'Kỹ năng hỏi đáp', [
    ['Gộp 14 câu hỏi đã viết + 6 câu AI gợi ý (prompt 3) → 20 câu hỏi dự đoán', 'Toàn bài 1 lần chỉ nhìn slide'],
    ['Tiếp nhận & làm rõ: Thank you for the question. / Could you repeat that, please? / If I understand correctly, you\'re asking whether…', 'Trả lời 5 câu, mỗi câu mở đầu bằng một mẫu câu tiếp nhận'],
    ['Cấu trúc trả lời A–R–E: trả lời thẳng → lý do → ví dụ/số liệu, 30–60 giây', '5 câu tiếp theo theo khung A–R–E'],
    ['Khi không biết / ngoài phạm vi: That\'s beyond the scope of this study, but… / I haven\'t looked into that yet.', '5 câu khó nhất'],
    ['Khi bị phản biện: I see your point. However… / That\'s a fair concern. We addressed it by…', '5 câu còn lại'],
    ['Ôn toàn bộ mẫu câu hỏi đáp', 'Bốc thăm 8 câu bất kỳ, trả lời liền'],
    ['Ôn', 'KIỂM TRA: bốc thăm 10 câu, mỗi câu tối đa 60 giây, ghi âm, tự chấm'],
  ]),
  w(13, 3, 'Cắt đúng giờ + câu hỏi về số liệu', [
    ['Bấm giờ toàn bài; nếu vượt thời lượng hội nghị thì cắt câu ở phần dài nhất', 'CHẠY TOÀN BÀI chỉ nhìn slide, ghi âm'],
    ['Nghe bản ghi, chọn 10 câu khó nói nhất, viết lại đơn giản hơn', 'Luyện riêng 10 câu đó'],
    ['Câu hỏi về lựa chọn thiết kế (vì sao BERT, vì sao 3 seed, vì sao quy tắc chọn này)', 'Trả lời 5 câu'],
    ['Câu hỏi về kết quả (ý nghĩa thống kê, so với LNLN, khi nào mô hình thất bại)', 'Trả lời 5 câu'],
    ['Thuộc lòng câu đầu Phần 1 và toàn bộ Phần 8', 'Toàn bài + 3 câu hỏi'],
    ['Ôn toàn bộ câu hỏi đáp', 'Bốc thăm 10 câu hỏi'],
    ['Ôn', 'KIỂM TRA GIAI ĐOẠN: toàn bài chỉ nhìn slide, QUAY VIDEO, tự chấm 4 tiêu chí'],
  ]),
  w(14, 4, 'Ôn toàn bài: chỉ nhìn slide', [
    ['', 'Phần 1 → 4 chỉ nhìn slide, theo dấu ngắt/nhấn, 2 lần'],
    ['', 'Phần 5 → 8 chỉ nhìn slide, 2 lần'],
    ['', 'Toàn bài + 5 câu hỏi; ghi lại phần hay quên nhất'],
    ['', 'Thuộc 3 câu cứu hộ (thẻ Học hôm nay); luyện riêng phần hay quên'],
    ['', 'Bốc thăm 10 câu hỏi, trả lời liền'],
    ['', 'Nhẹ: chỉ Anki'],
    ['', 'TỔNG DUYỆT 1: trình bày trước 1 người nghe thật. Nhờ họ hỏi 3 câu và góp ý 1 điểm mạnh, 1 điểm cần sửa'],
  ]),
  w(15, 4, 'Giả lập điều kiện thật', [
    ['', 'Toàn bài + 5 phút hỏi đáp, ĐỨNG, dùng máy chiếu hoặc laptop thật, QUAY VIDEO'],
    ['', 'Xem video, chọn 3 điểm sửa (tốc độ, nhìn khán giả, ngắt nghỉ); luyện lại 3 slide tệ nhất'],
    ['', 'Toàn bài 1 lần; cố ý nói chậm hơn 10% và dừng 1 giây sau mỗi ý chính'],
    ['', 'Hỏi đáp với câu hỏi lạ: chế độ voice của trợ lý AI (prompt 4)'],
    ['', 'Toàn bài 1 lần + bốc thăm 5 câu hỏi'],
    ['', 'Nhẹ: chỉ Anki + nghe 1 bài nói hội nghị'],
    ['', 'TỔNG DUYỆT 2: trước 2–3 người, đúng thời lượng, có người bấm giờ và hỏi đáp. So video với baseline'],
  ]),
  w(16, 4, 'Câu hỏi lạ + đúng giờ', [
    ['', 'Hỏi đáp với câu hỏi lạ (prompt 4), 10 câu'],
    ['', 'Toàn bài 1 lần, bấm giờ'],
    ['', 'Luyện riêng 3 slide yếu nhất + 5 câu hỏi khó nhất'],
    ['', 'Toàn bài 1 lần, tốc độ thoải mái'],
    ['', 'Bốc thăm 5 câu hỏi'],
    ['', 'Nhẹ: chỉ Anki'],
    ['', 'TỔNG DUYỆT 3: bản cuối, đúng thời lượng, QUAY VIDEO'],
  ]),
  w(17, 4, 'Giảm tải, giữ phong độ', [
    ['', 'Toàn bài 1 lần + 5 câu hỏi khó nhất'],
    ['', 'THUỘC LÒNG 60 giây đầu và 60 giây cuối'],
    ['', 'Toàn bài 1 lần, tốc độ thoải mái'],
    ['', 'Nhẹ: đọc lướt slide 15 phút'],
    ['', 'Trước ngày báo cáo: chỉ đọc lướt slide, không học thêm gì mới, ngủ đủ'],
    ['', 'Theo lịch hội nghị – xem Checklist ngày báo cáo'],
    ['', 'Ghi lại các câu hỏi thật nhận được vào Bai_bao_cao/Cau_hoi_QA.md'],
  ], 'Nếu ngày hội nghị sớm hơn 1/4, bỏ bớt tuần 16: bài đã sẵn sàng từ tuần 13.'),
];

export const PREP = [
  'Cài Anki (máy tính) + AnkiDroid/AnkiMobile, tạo tài khoản AnkiWeb để đồng bộ',
  'Tạo deck "Conference English" → Options: New cards/day = 15, Maximum reviews/day = 250, bật FSRS. Không cần nhập file mẫu: mỗi buổi đã có nút "Tải thẻ Anki"',
  'Điền Bai_bao_cao/Abstract.md và Thuat_ngu_chuyen_nganh.md (20 thuật ngữ)',
  'Chuẩn bị app ghi âm + công cụ chuyển giọng nói thành chữ (Google Docs voice typing / Word Dictate)',
  'Ghi âm baseline 2 phút "Giới thiệu bản thân và nghiên cứu", không chuẩn bị → Ghi_am/00_Baseline',
];

export const DAY_CHECKLIST = [
  'Trước giờ nói 30 phút: nói nhỏ 60 giây mở bài để khởi động',
  'Kiểm tra slide, clicker, đồng hồ hoặc tín hiệu thời gian của chủ tọa',
  'Mở bài: hít một hơi, nhìn khán giả, nói chậm hơn bình thường',
  'Không hiểu câu hỏi thì hỏi lại: Could you repeat the question, please?',
  'Sau buổi: ghi lại các câu hỏi thực tế',
];

export const GRAMMAR = [
  ['Hiện tại đơn', 'S + V(s/es)', 'Mô tả nghiên cứu, sự thật, nội dung slide', 'This figure shows the overall framework.'],
  ['Hiện tại tiếp diễn', 'am/is/are + V-ing', 'Việc đang làm', 'We are currently extending this method.'],
  ['Quá khứ đơn', 'V-ed / cột 2', 'Việc đã làm trong thí nghiệm', 'We collected 5,000 samples.'],
  ['Hiện tại hoàn thành', 'have/has + V3', 'Tổng quan nghiên cứu, kết quả tới nay', 'Several studies have addressed this problem.'],
  ['Tương lai', 'will / be going to + V', 'Dàn ý bài, kế hoạch', 'First, I will introduce the background.'],
  ['Bị động', 'be + V3', 'Quy trình, dữ liệu', 'The images were resized to 224 × 224.'],
  ['So sánh', '-er than / more … than / the most', 'Kết quả', 'Our method is more robust than the baseline.'],
  ['Mệnh đề quan hệ', 'N + which/that/who + V', 'Định nghĩa, mô tả', 'a module that fuses audio and text features'],
  ['Mục đích', 'to / in order to + V', 'Giải thích vì sao làm', 'We added noise to test robustness.'],
  ['Modal thận trọng', 'may / might / could + V', 'Diễn giải kết quả', 'This may be due to the small dataset.'],
  ['Điều kiện loại 1', 'If + hiện tại, will + V', 'Tình huống có thể xảy ra', 'If the noise increases, accuracy will drop.'],
  ['Điều kiện loại 2', 'If + quá khứ, would + V', 'Giả định, câu hỏi "what if"', 'If we had more data, we would train a larger model.'],
];

export const VOCAB = [
  ['Động từ nghiên cứu', 'investigate the effect of, address the problem of, propose a novel method, develop a framework, evaluate on a dataset, achieve state-of-the-art results, improve the performance of'],
  ['Danh từ cốt lõi', 'approach, framework, baseline, benchmark, performance, accuracy, robustness, limitation, contribution, assumption, trade-off'],
  ['Tính từ đánh giá', 'significant, robust, effective, efficient, consistent, comparable, promising, limited'],
  ['Bối cảnh & khoảng trống', 'has attracted growing attention, remains a challenge, little attention has been paid to, existing methods fail to'],
  ['Kết quả', 'outperform by a large margin, lead to a 5% improvement, show a consistent trend, perform poorly on'],
  ['Thảo luận', 'this suggests that, one possible explanation is, this is consistent with, in contrast to previous work'],
];

export const ERRORS = [
  ['Quên -s ngôi thứ ba', 'The model use…', 'The model uses…'],
  ['Thiếu mạo từ', 'We propose new method.', 'We propose a new method.'],
  ['Quên đuôi quá khứ', 'We test it last year.', 'We tested it last year.'],
  ['Danh từ không đếm được', 'researches, informations, equipments', 'studies, information, equipment'],
  ['Giới từ thừa', 'discuss about, emphasize on', 'discuss, emphasize'],
  ['Thiếu chủ ngữ', 'Is very important.', 'It is very important.'],
  ['Thừa "is"', 'The accuracy is increase.', 'The accuracy increases.'],
  ['Cụm từ sai', 'In other hand', 'On the other hand'],
];

export const PROMPTS = [
  ['Sửa bài nói hằng ngày (khối 4)', 'Correct the grammar and word choice of this spoken transcript. Keep my ideas and my level; make it sound natural for an academic conference talk. Then list my top 3 recurring errors with a short Vietnamese explanation, and highlight 3 upgraded phrases I should learn. Transcript:\n'],
  ['Viết lại câu kịch bản cho văn nói (tuần 10–11)', 'Rewrite this as a spoken conference script: short sentences (under 20 words), natural signposting between ideas, same content, B1–B2 vocabulary except technical terms. Text:\n'],
  ['Dự đoán câu hỏi Q&A (tuần 12)', 'Here is my abstract. List 10 questions a conference audience would likely ask, from easy to hard, including at least 2 critical questions about limitations. Abstract:\n'],
  ['Giả lập reviewer bằng giọng nói (tuần 15–16)', 'Act as a critical conference reviewer. Here is my abstract. Ask me one question at a time and wait for my spoken answer. After each answer, give one short tip in Vietnamese on how to answer better. Abstract:\n'],
];
