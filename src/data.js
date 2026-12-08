// Nội dung lộ trình 17 tuần. Mỗi ngày: [khối 3, khối 4]. Thứ tự ngày: T2..T7, CN.
export const START = '2026-12-07';
export const DAYS = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];
export const DOC_URL = 'https://claude.ai/artifact/FHwM1iJodPTgjfRbGfXaQ6';

export const PHASES = [
  { n: 1, title: 'Nền ngữ pháp nói + từ vựng lõi', weeks: [1, 4], goal: 'Nói 2–3 phút liền về nghiên cứu của mình, dùng đúng 6 nhóm cấu trúc cốt lõi; ~200 từ/cụm + 100 câu mẫu về bài báo của bạn trong Anki.',
    listen: 'BBC Learning English – 6 Minute English (có transcript), mỗi ngày một tập; ưu tiên tập về khoa học, công nghệ.', cards: '~15 thẻ Anki mới/ngày (10 từ + 5 câu)' },
  { n: 2, title: 'Ngôn ngữ thuyết trình học thuật', weeks: [5, 9], goal: 'Mở bài, chuyển ý, mô tả phương pháp, mô tả biểu đồ, kết luận bằng mẫu câu chuẩn; nói được bản 5 phút; ~450 từ/cụm + 200 câu.',
    listen: 'Tuần 5–6: video Three Minute Thesis (3MT) trên YouTube. Tuần 7–9: TED Talks khoa học/công nghệ, bật transcript.', cards: '~15 thẻ Anki mới/ngày (10 từ + 5 câu)' },
  { n: 3, title: 'Soạn và luyện bài báo cáo thật + Q&A', weeks: [10, 14], goal: 'Có script hoàn chỉnh, nói toàn bài nhìn từ khóa; trả lời 20 câu hỏi dự đoán.',
    listen: 'Bài nói hội nghị trong lĩnh vực của bạn trên YouTube (tên hội nghị + "talk"), 2–3 phút shadowing.', cards: 'Thẻ mới lấy từ chính script' },
  { n: 4, title: 'Tổng duyệt', weeks: [15, 17], goal: 'Nói toàn bài chỉ nhìn slide, đúng giờ ±1 phút; xử lý câu hỏi lạ bình tĩnh.',
    listen: 'Như giai đoạn 3.', cards: 'Không thêm thẻ mới, chỉ ôn' },
];

const w = (n, phase, title, days, note) => ({ n, phase, title, days, note });

export const WEEKS = [
  w(1, 1, 'Hiện tại đơn, hiện tại tiếp diễn, "There is / It is"', [
    ['Hiện tại đơn khẳng định: I work on… / My research focuses on… / This study investigates…', 'Giới thiệu bản thân + MSA là gì, dùng 3 phương thức nào'],
    ['Hiện tại đơn phủ định & câu hỏi: does not / do not / Does it…?', 'Vì sao mô hình MSA gặp khó khi đầu vào bị thiếu (ASR rơi từ, mặt bị che)'],
    ['Hiện tại tiếp diễn: We are currently developing… / I\'m now focusing on…', 'Nghiên cứu 2×2 đang làm: so sánh augmentation và distillation'],
    ['There is / There are + lượng từ: many, few, little, a lack of', 'Các phương pháp hiện có dùng chung công thức gì, còn thiếu bằng chứng gì'],
    ['Chủ ngữ giả: It is difficult / important / necessary to + V', '2 câu hỏi còn bỏ ngỏ: thành phần nào có ích, con số trung bình có đáng tin'],
    ['Ôn: trộn 5 cấu trúc trên, mỗi cấu trúc 2 câu mới', 'Nói liền nội dung T2–T6 trong 3 phút'],
    ['Ôn tuần', 'KIỂM TRA: "Nghiên cứu của tôi trong 2 phút" – so với bản baseline'],
  ]),
  w(2, 1, 'Quá khứ đơn, hiện tại hoàn thành', [
    ['Quá khứ đơn + 30 động từ bất quy tắc hay dùng (find–found, show–showed–shown, choose–chose…) → làm thẻ Anki', 'Bạn bắt đầu nghiên cứu này như thế nào (thấy mô hình kém khi thiếu từ)'],
    ['Quá khứ đơn kể phương pháp: We collected… / We trained… / We then tested…', 'Kể 5 bước: chuẩn bị dữ liệu → huấn luyện 4 biến thể → chọn checkpoint → đánh giá → kiểm định'],
    ['Hiện tại hoàn thành: Many studies have shown… / Researchers have proposed…', 'Nghiên cứu trước về MSA và dữ liệu thiếu đã làm được gì'],
    ['Phân biệt: mốc thời gian cụ thể → quá khứ đơn (In 2021, X proposed…); kết quả tới nay → hiện tại hoàn thành', 'Tóm tắt TFR-Net, CorrKD, LNLN (năm, ý tưởng chính)'],
    ['since / for / so far / to date / recently', 'Tới nay: 24 mô hình, 9 tỉ lệ thiếu, 2 bộ dữ liệu, phát hiện chính'],
    ['Ôn: trộn quá khứ đơn và hiện tại hoàn thành', 'Câu chuyện nghiên cứu: trước đây – đã làm – hiện tại'],
    ['Ôn tuần', 'KIỂM TRA: 3 phút "Bối cảnh và các công trình liên quan"'],
  ]),
  w(3, 1, 'Câu bị động, so sánh', [
    ['Bị động hiện tại: is/are + V3 (The data are split into… / Each sample is labelled…)', 'Mô tả MOSI/MOSEI, nhãn −3..+3 và cách làm hỏng đầu vào ([UNK], khung = 0)'],
    ['Bị động quá khứ: was/were + V3, was proposed by', 'Siêu tham số, seed, chọn checkpoint, 3 lượt làm hỏng mỗi tỉ lệ'],
    ['Chủ động với "we" vs bị động: khi thuyết trình "we" nghe tự nhiên hơn', 'Nói lại thiết kế thí nghiệm với "we": cố định gì, bật/tắt gì'],
    ['So sánh hơn/nhất: higher than, the best, much / significantly better', 'So 4 biến thể: PV thấp hơn bao nhiêu, KD nhỏ hơn bao nhiêu lần'],
    ['Động từ so sánh: outperform, exceed, be comparable to, be similar to, differ from', 'So với MMIM/kết quả đã công bố + điểm mạnh, điểm yếu của nghiên cứu'],
    ['Ôn: bị động + so sánh', 'Dữ liệu → phương pháp → kết quả, 3 phút'],
    ['Ôn tuần', 'KIỂM TRA: 3 phút "Tôi đã làm gì và kết quả ra sao"'],
  ]),
  w(4, 1, 'Mệnh đề quan hệ, từ nối', [
    ['Mệnh đề quan hệ which / that / who: a model that combines…', 'Định nghĩa partial view, missing rate, teacher, MAE, constant predictor'],
    ['Rút gọn: a method based on… / the dataset used in this study', 'Mô tả mô hình: BERT + transformer liên phương thức, văn bản làm neo'],
    ['Nguyên nhân – kết quả: because, because of, due to, therefore, as a result', 'Vì sao partial view có ích và distillation thêm rất ít'],
    ['Tương phản: however, although, while, whereas, despite', 'Ưu, nhược điểm của MMIN, CorrKD, TFR-Net'],
    ['Bổ sung & ví dụ: in addition, moreover, for example, such as', 'Ứng dụng của MSA và kết quả của bạn có ích cho ai'],
    ['Ôn nhanh cả 6 nhóm cấu trúc của giai đoạn 1', 'Tự chọn một đề khó nhất trong 4 tuần, nói lại'],
    ['Ôn giai đoạn', 'KIỂM TRA GIAI ĐOẠN: 3 phút giới thiệu toàn bộ nghiên cứu (vấn đề – cách làm – kết quả – ý nghĩa). So với baseline'],
  ]),
  w(5, 2, 'Mở bài và chuyển ý (signposting), thì tương lai', [
    ['Chào & giới thiệu: Good morning, everyone. My name is… from… Today I\'d like to talk about…', 'Chào + tên bài "Augmentation or Distillation?", 3 phiên bản'],
    ['Câu mở đầu gây chú ý: câu hỏi (Have you ever…?), con số (According to…, about X%…), tình huống (Imagine…)', '3 câu mở đầu: phụ đề tự động mất chữ / hệ thống đoán tâm trạng / hai thủ thuật'],
    ['Dàn ý bài + will / be going to: My talk is divided into three parts. First, I\'ll… Then… Finally…', 'Dàn ý 4 phần: bối cảnh – thiết kế 2×2 – 3 phát hiện – khuyến nghị'],
    ['Chuyển ý: Let\'s move on to… / Now I\'d like to turn to… / That brings me to…', '5 câu chuyển ý giữa các phần của bài'],
    ['Tóm ý & nhắc lại: So, to sum up this part… / As I mentioned earlier…', 'Mở bài + dàn ý + chuyển sang phần 1 (90 giây)'],
    ['Ôn: phân tích mở bài của một video 3MT, chép khung câu', 'Bắt chước khung mở bài đó với đề tài của bạn'],
    ['Ôn tuần', 'KIỂM TRA: mở bài hoàn chỉnh 1 phút'],
  ]),
  w(6, 2, 'Mô tả phương pháp và quy trình', [
    ['Trình tự: first, then, next, after that, finally; once…, after + V-ing', '5 bước trong Hình 1 của bài báo'],
    ['Mục đích: to / in order to / so that / we aim to', 'Mục đích của từng bước (công bằng, không thiên vị biến thể nào)'],
    ['Thành phần: consist of, be composed of, include, contain', 'Hàm mục tiêu: task loss + 5 thành phần distillation'],
    ['Giải thích hình: As shown in this figure… / On the left… / The input is fed into…', 'Giải thích Hình 2: thầy, trò, 2 công tắc PV và KD'],
    ['Thiết lập thí nghiệm: We used… / The experiments were conducted on… / We set X to Y', 'Dữ liệu, AdamW, epoch, MAE / Corr / Acc2 / Acc7'],
    ['Ôn cả tuần', 'Toàn bộ phần phương pháp, 3 phút'],
    ['Ôn tuần', 'KIỂM TRA: phần phương pháp 3 phút, có nhìn sơ đồ'],
  ]),
  w(7, 2, 'Số liệu, bảng và biểu đồ', [
    ['Đọc số: thập phân (0.85 = zero point eight five), phần trăm, số lớn, năm, đơn vị', 'Đọc to các số trong bài: 0.527, 4,659, 6–7%, p < 0.01, −0.32…'],
    ['Xu hướng: increase, rise, drop, decline, remain stable + sharply, slightly, steadily', 'Mô tả Hình 3: MAE và Corr theo tỉ lệ thiếu'],
    ['Mô tả bảng: This table compares… / The first column shows… / As we can see, X achieves the highest…', 'Mô tả Bảng 5: 4 biến thể × dải thấp / cao / trung bình'],
    ['Xấp xỉ & chênh lệch: approximately, around, nearly; improved by 3%, from X to Y', '5 kết quả chính bằng con số (0.05, 0.34→0.44, 0.003, 0.1, gần như toàn bộ)'],
    ['Hướng sự chú ý: I\'d like to draw your attention to… / What\'s interesting here is… / Notice that…', 'Kết quả với Hình 3 + Bảng 5: vùng dải cao, đường hằng số'],
    ['Ôn cả tuần', 'Toàn bộ phần kết quả, 3 phút'],
    ['Ôn tuần', 'KIỂM TRA: phần kết quả 3 phút'],
  ]),
  w(8, 2, 'Diễn giải thận trọng, điều kiện, hạn chế', [
    ['Nói thận trọng (hedging): may, might, could, seems to, appears to, tends to', 'Diễn giải thận trọng: vì sao mô hình co về hằng số, khi nào KD có ích'],
    ['Động từ báo cáo: suggest, indicate, show, demonstrate, confirm', 'Kết quả cho thấy gì: PV, tương tác, phân rã MSE, văn bản chi phối'],
    ['Câu điều kiện loại 1 và 2: If we increase X, Y will… / If we had more data, we would…', 'Nếu có nhiều seed hơn / nhãn nhiễu / xóa hết văn bản thì sao'],
    ['Hạn chế: One limitation of this study is… / This is partly because…', 'Hạn chế: 1 kiến trúc, 1 thiết kế KD, 3 seed, không có lỗi ASR'],
    ['Hướng tiếp theo: In future work, we plan to… / It would be interesting to…', 'Hướng tiếp theo: kiến trúc khác, đầu vào nhiễu, nhãn khan hiếm'],
    ['Ôn cả tuần', 'Thảo luận + hạn chế + hướng tiếp theo, 3 phút'],
    ['Ôn tuần', 'KIỂM TRA: phần thảo luận 3 phút'],
  ]),
  w(9, 2, 'Kết luận + ôn tập nhẹ (tuần Tết)', [
    ['Kết luận: To sum up… / In conclusion… / The key takeaway is…', 'Kết luận 1 phút: PV tạo độ bền vững, KD chỉ thêm chút ít, 4 khuyến nghị'],
    ['Cảm ơn & mời câu hỏi: Thank you for your attention. I\'d be happy to take any questions.', 'Kết luận + cảm ơn + mời câu hỏi'],
    ['Ôn mẫu câu tuần 5', 'Mở bài 1 phút'],
    ['Ôn mẫu câu tuần 6–7', 'Phương pháp + kết quả, 3 phút'],
    ['Chỉ Anki', 'Nghỉ Tết; nghe 1 bài TED cho vui'],
    ['Chỉ Anki', 'Nghỉ'],
    ['Anki + ôn 10 phút', 'KIỂM TRA GIAI ĐOẠN: phiên bản 5 phút của toàn bài, không nhìn script (nếu chưa nghỉ Tết thì lùi sang T2 tuần 10)'],
  ], 'Tuần này có thể học 30–40 phút/buổi. Ngày Tết chỉ cần giữ Anki 10 phút để không đứt chuỗi.'),
  w(10, 3, 'Dàn slide + mở bài, động lực, đóng góp (slide 1–3)', [
    ['Lập dàn slide: tên từng slide + số giây dự kiến (Bai_bao_cao/Dan_slide.md)', 'Bài kiểm tra 5 phút của tuần 9 nếu chưa làm; nếu đã làm: tóm tắt toàn bài 2 phút'],
    ['Viết script slide 1–2: chào, câu mở đầu, bối cảnh', 'Slide 1–2 nhìn script'],
    ['Viết slide 3: vấn đề, khoảng trống, đóng góp (In this work, we propose… Our contributions are threefold…)', 'Slide 1–3 nhìn script'],
    ['Sửa script bằng AI (prompt 2) + cắt câu dài', 'Slide 1–3, lần cuối bấm giờ'],
    ['Chuyển script slide 1–3 thành 3–5 từ khóa/slide', 'Slide 1–3 chỉ nhìn từ khóa'],
    ['Viết 4 câu hỏi khán giả có thể hỏi về phần này', 'Trả lời 4 câu, mỗi câu tối đa 45 giây'],
    ['Ôn', 'KIỂM TRA: slide 1–3 không script, đúng thời lượng dự kiến'],
  ]),
  w(11, 3, 'Phương pháp (khoảng slide 4–8)', [
    ['Viết script slide tổng quan phương pháp (sơ đồ lớn)', 'Slide đó, nhìn script'],
    ['Viết script 2 slide chi tiết kỹ thuật đầu tiên', '2 slide đó'],
    ['Viết các slide còn lại của phương pháp + dữ liệu/thiết lập', 'Các slide đó'],
    ['Sửa bằng AI; kiểm tra mọi câu chỉ vào hình (As you can see here…)', 'Cả phần phương pháp nhìn script, bấm giờ'],
    ['Chuyển thành từ khóa', 'Phương pháp chỉ nhìn từ khóa'],
    ['Viết 5 câu hỏi về phương pháp (vì sao chọn cách này, tham số, dữ liệu…)', 'Trả lời 5 câu'],
    ['Ôn', 'KIỂM TRA: slide 1 → hết phương pháp, nhìn từ khóa'],
  ]),
  w(12, 3, 'Kết quả + thảo luận (khoảng slide 9–12)', [
    ['Viết script slide kết quả chính (bảng so sánh)', 'Slide đó; đọc số thật chính xác'],
    ['Viết script các slide kết quả phụ (ablation, ví dụ, hình minh họa)', 'Các slide đó'],
    ['Viết script thảo luận: diễn giải thận trọng + hạn chế (tuần 8)', 'Phần thảo luận'],
    ['Sửa bằng AI', 'Cả kết quả + thảo luận, bấm giờ'],
    ['Chuyển thành từ khóa', 'Kết quả + thảo luận, chỉ nhìn từ khóa'],
    ['Viết 5 câu hỏi về kết quả (so với phương pháp X, ý nghĩa thống kê, trường hợp thất bại…)', 'Trả lời 5 câu'],
    ['Ôn', 'KIỂM TRA: slide 1 → hết thảo luận, nhìn từ khóa'],
  ]),
  w(13, 3, 'Kết luận + kỹ năng hỏi đáp', [
    ['Viết script kết luận + cảm ơn. Gộp 14 câu hỏi đã viết với 6 câu AI gợi ý (prompt 3) → 20 câu hỏi dự đoán', 'Kết luận, 3 lần'],
    ['Tiếp nhận & làm rõ: Thank you for the question. / Could you repeat that, please? / If I understand correctly, you\'re asking whether…', 'Trả lời 5 câu, mỗi câu mở đầu bằng một mẫu câu tiếp nhận'],
    ['Cấu trúc trả lời A–R–E: trả lời thẳng → lý do → ví dụ/số liệu, 30–60 giây', '5 câu tiếp theo theo khung A–R–E'],
    ['Khi không biết / ngoài phạm vi: That\'s beyond the scope of this study, but… / I haven\'t looked into that yet. I\'d be happy to discuss it after the session.', '5 câu khó nhất'],
    ['Khi bị phản biện: I see your point. However… / That\'s a fair concern. We addressed it by…', '5 câu còn lại'],
    ['Ôn toàn bộ mẫu câu hỏi đáp', 'Bốc thăm 8 câu bất kỳ, trả lời liền'],
    ['Ôn', 'KIỂM TRA: bốc thăm 10 câu, mỗi câu tối đa 60 giây, ghi âm, tự chấm'],
  ]),
  w(14, 3, 'Ghép toàn bài', [
    ['Ghép script toàn bài, kiểm tra câu chuyển ý giữa các phần', 'Đọc to toàn bài, bấm giờ; vượt thời lượng thì cắt'],
    ['Cắt/rút gọn theo thời gian', 'CHẠY TOÀN BÀI LẦN 1 nhìn script, ghi âm'],
    ['Nghe bản ghi, chọn 10 câu khó nói nhất, viết lại đơn giản hơn', 'Luyện riêng 10 câu đó + 2 slide yếu nhất'],
    ['Cập nhật từ khóa', 'Nửa đầu bài nhìn từ khóa + 3 câu hỏi'],
    ['—', 'Nửa sau bài nhìn từ khóa + 3 câu hỏi'],
    ['—', 'Bốc thăm 10 câu hỏi'],
    ['Ôn', 'KIỂM TRA GIAI ĐOẠN: toàn bài nhìn từ khóa, QUAY VIDEO, tự chấm 4 tiêu chí'],
  ]),
  w(15, 4, 'Từ từ khóa → chỉ nhìn slide', [
    ['', 'Đánh dấu chỗ ngắt ( / ) và từ cần nhấn trong script; nói toàn bài nhìn từ khóa theo các dấu đó'],
    ['', 'Slide 1 → giữa bài, CHỈ NHÌN SLIDE, mỗi slide 2 lần'],
    ['', 'Giữa bài → hết, chỉ nhìn slide, mỗi slide 2 lần'],
    ['', 'Toàn bài chỉ nhìn slide, ghi âm + 5 câu hỏi'],
    ['', 'Luyện riêng chỗ hay quên; thuộc 3 câu cứu hộ: Let me just check my notes. / As you can see on this slide… / Let me put it another way.'],
    ['', 'Bốc thăm 10 câu hỏi, trả lời liền'],
    ['', 'TỔNG DUYỆT 1: trình bày trước 1 người nghe thật. Nhờ họ hỏi 3 câu và góp ý 1 điểm mạnh, 1 điểm cần sửa'],
  ]),
  w(16, 4, 'Giả lập điều kiện thật', [
    ['', 'Toàn bài + 5 phút hỏi đáp, ĐỨNG, dùng máy chiếu hoặc laptop thật, QUAY VIDEO'],
    ['', 'Xem video, chọn 3 điểm sửa (tốc độ, nhìn khán giả, ngắt nghỉ); luyện lại 3 slide tệ nhất'],
    ['', 'Toàn bài 1 lần; cố ý nói chậm hơn 10% và dừng 1 giây sau mỗi ý chính'],
    ['', 'Hỏi đáp với câu hỏi lạ: chế độ voice của trợ lý AI (prompt 4)'],
    ['', 'Toàn bài 1 lần + bốc thăm 5 câu hỏi'],
    ['', 'Nhẹ: chỉ Anki + nghe 1 bài nói hội nghị'],
    ['', 'TỔNG DUYỆT 2: trước 2–3 người, đúng thời lượng, có người bấm giờ và hỏi đáp. So video với baseline'],
  ]),
  w(17, 4, 'Giảm tải, giữ phong độ', [
    ['', 'Toàn bài 1 lần + 5 câu hỏi khó nhất'],
    ['', 'THUỘC LÒNG 60 giây đầu và 60 giây cuối'],
    ['', 'Toàn bài 1 lần, tốc độ thoải mái'],
    ['', 'Nhẹ: đọc lướt slide 15 phút'],
    ['', 'Trước ngày báo cáo: chỉ đọc lướt slide, không học thêm gì mới, ngủ đủ'],
    ['', 'Theo lịch hội nghị – xem Checklist ngày báo cáo'],
    ['', 'Ghi lại các câu hỏi thật nhận được vào Bai_bao_cao/Cau_hoi_QA.md'],
  ], 'Nếu ngày hội nghị sớm hơn 1/4, rút tuần 16 còn 4 ngày.'),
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
  ['Viết lại script cho văn nói (tuần 10–14)', 'Rewrite this as a spoken conference script: short sentences (under 20 words), natural signposting between ideas, same content, B1–B2 vocabulary except technical terms. Text:\n'],
  ['Dự đoán câu hỏi Q&A (tuần 13)', 'Here is my abstract. List 10 questions a conference audience would likely ask, from easy to hard, including at least 2 critical questions about limitations. Abstract:\n'],
  ['Giả lập reviewer bằng giọng nói (tuần 16)', 'Act as a critical conference reviewer. Here is my abstract. Ask me one question at a time and wait for my spoken answer. After each answer, give one short tip in Vietnamese on how to answer better. Abstract:\n'],
];
