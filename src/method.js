const bulb = '<svg class="svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.4 1 1.1 1 1.8V16h5v-.3c0-.7.4-1.4 1-1.8A6 6 0 0 0 12 3z"/></svg>';

export const METHOD_HTML = `
<div class="stack">
  <section class="card prose">
    <h2>Một bài nói mẫu, từ đầu đến cuối</h2>
    <div class="example">
      <div class="label">${bulb}Ví dụ · Đề: hiện trạng lĩnh vực</div>
      <ul class="flow">
        <li><b>1. Từ khóa (1′)</b><span><i>many methods – clean data – real world: noisy – a lack of – our goal</i></span></li>
        <li><b>2. Nói lần 1 (3′)</b><span><i>"There are many method for this task. But they is tested on clean data. In real world, data have a lot of noise, and… ờ… missing. There is lack of study about this."</i></span></li>
        <li><b>3. Bản sửa (AI)</b><span><i>"There are many <b>methods</b> for this task. However, <b>most of them are evaluated</b> on clean data. In real-world settings, data <b>is often noisy or incomplete</b>. <b>Little attention has been paid to</b> this problem."</i></span></li>
        <li><b>4. Cụm → Anki</b><span><i>most of them are evaluated on · is often noisy or incomplete · little attention has been paid to</i></span></li>
        <li><b>5. Nói lần 2, 3</b><span>Nói lại cùng nội dung trong 2′ rồi 1′30″, cố dùng đủ 3 cụm.</span></li>
      </ul>
    </div>
    <p class="muted">Đây là đúng quy trình của khối 4 mỗi ngày. Phát âm của bạn đã ổn; điểm nghẽn là ghép câu kịp khi nói, nên mọi bước đều nhằm nạp <b>cụm từ và mẫu câu nguyên khối</b> rồi nói lặp lại đến mức tự động.</p>
  </section>

  <section class="card prose">
    <h2>Nói trước, viết sau</h2>
    <p>Tuần 1–9: <b>không viết câu trước khi nói</b>. Chỉ ghi 3–5 từ khóa, nói ngay, rồi mới viết bản sửa. Viết sẵn rồi đọc là luyện đọc, không luyện kỹ năng bạn đang thiếu.</p>
    <div class="compare" style="margin-top:14px">
      <div><span class="h">Hoạt động</span><span class="h">Trước khi nói</span><span class="h">Sau khi nói</span></div>
      <div><b>Drill ngữ pháp</b><span data-l="Trước">Không viết; nhìn mẫu câu rồi nói luôn</span><span data-l="Sau">Chép 1–2 câu hay vào Anki</span></div>
      <div><b>Bài nói hằng ngày (tuần 1–9)</b><span data-l="Trước">3–5 từ khóa + 1–2 mẫu câu của ngày</span><span data-l="Sau">Bản sửa, đọc to, nói lại</span></div>
      <div><b>Script bài báo cáo (tuần 10–14)</b><span data-l="Trước">Viết đầy đủ từng câu</span><span data-l="Sau">Rút dần: script → từ khóa → chỉ slide</span></div>
      <div><b>Hỏi đáp</b><span data-l="Trước">Chỉ ghi ý theo A–R–E</span><span data-l="Sau">Ghi lại ý trả lời tốt nhất</span></div>
      <div><b>Mở bài + kết luận (tuần 17)</b><span data-l="Trước">Viết đầy đủ và học thuộc</span><span data-l="Sau">—</span></div>
    </div>
  </section>

  <section class="card prose">
    <h2>Khi bí từ hoặc bí câu</h2>
    <div class="example">
      <div class="label">${bulb}Ví dụ</div>
      <ul class="flow">
        <li><b>Bí</b><span>"Phương pháp của tôi… ờ… cái phần kết hợp…"</span></li>
        <li><b>Khung câu + nói vòng</b><span><i>"What we did was… we built a kind of module that combines audio and text."</i></span></li>
      </ul>
    </div>
    <ul style="margin-top:12px">
      <li><b>Bắt đầu bằng khung câu đã thuộc</b> (<i>The main problem is that… / What we did was… / The reason is that…</i>), rồi điền nội dung. Đừng nghĩ cả câu tiếng Việt rồi dịch.</li>
      <li><b>Chia câu dài thành 2–3 câu ngắn.</b></li>
      <li><b>Nói vòng:</b> <i>a kind of…, something that…, the part which…</i>; tra từ đúng sau buổi học.</li>
      <li><b>Câu đệm thay cho "ờ":</b> <i>Let me think… / What I mean is… / In other words…</i></li>
      <li><b>Không chuyển sang tiếng Việt, không dừng hẳn.</b></li>
    </ul>
  </section>

  <section class="card prose">
    <h2>7 nguyên tắc của lộ trình</h2>
    <ol>
      <li><b>Lặp lại ngắt quãng:</b> Anki 10 phút mỗi ngày.</li>
      <li><b>Truy xuất chủ động:</b> nhìn tiếng Việt, nói to câu tiếng Anh trước khi lật thẻ.</li>
      <li><b>Học theo cụm:</b> <i>play a key role in</i>, không phải "role".</li>
      <li><b>Đầu vào dễ hiểu:</b> nghe tài liệu hiểu 80–90%.</li>
      <li><b>Nói ra và tự phát hiện lỗi:</b> ghi âm, nghe lại, sửa, nói lại.</li>
      <li><b>Kỹ thuật 4/3/2:</b> cùng nội dung, 3 lần, thời gian giảm dần.</li>
      <li><b>Gắn với nhiệm vụ thật:</b> mọi đề nói đều về nghiên cứu của bạn.</li>
    </ol>
  </section>

  <section class="card prose">
    <h2>Để hiệu quả nhất</h2>
    <ul>
      <li><b>Lặp lại hơn đổi đề:</b> 1 nội dung nói 3 lần tốt hơn 3 nội dung mỗi cái 1 lần.</li>
      <li><b>Luôn nghe lại bản ghi:</b> bước hay bị bỏ nhất nhưng giá trị nhất.</li>
      <li><b>Mỗi buổi chỉ sửa 3 lỗi.</b></li>
      <li><b>Độ khó vừa phải:</b> dừng hẳn hơn 5 lần/phút → rút còn 1 phút hoặc thêm từ khóa; đã trôi chảy → bỏ từ khóa, nói lâu hơn.</li>
      <li><b>Nói to, đứng nói như thật.</b></li>
    </ul>
  </section>

  <section class="card prose">
    <h2>Thẻ Anki đúng cách</h2>
    <div class="example">
      <div class="label">${bulb}Ví dụ</div>
      <div class="flash"><div><small>Mặt trước</small>Mô hình của chúng tôi vượt trội các phương pháp cơ sở (o…)</div><div><small>Mặt sau</small><i>Our model outperforms the baseline methods.</i></div></div>
    </div>
    <ul style="margin-top:12px">
      <li>Mặt trước: câu tiếng Việt + gợi ý chữ đầu. Mặt sau: câu tiếng Anh dưới 15 từ.</li>
      <li>Tối đa 8 thẻ mới/ngày. Ngập ngừng quá 3 giây → <i>Again</i>.</li>
      <li>Nghỉ lâu, thẻ tồn nhiều: đặt 0 thẻ mới trong 2–3 ngày.</li>
    </ul>
  </section>

  <section class="card prose">
    <h2>Khi bận hoặc lỡ buổi</h2>
    <ul>
      <li><b>Chỉ có 20 phút:</b> Anki 10′ + nói đề của ngày 1 lần có ghi âm 10′.</li>
      <li><b>Lỡ 1 buổi:</b> bỏ qua, học tiếp theo lịch.</li>
      <li><b>Lỡ 2–3 buổi:</b> học bù điểm ngữ pháp vào Chủ nhật.</li>
      <li><b>Lỡ cả tuần:</b> làm lại tuần đó, bỏ tuần 9 hoặc gộp tuần 11–12. Không cắt giai đoạn 3 và 4.</li>
      <li>Quy tắc duy nhất: <b>không bỏ quá 2 ngày liên tiếp.</b></li>
    </ul>
  </section>
</div>`;
