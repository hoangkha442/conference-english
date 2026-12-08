// Các khối của một buổi học. Mỗi khối: ví dụ (hiện đầu tiên) → nhiệm vụ của ngày → các bước làm.
// example.type: card | flow | fix | list | score
export const BLOCKS = {
  anki: {
    name: 'Ôn Anki', min: 10,
    example: { type: 'card', front: 'Mô hình của chúng tôi vượt trội các phương pháp cơ sở (o…)', back: 'Our model outperforms the baseline methods.' },
    steps: ['Mở deck "Conference English", ôn hết thẻ đến hạn.', 'Nhìn mặt tiếng Việt, NÓI TO cả câu tiếng Anh trước khi lật.', 'Ngập ngừng quá 3 giây hoặc sai ngữ pháp → bấm Again.'],
  },
  listen: {
    name: 'Nghe có chủ đích', min: 10, taskLabel: 'Nguồn nghe',
    example: { type: 'flow', items: [['Nghe thấy', '"…little attention has been paid to noisy data…"'], ['Chép vào sổ', 'little attention has been paid to'], ['Câu của bạn', 'Little attention has been paid to missing modalities.']] },
    steps: ['Lượt 1 – không phụ đề: nói lại ý chính bằng 1–2 câu tiếng Anh.', 'Lượt 2 – có phụ đề: chép 2–3 cụm dùng được cho bài của bạn.', 'Shadowing 1 phút: nói đè theo người nói, bắt chước nhịp và chỗ ngắt.'],
  },
  grammar: {
    name: 'Từ vựng & câu mẫu', min: 20, taskLabel: 'Ngữ pháp đi kèm',
    example: { type: 'list', items: ['We collected 5,000 samples.', 'Several studies have addressed this problem.', 'Our method is more robust than the baseline.'] },
    steps: ['5 phút – ở thẻ "Học hôm nay": bấm loa nghe từng từ và câu, đọc to theo 2 lần.', '5 phút – chuyển sang "Tự kiểm tra": nhìn tiếng Việt, nói tiếng Anh rồi mới mở. Sai thì đọc lại 3 lần.', '5 phút – Đoạn văn mẫu (cuối thẻ): nghe 1 lần, đọc to 2 lần, rồi bật Tự kiểm tra: nhìn bản tiếng Việt, nói lại cả đoạn bằng tiếng Anh.', '5 phút – đặt 3 câu mới về bài báo của bạn, mỗi câu dùng 2–3 từ hôm nay và cấu trúc ngữ pháp ở trên. Nói to, không viết trước.'],
  },
  speak: {
    name: 'Nói ghi âm 4/3/2', min: 15, taskLabel: 'Đề nói hôm nay', prompt: 0,
    example: { type: 'flow', items: [['Từ khóa', 'many methods – clean data – noisy – a lack of'], ['Lần 1 (còn lỗi)', 'There are many method… they is tested on clean data…'], ['Bản sửa', 'There are many methods. However, most of them are evaluated on clean data.'], ['Cụm → Anki', 'most of them are evaluated on']] },
    steps: ['1 phút: ghi 3–5 từ khóa tiếng Anh. Không viết câu.', '3 phút: nói lần 1, ghi âm. Không dừng tra từ.', '6 phút: chuyển bản ghi thành chữ → dán vào AI với prompt sửa bài → đọc to bản sửa 2 lần → chọn 3 cụm "nâng cấp".', '2 phút: nói lần 2, cố dùng 3 cụm đó.', '1 phút 30: nói lần 3, ghi âm, so với lần 1.'],
  },
  log: {
    name: 'Ghi sổ & tạo thẻ', min: 5,
    example: { type: 'fix', bad: 'The model use two encoders.', good: 'The model uses two encoders.', note: 'Quên -s ngôi thứ ba' },
    steps: ['Bấm "Tải thẻ Anki" ở thẻ Học hôm nay → mở Anki → File → Import (khoảng 15 thẻ).', 'Ghi 2–3 lỗi vào So_hoc/Loi_hay_gap.md (câu sai → câu đúng), thêm 1–2 câu tự sửa vào Anki.'],
  },

  anki3: {
    name: 'Ôn Anki', min: 10,
    example: { type: 'card', front: 'Đóng góp của chúng tôi gồm ba điểm (Our c…)', back: 'Our contributions are threefold.' },
    steps: ['Ôn thẻ đến hạn, nói to cả câu.', 'Thẻ mới: nhập file của buổi + vài câu từ chính script của bạn.'],
  },
  listen3: {
    name: 'Nghe + shadowing', min: 5, taskLabel: 'Nguồn nghe',
    example: { type: 'flow', items: [['Câu chuyển ý nghe được', '"With that in mind, let\'s look at the results."'], ['Dùng cho slide của bạn', 'With that in mind, let\'s look at our experiments.']] },
    steps: ['Chọn 1 đoạn 2–3 phút, nói đè theo người nói.', 'Chép 1–2 câu chuyển ý hay để dùng trong script.'],
  },
  vocab3: {
    name: 'Từ vựng & câu mẫu', min: 10,
    example: { type: 'flow', items: [['Nghe + đọc theo', 'overview – at a high level – the core idea'], ['Tự kiểm tra', '"Ở mức tổng quát, ý tưởng cốt lõi rất đơn giản." → At a high level, the core idea is very simple.'], ['Dùng ngay', 'Dùng câu vừa học khi trả lời câu hỏi hôm nay.']] },
    steps: ['Ở thẻ "Học hôm nay": bấm loa, đọc to theo từng từ và câu; ngày hỏi đáp thì đọc to Câu trả lời mẫu 2 lần.', 'Chuyển sang "Tự kiểm tra", nói hết các câu tiếng Anh.', 'Ngày ôn kịch bản: nói cả đoạn ở chế độ Tự kiểm tra, sai câu nào đọc lại câu đó 3 lần.'],
  },
  script: {
    name: 'Chuẩn bị: slide, từ khóa, câu hỏi', min: 10, taskLabel: 'Việc hôm nay', prompt: 1,
    example: { type: 'flow', items: [['Câu kịch bản', 'Our design has two switches, which gives four variants.'], ['Từ khóa trên giấy', 'two switches → four variants'], ['Trên slide', 'Bảng 2×2: WM · WM+KD · WM+PV · WM+PV+KD']] },
    steps: ['Làm việc của ngày (ô bên trên). Kịch bản có sẵn ở trang Bài nói.', 'Mỗi slide tối đa 3–5 từ khóa, không chép cả câu lên slide.', 'Câu nào nói hay vấp: dán vào AI với prompt viết lại cho văn nói, rồi cập nhật.'],
  },
  practice: {
    name: 'Luyện nói', min: 20, taskLabel: 'Phần luyện hôm nay',
    example: { type: 'flow', items: [['Script', 'We propose a new framework. It combines audio and text…'], ['Từ khóa', 'new framework – audio + text – robust'], ['Chỉ nhìn slide', 'Nói lại đủ ý, không cần đúng từng chữ.']] },
    steps: ['Nói phần của ngày ít nhất 3 lần.', 'Mỗi lần nhìn ít hơn: script → từ khóa → chỉ slide.', 'Ghi âm lần cuối và bấm giờ.'],
  },
  log3: {
    name: 'Ghi sổ', min: 5,
    example: { type: 'fix', bad: 'The proposed approach demonstrates substantially superior performance across all evaluated benchmarks.', good: 'Our method works better on all three datasets.', note: 'Câu vấp 3 lần → viết lại đơn giản hơn' },
    steps: ['Ghi câu bị vấp.', 'Viết lại câu đó đơn giản hơn ngay trong script.'],
  },

  sunReview: {
    name: 'Ôn mẫu câu tuần', min: 15,
    example: { type: 'card', front: 'Che phần tiếng Anh: "Nhiều nghiên cứu đã chỉ ra rằng…"', back: 'Many studies have shown that…' },
    steps: ['Mở lại các câu mẫu của 6 ngày trong tuần.', 'Che tiếng Anh, nhìn ý tiếng Việt, tự nói lại.'],
  },
  sunTest: {
    name: 'Bài kiểm tra tuần', min: 20, taskLabel: 'Đề kiểm tra',
    example: { type: 'flow', items: [['Chuẩn bị', '1 phút ghi từ khóa'], ['Ghi âm', '1 lần duy nhất, không dừng, không làm lại'], ['Lưu file', 'Ghi_am/Tuan_xx/CN_kiemtra.m4a']] },
    steps: ['Ghi từ khóa trong 1 phút.', 'Bấm ghi âm, nói hết đề một lần, không dừng.', 'Lưu file vào thư mục tuần.'],
  },
  sunScore: {
    name: 'Tự chấm', min: 10,
    example: { type: 'score', items: [['Trôi chảy', 3], ['Ngữ pháp', 2], ['Từ vựng', 3], ['Rõ ý', 4]], extra: 'Tổng 12/20 · 4 lần dừng/phút' },
    steps: ['Nghe lại bản ghi.', 'Chấm 4 tiêu chí, mỗi tiêu chí 1–5 điểm.', 'Đếm số lần dừng hẳn mỗi phút.', 'Nhập vào trang Tiến độ.'],
    link: ['#/tien-do', 'Nhập điểm tuần'],
  },
  sunPreview: {
    name: 'Xem trước tuần sau', min: 5,
    example: { type: 'list', items: ['Tuần sau học cấu trúc gì?', 'Đề nói nào khó nhất? Ghi trước 2–3 từ khóa.'] },
    steps: ['Mở Lộ trình, đọc lướt bảng tuần sau.'],
    link: ['#/lo-trinh', 'Mở Lộ trình'],
  },

  anki4: {
    name: 'Ôn Anki', min: 10,
    example: { type: 'card', front: 'Để tôi nói theo cách khác (Let me p…)', back: 'Let me put it another way.' },
    steps: ['Ôn thẻ đến hạn. Không thêm thẻ mới.'],
  },
  rehearse: {
    name: 'Việc của ngày', min: 45, taskLabel: 'Hôm nay',
    example: { type: 'list', items: ['Let me just check my notes.', 'As you can see on this slide…', 'Let me put it another way.'], title: '3 câu cứu hộ khi quên' },
    steps: ['Đứng nói như thật, nhìn vào "khán giả".', 'Quên ý thì dùng câu cứu hộ, không dừng hẳn.', 'Ghi âm hoặc quay video lần cuối.'],
  },
  log4: {
    name: 'Ghi sổ', min: 5,
    example: { type: 'fix', bad: 'Slide 7: quên ý thứ hai', good: 'Thêm 1 từ khóa lên slide 7, luyện riêng 3 lần', note: '' },
    steps: ['Ghi chỗ quên hoặc vấp.', 'Luyện lại riêng chỗ đó 3 lần.'],
  },
};

export const PLANS = {
  a: ['anki', 'grammar', 'listen', 'speak', 'log'],
  b: ['anki3', 'vocab3', 'listen3', 'script', 'practice', 'log3'],
  sun: ['anki', 'sunReview', 'sunTest', 'sunScore', 'sunPreview'],
  p4: ['anki4', 'rehearse', 'log4'],
};
