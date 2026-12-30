# Steps: ánh xạ Figma, shadcn và code

Đọc [Steps 16828:2473](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=16828-2473) (`layout` 6, `size` sm · md, `type` 5, `breakpoint`; set con Step 1138:1954, Step icon 1138:23, Step connector 18285:1552; tên cũ Progress steps) và Ant Steps ngày 17/12/2026. shadcn không có. Claude tự duyệt theo A13.

## Đo từ Figma

- Step icon: sm 24, md 32, tròn. incomplete nền bg-primary viền border-primary 1,5 (md 2), chấm fg-quaternary 8 (md 10); kiểu số viền border-secondary 1. complete nền bg-brand-solid, dấu tích 12 (md 16) fg-on-brand-solid. current như complete kèm quầng focus-ring, chấm trắng. error nền bg-error-solid, icon cảnh báo fg-white.
- Featured icon: 40 (md 48), icon 20 (md 24); incomplete và complete nền bg-primary viền border-primary, icon fg-quaternary hoặc fg-secondary; current utility-brand-100 và 600; error utility-red-100 và 600.
- Đường nối 2 px: fg-brand-primary khi đã qua, border-secondary khi chưa tới. icons-centered: hàng icon cao bằng icon, chữ cách 12. icons-with-text: icon trái, khe 12, chữ đệm 2 trên và 24 dưới, đường nối dọc cách icon 4.
- text-with-line: thanh trên 4 px (bg-quaternary, fg-brand-primary_alt, border-error), chữ đệm trên 12.
- align-left: icon, tiêu đề, đường nối một hàng khe 8.
- Chữ: tiêu đề Text sm (md: Text md) Semibold, mô tả Regular. text-secondary và text-tertiary; current text-brand-secondary và text-brand-tertiary; error tiêu đề text-error-primary.

## Ánh xạ

| Figma | Ant | Code | Ghi chú |
|---|---|---|---|
| Steps | `Steps` | `Steps` (ol) | |
| layout icons-centered | direction horizontal, labelPlacement vertical | `layout="horizontal"` | Dưới 768 px tự xếp dọc (breakpoint mobile). |
| layout icons-with-text | direction vertical | `layout="vertical"` | Nội dung form qua children của Step. |
| layout text-with-line | type navigation (gần) | `layout="line"` | |
| layout align-left | type inline (gần) | `layout="inline"` | |
| layout minimal-icons-connected | progressDot (gần) | `layout="minimal"` | Tiêu đề sr-only. |
| type check, number, featured-icon | progressDot, (số), icon | `indicator` dot, number, icon | |
| size | size small, default | `size` sm, md | |
| Step status | status wait, finish, process, error | `status` incomplete, complete, current, error | Tên theo Figma. |
| (trong slot) | current | `current` | Tự tính trạng thái. |

## Khác (có lý do)

- Bước hiện tại kiểu number-left: Figma để tiêu đề text-secondary; code dùng text-brand-secondary như mọi kiểu và như mô tả set (FB-71).
- minimal-icons (không nối) và dòng "Step 3 of 4" là `connected={false}` kèm `progressLabel`.
- inline từ 768 px: đường nối dài 144 như Figma khi đủ chỗ, khung hẹp thì mọi đường nối ngắn lại đều nhau, tối thiểu 16 (lưới cột `minmax(1rem, 1fr)`). minimal: đường nối cũng co được. Trước 22/12/2026 bốn bước làm trang cuộn ngang ở 768 và 1024.
- Đường nối dọc của kiểu số trong Figma là nét đứt; code dùng nét liền cho mọi kiểu (ít biến thể, dễ đọc).
- Vòng tròn quanh bước hiện tại nằm trên đường nối (`relative` ở ô tròn), không bị nửa sau của đường nối cắt ngang; Figma từng vẽ bị cắt, đã sửa ở CS-358 (30/12/2026). Đường nối chạm icon hoặc chạm nửa kia thì đầu phẳng (horizontal, minimal); đường nối đứng rời hai đầu thì đầu tròn (vertical, inline).

## Lên Stable (17/12/2026)

Claude tự duyệt theo A13. Trang so Figma và code (12 hàng, đủ 6 layout): https://claude.ai/artifact/6fhHVX4BafxkYQBMNCcGc2
- Sửa: số đo theo Figma (khoảng cách rail, đệm chữ, đường nối inline dài 144, minimal nối dài 50/52, line viền 4 px).
- Thêm prop connected (minimal không nối, kèm chữ Bước n trên N) và progressLabel.
- Cụm minimal căn giữa thật, nối hay không nối (Figma từng lệch trái trong khung 320, đã sửa ở CS-356); đường nối Figma vẽ cao hơn 1 px do vector.

## Set con trong Figma (17/12/2026)

Step 1138:1954 là `Step`; Step icon 1138:23 và Step connector 18285:1552 do `Step` và `Steps` tự vẽ theo `indicator`, `layout`, `connected`, không tách component (người dùng không ghép tay). Figma CS-143 thêm dòng `Code:` cho cả ba set.

## In ra giấy (29/12/2026, Claude tự duyệt theo A13)

- Mỗi bước là một khối, không bị chia đôi giữa hai tờ giấy. Quy tắc chung: ui-rules B27.
