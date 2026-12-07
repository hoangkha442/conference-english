# Conference English

Lộ trình 17 tuần (7/12/2026 – 4/4/2027) luyện nói tiếng Anh để thuyết trình hội nghị, 60 phút/ngày.

## Chạy trên máy

```
npm install
npm run dev
```

## Deploy lên Vercel

Import repo này trên vercel.com. Vercel tự nhận Vite: lệnh build `npm run build`, thư mục output `dist`.

## Sửa nội dung

- Lịch 17 tuần, ngữ pháp, từ vựng, prompt: `src/data.js`
- Giao diện: React + antd 6 + Tailwind 4 (`src/App.jsx`, `src/pages/*`); màu dùng chung ở `src/theme.js` và `src/index.css`
- Trang Phương pháp: `src/pages/Library.jsx`

Tiến độ và điểm chỉ lưu trong trình duyệt (localStorage). Muốn chuyển sang máy khác, dùng nút sao lưu ở trang Điểm.
