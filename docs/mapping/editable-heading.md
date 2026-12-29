# Editable heading: bảng ánh xạ Figma, code

Đọc [Editable heading 18559:306234](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=18559-306234) (size 3 × state 4, text title, placeholder). shadcn không có.

**Trạng thái: Stable** (Claude tự duyệt theo A13, 17/12/2026). Bảng mapping lúc kiểm kê gộp vào Blocks Inline edit cùng Inline field, Property field; Editable heading có API riêng (lưu, huỷ, level) nên thành component (A1b). Figma CS-137. So ảnh Figma và code (4 state × 3 size) khớp; ảnh Figma thiếu vòng focus ngoài vì get_screenshot không vẽ bóng spread. Trang duyệt tạo sau 07:00 18/12 (hết lượt tạo artifact trong ngày).

## Đo từ Figma

- Rộng mặc định 400, đặt Fill; đệm spacing-xs dọc (4), spacing-md ngang (8); bo radius-md (8); chữ xuống dòng, không cắt.
- h1 Display sm/Semibold (30/38, cao 46) · h2 Display xs/Semibold (24/32, cao 40) · h3 Text xl/Semibold (20/30, cao 38).
- placeholder: chữ "Untitled" text-placeholder. filled: text-primary, không nền. hover: nền bg-primary_hover. focused: nền bg-primary, viền border-brand 2 phía trong, focus-ring-shadow-xs.

## Ánh xạ

| Figma | Code | Ghi chú |
|---|---|---|
| Editable heading | `EditableHeading` | textarea tự giãn (field-sizing: content; trình duyệt cũ, và chữ gợi ý hai dòng trên Safari, thì `lib/field-sizing` đo), rows 1 |
| `size` h1 · h2 · h3 | `size` | |
| `state` placeholder · filled | theo giá trị | |
| `state` hover · focused | trạng thái trình duyệt | focused dùng :focus (không chỉ focus-visible): ô không viền lúc thường nên vòng focus luôn hiện |
| text title | `value`, `defaultValue` | |
| text placeholder | `placeholder` | mặc định "Untitled" |
| (không có) | `onValueChange`, `onCancel` | Enter hoặc rời ô lưu; Esc huỷ; trống thì giữ giá trị cũ |
| (không có) | `level` | bọc h1 đến h6 để giữ cấu trúc tiêu đề trang |

## Trong form (29/12/2026, Claude tự duyệt theo A13)

- Form nhập lại thì tiêu đề về chữ ban đầu, bỏ phần đang sửa dở. Quy tắc chung cho mọi ô nhập: `docs/ui-rules.md` mục B30.
