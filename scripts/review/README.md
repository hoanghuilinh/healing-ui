# Trang duyệt Figma và code (F5 bước 5)

Mỗi component có một file mô tả hàng `scripts/review/<tên>.json`, dùng chung cho Figma và code:

- `component`, `figmaSet` (node set trong Figma), `rows`: mỗi hàng `id`, `label`, `note`, `variants` (giá trị trục Figma của từng instance, theo thứ tự).
- Tuỳ chọn: `hover: true` ở hàng cần ép hover, `focus: true` ép focus-visible bên code (Figma: đặt `state` trong `variants`); `hoverChild` (tên instance con đổi `state=hover` trong Figma), `hoverSelector` (phần tử ép `:hover` bên code); `questions` (câu hỏi không có ảnh); `props` ở hàng (property thường cho mọi instance của hàng, ví dụ `{"count": "99+"}`; trang code tự đọc); `effects` ở gốc (danh sách `{id, label, note}`: hiệu ứng ảnh so tự động không kiểm, như blur nền; mỗi hiệu ứng thành một mục "Hiệu ứng cần nhìn bằng mắt"; code có backdrop-blur mà thiếu `effects` thì `review:build` dừng); `swap` ở gốc (`{"prop": "icon", "key": "<component key>"}`: đổi icon mọi instance sang icon thư viện cùng tên với icon bên code; key tìm bằng `search_design_system`).

`pnpm check:rules` kiểm định dạng mọi file này (khoá lạ, thiếu id, label, trùng id, câu hỏi, effects): CI dừng nếu sai.

## Các bước (Claude làm)

1. Viết `scripts/review/<tên>.json` và trang `src/app/(site)/review/<tên>/page.tsx` dựng các hàng từ file đó (xem `review/badge`).
2. Figma: `pnpm review:figma <tên>` in đoạn mã; chạy bằng `use_figma`. Kết quả trả về id từng hàng. Set lớn hay báo hết 60 giây dù đã chạy xong: đừng chạy lại, lấy id bằng `pnpm review:figma <tên> --read`.
3. Chụp từng hàng bằng `get_screenshot` (cỡ gốc), tải về `review-out/<tên>/f/<id>.png`. Xoá khung tạm sau khi chụp: `pnpm review:figma <tên> --remove`.
4. `pnpm build`, rồi `pnpm review:shots <tên>`: ảnh code vào `review-out/<tên>/c/`.
5. `pnpm review:build <tên>`: ra `review-out/<tên>/index.html`; đăng thành artifact, gửi Linh.

`review-out/` không commit. Trang `/review/*` không nằm trong mục lục và có `noindex`.
