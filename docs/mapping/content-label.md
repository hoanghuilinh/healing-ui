# Content label: bảng ánh xạ Figma, code

Đọc [Content label 17187:320](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=17187-320) (size sm, md × container none, card; showLeading, showSubtext, showDescription, showBadge, showTrailing, showClose). shadcn gần nhất: Item.

**Trạng thái: Stable** (Claude tự duyệt theo A13, 17/12/2026). Tách khỏi dòng List của bảng mapping: khối tĩnh, Figma ghi không tương tác, khác List item (bấm được). Figma CS-142. So ảnh Figma và code (2 size × 2 container) khớp; trang duyệt tạo sau 07:00 18/12 (hết lượt tạo artifact trong ngày).

## Đo từ Figma

- Khung ngang khe 8, căn giữa dọc. Khối chữ dọc khe 0, Fill: hàng tiêu đề (khe 4: tiêu đề Semibold text-primary, subtext Regular text-tertiary, Badge sm outline-pill gray), mô tả Regular text-tertiary.
- size sm: Text sm, Featured icon md 40, cao 40 · md: Text md, Featured icon lg 48, cao 48. Rộng 320.
- card: bg-primary, viền trong border-secondary 1, bo 12, đệm 16, rộng 360, cao 72 (sm) và 80 (md); Close button 3xs (24) cuối hàng.
- trailing mặc định .Switch base sm.

## Ánh xạ

| Figma | Code | Ghi chú |
|---|---|---|
| Content label | `ContentLabel` | div, không vai trò |
| `size` sm · md | `size` | chữ sm, md; leading do người dùng chọn cỡ |
| `container` none · card | `container` | |
| showLeading, leading | `leading` | Featured icon gray soft |
| title | `title` | cắt một dòng |
| showSubtext, subtext | `subtext` | |
| showBadge, Badge | `badge` | |
| showDescription, description | `description` | |
| showTrailing, trailing | `trailing` | Switch cần aria-label trùng title |
| showClose, Close | `onRemove`, `removeLabel` | chỉ card; tên mặc định "Remove " + title |

## In ra giấy (29/12/2026, Claude tự duyệt theo A13)

- Là một khối, không bị chia đôi giữa hai tờ giấy (`print:break-inside-avoid`). Quy tắc chung: ui-rules B27.
