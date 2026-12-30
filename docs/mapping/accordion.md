# Accordion: ánh xạ Figma, shadcn và code

Đọc [Accordion 18842:532](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=18842-532) (9 biến thể: `type` divider · card · filled, `size` sm · md · lg; slot items), [Accordion item 15669:185](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=15669-185) (72: `type`, `size`, `open`, `state` default · hover · focused · disabled; `title`, `showIconLeading`, `iconLeading`, slot content) và shadcn Accordion bản Base UI ngày 16/12/2026. Claude tự duyệt theo A13.

## Đo từ Figma

- Mục: padding dọc 8, 12, 16 (sm, md, lg); ngang 0 (divider), 16, 16, 20 (card, filled). Bo 12, 12, 16 (card, filled). Khoảng cách icon, tiêu đề, chevron 8, 8, 12; tiêu đề tới nội dung 8, 8, 12.
- divider: viền dưới border-secondary. card: nền bg-primary, viền border-secondary. filled: nền bg-secondary. Nhóm card, filled cách nhau 8.
- Tiêu đề Text sm, md, lg Semibold text-primary; icon 16, 20, 24 fg-quaternary căn giữa dòng đầu. Nội dung Text sm, md, lg Regular text-tertiary, lùi theo icon đầu và chevron.
- hover: chevron fg-quaternary_hover, card, filled đổi nền _hover. focused: divider vòng quanh hàng tiêu đề, card, filled quanh cả thẻ.

## Ánh xạ

| Figma | shadcn | Code | Ghi chú |
|---|---|---|---|
| Accordion (type, size, items) | `Accordion` | `Accordion` `type`, `size` | Mục lấy type, size từ nhóm (Figma: phải trùng). |
| Accordion item | `AccordionItem` | `AccordionItem` | `disabled`. |
| title, iconLeading | `AccordionTrigger` | `AccordionTrigger` `icon`, `headingLevel` | |
| content (slot) | `AccordionContent` | `AccordionContent` | |
| open, state | (trạng thái) | (trạng thái) | Không thành prop. |

## Khác (có lý do)

- Chevron dùng ChevronDownIcon xoay 180 độ khi mở; Figma dùng chevron-down-small và chevron-up-small (bộ icon chưa có small, FB-62).
- Khoảng cách tiêu đề tới nội dung nằm trong panel để khi đóng không còn khoảng trống lúc trượt.

## Lên Stable (17/12/2026)

Trang so Figma và code (3 type × 3 size): https://claude.ai/artifact/TNT5GfbJiWcDZvPbWiGRgX. Khớp, không đổi code. Lệch còn lại: chevron Figma là chevron-up-small, gói icon chưa có bản small (FB-62). Claude tự duyệt theo A13.

## Viền focus (23/12/2026)

Panel chỉ cắt nội dung trong lúc trượt, bằng `clip-path: inset(-4px)` thay cho `overflow-hidden`: vòng focus của link, nút sát mép panel không mất cạnh. Đứng yên thì `clip-path: none`, vì khung có `clip-path` làm trình duyệt vẽ chữ bên trong bằng nét xám, khác chữ quanh nó trên màn hình thường (thấy ở ảnh CI). Việc bật tắt này nhờ `transition-behavior: allow-discrete`, chỉ đặt cho `clip-path`: đặt cho cả `height` thì lúc đóng khung nhảy thẳng từ `auto` về 0. Test: `tests/accordion.spec.ts` (Accordion, Collapsible, bốn block faq). Safari chưa hỗ trợ `overflow-clip-margin` nên không dùng cách đó.

## Khi bị khoá (26/12/2026, Claude tự duyệt theo A13)

- `AccordionItem disabled` mờ cả mục 50% một lần như Figma; `AccordionTrigger disabled` chỉ mờ tiêu đề, nội dung đang mở vẫn đọc được. Trỏ vào không đổi màu.

## Đoạn văn, liên kết trong ô chữ (29/12/2026, Claude tự duyệt theo A13)

- `AccordionContent` nhận vài đoạn văn, danh sách: cách nhau một cỡ chữ (sm 14, md 16, lg 18 px). shadcn đặt 16 px cho thẻ `p`; ở đây theo cỡ chữ, cùng quy tắc với bài viết của Figma. Liên kết viết bằng thẻ `a` trần có gạch chân, như shadcn. Quy tắc chung: ui-rules B29.

## Màu icon (30/12/2026, Claude tự duyệt theo A13)

- Rê vào thì chỉ mũi tên đậm lên `fg-quaternary_hover`, icon đầu giữ nguyên, đúng cả 72 biến thể của Figma. Trước đó mũi tên không đổi màu.
- Icon của component khác đặt bên trong (Badge, Kbd, Checkbox, nút) giữ cỡ, màu của nó; icon có class màu riêng thì giữ màu đó (ui-rules B31).
