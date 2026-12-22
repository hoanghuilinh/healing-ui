# File type icon: bảng ánh xạ

Claude tự duyệt theo A13 (22/12/2026; Linh giao Claude cân nhắc và chọn). Nguồn: Figma File type icon 4916:411695. shadcn không có.

| Figma | Code | Ghi chú |
|---|---|---|
| fileType document-*, image-*, media-*, development-*, design-*, archive-* | `format` | Đuôi hoặc tên tệp; nhãn viết hoa, tối đa 4 chữ |
| fileType simple-*, default-* | `glyph` | 9 hình; nét lấy từ Figma |
| fileType simple-empty | không truyền gì | Trang trống |
| fileType custom + format + color | `format` + `color` | Đuôi lạ tự màu xám |
| type default, gray, solid | `variant` | gray: bỏ dải mờ của mặt nạ |
| size sm 32, md 40 | `size` | Mặc định md (mô tả Figma ghi md mặc định cho danh sách thường) |
| color auto | màu theo đuôi | solid: xanh lá, cam dùng bậc 700 (Figma 600) để chữ trắng đủ 4,5:1 |

Quyết định: vẽ bằng một component thay cho xuất 60 SVG: nhẹ hơn, nhận đuôi bất kỳ, đổi màu theo token.

## Lên Stable (22/12/2026)

So ảnh 3 kiểu, 2 cỡ: khớp.
