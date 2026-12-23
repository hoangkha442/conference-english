# Conference English

Không gian học từ vựng, nghe và nói lại cả câu để tự tin thuyết trình nghiên cứu. Nội dung 17 tuần được giữ lại, học theo tiến độ thực tế với buổi 10, 20 hoặc 30 phút.

## Luồng học

- **Góc học tập:** đề xuất buổi đầu tiên chưa hoàn thành, có thể tiếp tục buổi dang dở.
- **Buổi học:** ôn nội dung đến hạn → học cụm từ → nghe và nói lại → che tiếng Anh để tự nhớ. Có thể luyện riêng từng phần.
- **Từ vựng:** tìm bằng tiếng Anh hoặc tiếng Việt (hỗ trợ không dấu), lọc theo tuần, đã học, đã lưu hoặc đến hạn ôn. Bấm trái tim để giữ lại, bấm mũi tên để luyện riêng.
- **Nghe & nói:** toàn bộ kịch bản 8 phần và đoạn văn trong ngữ cảnh, có chế độ tự nhớ.
- **Lộ trình:** 119 buổi luôn mở; hoàn thành được ghi theo hoạt động học, không theo ngày trên lịch.
- **Tiến bộ:** nhịp học thực, các buổi gần đây, tự đánh giá tùy chọn và sao lưu.

Lịch ôn đơn giản dựa trên tự đánh giá, có các mốc 1/3/7/14/30 ngày. Mục còn khó xuất hiện thêm một lần trong buổi. Đây không phải hệ thống chấm phát âm hoặc điểm AI. Không cần Anki.

## Chạy trên máy

```
npm install
npm run dev
```

## Deploy lên Vercel

Import repo này trên vercel.com. Vercel tự nhận Vite: lệnh build `npm run build`, thư mục output `dist`.

## Sửa nội dung

- Nội dung: `src/data.js`, `src/lessons.js`, `src/paragraphs.js`
- Chọn bài, xếp lượt học và hẹn ôn: `src/learning.js`
- Lưu trạng thái, giữ tương thích dữ liệu cũ: `src/store.js`
- Giao diện: React + antd 6 + Tailwind 4 (`src/App.jsx`, `src/pages/*`); màu dùng chung ở `src/theme.js` và `src/index.css`
- Buổi học tập trung: `src/pages/Study.jsx`
- Kho từ vựng và cẩm nang: `src/pages/Library.jsx`

## Hệ màu

| Vai trò | Màu | Sử dụng |
| --- | --- | --- |
| Primary | `#277969` | Hành động chính, điều hướng, tiến độ |
| Secondary | `#8370b4` | Nghe, nói, nội dung mở rộng |
| Accent / warning | `#bd713b` | Nhắc ôn, câu cần luyện thêm |
| Success | `#36836a` | Hoàn thành |
| Danger | `#c45f65` | Lỗi và trạng thái ghi âm |
| Background | `#f7f8fa` | Nền trang; thẻ trắng, màu nhạt theo ngữ cảnh |

Token antd ở `src/theme.js` khớp với `@theme` trong `src/index.css`. Giao diện có bố cục điện thoại, focus bàn phím và tôn trọng `prefers-reduced-motion`.

## Âm thanh và dữ liệu

Giọng đọc dùng Web Speech API của thiết bị, có tốc độ 0.7× / 0.9× / 1×. Thu âm dùng MediaRecorder, cần HTTPS hoặc localhost và quyền micro; bản thu chỉ tồn tại tạm trong buổi, có nút tải về. Thiết bị không hỗ trợ micro hoặc giọng đọc vẫn cho phép luyện bằng cách nói to và tự đánh giá.

Tiến độ, lịch ôn, mục đã lưu và buổi dang dở được lưu trong localStorage với khóa cũ `conf-en-v1`. Dữ liệu cũ được bổ sung trường mới khi đọc, không xóa tiến độ và điểm đã có. Muốn chuyển máy, dùng Sao lưu / Khôi phục trong trang Tiến bộ.

## Kiểm tra

```
npm test
npm run build
```

Kiểm tra trình duyệt không cần thêm dependency: mở Vite ở `127.0.0.1:5173` và Chrome headless với hồ sơ thử riêng, bật `--remote-debugging-port=9222`, rồi chạy `npm run test:ui`. Script chỉ sử dụng tab localhost trong trình duyệt thử, kiểm tra buổi học trọn vẹn, lưu/tiếp tục, bookmark, các trang và bố cục mobile. Ảnh kiểm tra ở `.artifacts/` (không đưa vào git).
