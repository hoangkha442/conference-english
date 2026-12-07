export const METHOD_HTML = `
<section class="card hero">
  <h1>Phương pháp học</h1>
  <p class="lead">Phát âm đã ổn; điểm nghẽn là từ vựng và ngữ pháp, nên khi nói không ghép câu kịp. Cách sửa: học <b>cụm từ và mẫu câu nguyên khối</b>, rồi nói lặp lại đến mức tự động.</p>
</section>

<section class="card">
  <h2>7 nguyên tắc</h2>
  <ol>
    <li><b>Lặp lại ngắt quãng:</b> ôn cụm từ bằng Anki 10 phút mỗi ngày.</li>
    <li><b>Truy xuất chủ động:</b> nhìn nghĩa tiếng Việt, <b>nói to</b> câu tiếng Anh trước khi lật thẻ.</li>
    <li><b>Học theo cụm:</b> mỗi thẻ là cả cụm/câu (<i>play a key role in</i>), không phải từ đơn.</li>
    <li><b>Đầu vào dễ hiểu:</b> nghe tài liệu hiểu được 80–90%; khó quá thì đổi tài liệu dễ hơn.</li>
    <li><b>Nói ra và tự phát hiện lỗi:</b> ghi âm, nghe lại, so với bản sửa, nói lại.</li>
    <li><b>Kỹ thuật 4/3/2:</b> nói cùng nội dung 3 lần với thời gian giảm dần.</li>
    <li><b>Gắn với nhiệm vụ thật:</b> mọi đề nói đều về nghiên cứu của bạn; từ tuần 10 là chính bài báo cáo.</li>
  </ol>
  <p class="note">Không bỏ quá 2 ngày liên tiếp. Bận thì học bản 20 phút: Anki 10' + nói 1 lần có ghi âm 10'.</p>
</section>

<section class="card">
  <h2>Nói trước, viết sau</h2>
  <p><b>Trong tuần 1–9, không viết câu trước khi nói.</b> Chỉ ghi 3–5 từ khóa, nói ngay, rồi mới viết bản sửa sau khi nói. Viết sẵn rồi đọc là luyện đọc, không luyện được kỹ năng bạn đang thiếu: tự ghép câu trong lúc nói.</p>
  <div class="tablewrap"><table>
    <thead><tr><th>Hoạt động</th><th>Trước khi nói</th><th>Sau khi nói</th></tr></thead>
    <tbody>
      <tr><td>Drill ngữ pháp (khối 3)</td><td>Không viết; nhìn mẫu câu rồi nói luôn</td><td>Chép 1–2 câu hay nhất vào Anki</td></tr>
      <tr><td>Bài nói hằng ngày (tuần 1–9)</td><td>1 phút ghi 3–5 từ khóa tiếng Anh + 1–2 mẫu câu của ngày</td><td>Bản sửa (transcript + AI), đọc to, nói lại</td></tr>
      <tr><td>Script bài báo cáo (tuần 10–14)</td><td>Viết đầy đủ từng câu</td><td>Rút dần: script → từ khóa → chỉ slide</td></tr>
      <tr><td>Hỏi đáp</td><td>Chỉ ghi ý theo A–R–E</td><td>Ghi lại ý trả lời tốt nhất</td></tr>
      <tr><td>Mở bài + kết luận (tuần 17)</td><td>Viết đầy đủ và học thuộc</td><td>—</td></tr>
    </tbody>
  </table></div>
</section>

<section class="card">
  <h2>Khối 4 từng bước (15 phút)</h2>
  <ol>
    <li><b>1 phút:</b> ghi 3–5 từ khóa tiếng Anh + 1–2 mẫu câu sẽ cố dùng. Không viết câu.</li>
    <li><b>3 phút – nói lần 1, ghi âm.</b> Không dừng tra từ. Được phép sai.</li>
    <li><b>6 phút – sửa:</b> chuyển bản ghi thành chữ → AI (Prompt 1) → đọc to bản sửa 2 lần → gạch chân 3 cụm "nâng cấp".</li>
    <li><b>2 phút – nói lần 2</b> không nhìn bản sửa, cố dùng 3 cụm nâng cấp.</li>
    <li><b>1 phút 30 – nói lần 3, ghi âm.</b> Nghe lại 30 giây đầu để so với lần 1.</li>
    <li>3 cụm nâng cấp → thẻ Anki ở khối 5.</li>
  </ol>
</section>

<section class="card">
  <h2>Khi bí từ hoặc bí câu</h2>
  <ul>
    <li><b>Bắt đầu bằng khung câu đã thuộc</b> (<i>The main problem is that… / What we did was… / The reason is that…</i>), rồi điền nội dung. Đừng nghĩ cả câu tiếng Việt rồi dịch.</li>
    <li><b>Chia câu dài thành 2–3 câu ngắn.</b></li>
    <li><b>Nói vòng:</b> <i>a kind of…, something that…, the part which…</i> – tra từ đúng sau buổi học.</li>
    <li><b>Câu đệm thay cho "ờ":</b> <i>Let me think… / What I mean is… / In other words…</i></li>
    <li><b>Không chuyển sang tiếng Việt, không dừng hẳn.</b></li>
  </ul>
</section>

<section class="card">
  <h2>Ví dụ một bài nói</h2>
  <p class="muted">Đề T5 tuần 1: hiện trạng lĩnh vực</p>
  <p><b>Từ khóa:</b> <i>many methods – clean data – real world: noisy – a lack of – our goal</i></p>
  <p><b>Lần 1:</b> <i>"There are many method for this task. But they is tested on clean data. In real world, data have a lot of noise, and… ờ… missing. There is lack of study about this."</i></p>
  <p><b>Bản sửa:</b> <i>"There are many <b>methods</b> for this task. However, <b>most of them are evaluated</b> on clean data. In real-world settings, data <b>is often noisy or incomplete</b>. <b>Little attention has been paid to</b> this problem."</i></p>
  <p><b>3 cụm → Anki:</b> <i>most of them are evaluated on · is often noisy or incomplete · little attention has been paid to</i></p>
</section>

<section class="card">
  <h2>Để hiệu quả nhất</h2>
  <ul>
    <li><b>Lặp lại hơn đổi đề:</b> nói 1 nội dung 3 lần tốt hơn 3 nội dung mỗi cái 1 lần.</li>
    <li><b>Luôn nghe lại bản ghi</b> – bước hay bị bỏ nhất nhưng giá trị nhất.</li>
    <li><b>Mỗi buổi chỉ sửa 3 lỗi.</b></li>
    <li><b>Độ khó vừa phải:</b> lần 1 dừng hẳn hơn 5 lần/phút → rút còn 1 phút hoặc thêm từ khóa; đã trôi chảy → bỏ từ khóa, nói lâu hơn.</li>
    <li><b>Nói to, đứng nói như thật.</b></li>
    <li><b>Đo bằng số:</b> Chủ nhật đếm số lần dừng hẳn/phút, nhập ở trang Điểm.</li>
  </ul>
</section>

<section class="card">
  <h2>Thẻ Anki đúng cách</h2>
  <ul>
    <li>Mặt trước: câu tiếng Việt + gợi ý chữ đầu. Mặt sau: câu tiếng Anh đầy đủ, dưới 15 từ.</li>
    <li>Tối đa 8 thẻ mới/ngày. Chấm <i>Again</i> nếu ngập ngừng quá 3 giây hoặc sai ngữ pháp.</li>
    <li>Nghỉ lâu, thẻ tồn nhiều: đặt 0 thẻ mới trong 2–3 ngày cho tới khi hết tồn.</li>
  </ul>
</section>

<section class="card">
  <h2>Khi lỡ buổi</h2>
  <ul>
    <li><b>Lỡ 1 buổi:</b> bỏ qua, học tiếp theo lịch.</li>
    <li><b>Lỡ 2–3 buổi:</b> học bù điểm ngữ pháp vào Chủ nhật, thay phần ôn.</li>
    <li><b>Lỡ cả tuần:</b> làm lại tuần đó, bỏ tuần 9 hoặc gộp tuần 11–12. Không cắt giai đoạn 3 và 4.</li>
  </ul>
</section>`;
