# Image upload: bảng ánh xạ Figma, code

Đọc [Image upload 13781:94629](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=13781-94629) (alignment vertical, horizontal × status empty, uploading, uploaded, error; showTitle, showDescription). shadcn không có.

**Trạng thái: Stable** (Claude tự duyệt theo A13, 17/12/2026). Tách khỏi dòng File upload của bảng mapping: một ảnh có xem trước, nút Upload, Remove, không dropzone (khác API, A1b). Figma CS-144 (dòng Code, Từ khoá). So ảnh Figma và code khớp; trang duyệt tạo sau 07:00 18/12.

## Đo từ Figma

- Hàng ngang khe 20: Avatar 3xl (64) gray, khối chữ dọc khe 8, Fill. Rộng mặc định 584.
- vertical: ảnh căn đầu khối chữ; horizontal: căn giữa dọc.
- title Text md Semibold text-primary; description Text sm Regular text-tertiary.
- Nút: Button sm secondary có icon upload-4 (fill) "Upload"; uploaded thêm Button sm tertiary danger "Remove", khe 8; uploading nút Upload state loading "Uploading...".
- error: .Hint text md invalid (icon cảnh báo, text-error-primary) trên hàng nút.

## Ánh xạ

| Figma | Code | Ghi chú |
|---|---|---|
| Image upload | `ImageUpload` | |
| `alignment` | `alignment` | |
| `status` empty · uploaded | có hay không có `src` | Remove hiện khi có `src` và `onRemove` |
| `status` uploading | `uploading` | aria-busy, aria-live |
| `status` error, Hint text | `error` | role alert, aria-describedby với nút Upload |
| title, showTitle | `title` | |
| description, showDescription | `description` | |
| Avatar shape | `shape` | rounded cho logo |
| Upload button, Remove button | `uploadLabel`, `removeLabel`, `uploadingLabel` | lỗi mạng: uploadLabel "Try again" |
| (không có) | `onFileSelect`, `accept` | input file ẩn |

## Trong Field (25/12/2026, Claude tự duyệt theo A13)

- Nút Upload nhận nhãn, gợi ý, câu lỗi của Field. Đứng riêng thì `title` (hoặc `aria-label`) là tên của nhóm.
