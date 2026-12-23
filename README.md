# Conference English

Không gian học từ vựng, nghe và nói lại cả câu để tự tin thuyết trình nghiên cứu. Nội dung 17 tuần được giữ lại, học theo tiến độ thực tế với buổi 10, 20 hoặc 30 phút.

## Luồng học

- **Góc học tập:** đề xuất buổi đầu tiên chưa hoàn thành, có thể tiếp tục buổi dang dở.
- **Buổi học:** ôn nội dung đến hạn → học cụm từ → nghe và nói lại → che tiếng Anh để tự nhớ. Có thể luyện riêng từng phần.
- **Từ vựng:** một danh sách liên tục, tự tải thêm khi cuộn; tìm trên toàn bộ kho bằng tiếng Anh hoặc tiếng Việt không dấu. Ba nhóm Tất cả / Đã lưu / Cần ôn; lọc tuần và mục đã học mở trong nút Lọc. Nghe, lưu, học từng mục ngay trên dòng; nút Học 10 mục tạo buổi học từ đúng kết quả đang lọc. Giữ bộ lọc khi quay lại.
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
| Primary | `#2457d6` | Hành động chính, điều hướng, nội dung đang chọn |
| Secondary | `#087a70` | Nghe, nói, nội dung mở rộng |
| Warning | `#c76a05` | Mục đến hạn ôn, nội dung cần luyện lại |
| Success | `#15803d` | Đã hoàn thành, mức nhớ tốt |
| Danger | `#dc2626` | Lỗi và trạng thái đang ghi âm |
| Background | `#f3f5f8` | Nền trung tính, danh sách trắng, chữ xanh đen |

Token antd ở `src/theme.js` khớp với `@theme` trong `src/index.css`. Bố cục và màu bổ sung ở `src/refinements.css`; tất cả breakpoint nằm trong cùng CSS layer để hoạt động đúng khi thu gọn và đổi kích thước. Giao diện có bố cục điện thoại, focus bàn phím và tôn trọng `prefers-reduced-motion`.

Sidebar có phần điều hướng cuộn riêng, thanh cuộn mảnh, header và cài đặt luôn nhìn thấy trên cửa sổ thấp. Dùng nút thu gọn để chuyển sang chỉ biểu tượng; kéo mép phải để đổi độ rộng 200–320 px, hoặc focus mép kéo và dùng phím trái/phải. Lựa chọn được lưu cùng cài đặt học, tương thích dữ liệu cũ. Trên điện thoại, điều hướng chuyển xuống đáy màn hình.

## Âm thanh và dữ liệu

Giọng đọc dùng Web Speech API của thiết bị, có tốc độ 0.7× / 0.9× / 1×. Thu âm dùng MediaRecorder, cần HTTPS hoặc localhost và quyền micro; bản thu chỉ tồn tại tạm trong buổi, có nút tải về. Thiết bị không hỗ trợ micro hoặc giọng đọc vẫn cho phép luyện bằng cách nói to và tự đánh giá.

Tiến độ, lịch ôn, mục đã lưu và buổi dang dở được lưu trong localStorage với khóa cũ `conf-en-v1`. Dữ liệu cũ được bổ sung trường mới khi đọc, không xóa tiến độ và điểm đã có. Muốn chuyển máy, dùng Sao lưu / Khôi phục trong trang Tiến bộ.

## Kiểm tra

```
npm test
npm run build
```

Kiểm tra trình duyệt không cần thêm dependency: mở Vite ở `127.0.0.1:5173` và Chrome headless với hồ sơ thử riêng, bật `--remote-debugging-port=9222`, rồi chạy `npm run test:ui`. Script chỉ sử dụng tab localhost trong trình duyệt thử, kiểm tra buổi học trọn vẹn, lưu/tiếp tục, bookmark, các trang và bố cục mobile. Ảnh kiểm tra ở `.artifacts/` (không đưa vào git).
