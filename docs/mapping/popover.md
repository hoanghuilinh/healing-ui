# Popover: bảng ánh xạ (A11 bước 1 đến 3)

Đọc [Popover 15676:183](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=15676-183) ngày 16/12/2026. Thuộc tính Figma: `arrow` none · top · bottom · left · right; `title`, `description`, `showHeader`, `showClose`, `showContent` + slot `content`, `showFooter` + slot `actions`.

**Trạng thái: Stable (16/12/2026, Claude tự duyệt theo A13 trang so Figma và code 3 hàng https://claude.ai/artifact/FJQTFdDmyJDbq78GhZgRBD: khớp kích thước 344 × 190, 344 × 144); code từ 16/12/2026, `registry/healing/ui/popover.tsx`, trang `/docs/components/popover`.** Trang so sánh 8 mục: https://claude.ai/artifact/2vd3MgAAnZ75t1uTSAKP7j.

Nguồn: shadcn bản Base UI (`popover.mdx`, `popover.tsx`: Popover, PopoverTrigger, PopoverContent, PopoverHeader, PopoverTitle, PopoverDescription), docs Base UI Popover (Root, Trigger, Portal, Positioner, Popup, Arrow, Title, Description, Close).

## Số đo Figma

Rộng 320, padding spacing-xl 12, các phần cách spacing-lg 10, bo radius-xl, nền bg-primary, viền border-secondary 1 px, shadow-lg. Header: tiêu đề Text sm Semibold text-primary + Close button 3xs (24 px, padding 4, icon xmark 16, fg-quaternary, hover bg-primary_hover, focus focus-ring), cách 8. Mô tả Text sm Regular text-tertiary. Chân: slot actions canh phải, nút sm cách 8 (Secondary Cancel, Primary Share). Mũi tên: vuông 12 xoay 45°, nền bg-primary, viền border-secondary, lớp Arrow cover che viền thân.

## Quyết định (Claude tự duyệt theo A13)

| # | Mục | shadcn | Figma | Đề xuất |
|---|---|---|---|---|
| 1 | Tên, phần con | Popover, Trigger, Content, Header, Title, Description | Popover một set | Giữ tên shadcn; thêm `PopoverClose`, `PopoverFooter` theo Figma. |
| 2 | Header | Header bọc tiêu đề và mô tả | header là hàng tiêu đề + nút X; mô tả nằm dưới | `PopoverHeader` là hàng tiêu đề và nút X; `PopoverDescription` đặt sau. Khác shadcn vì nút X cùng hàng tiêu đề. |
| 3 | Nút đóng | không có | Close button 3xs (showClose) | `PopoverClose` không children là nút X 24 px tên "Close"; có `render` thì đóng bằng nút đó (Huỷ ở chân). |
| 4 | Chân | không có | footer, slot actions canh phải | `PopoverFooter`: flex canh phải, cách 8; nút chính đặt cuối. |
| 5 | Nội dung | children tự do | slot content (showContent) | children tự do giữa mô tả và chân. |
| 6 | Mũi tên | không có | arrow none · top · bottom · left · right | `arrow` boolean; cạnh theo `side` (Base UI Arrow). Figma arrow=top tương ứng side bottom. |
| 7 | Kích thước, style | w-72, style của shadcn | 320, p 12, gap 10, radius-xl, shadow-lg | Theo Figma; `max-w` vừa màn nhỏ. |
| 8 | Vị trí, hành vi | side bottom, offset 4 | | side bottom, align center, cách 8 (có arrow 12); tự lật; Esc, bấm ngoài đóng; focus vào khung khi mở, trả về nút khi đóng (Base UI). Hiệu ứng mờ, thu 95% 150 ms; tắt khi giảm chuyển động. `positionMethod="fixed"` của Base UI: cho nút mở đứng yên theo màn hình (nút nổi). `sticky` của Base UI (25/12/2026): trên dưới nút đều thiếu chỗ thì khung đè lên nút để hiện trọn; mặc định tắt như shadcn vì khung bật `sticky` không trôi theo nút khi cuộn trang. Date picker và các bảng màu bật sẵn. `PopoverTrigger openOnHover`, `delay` của Base UI (26/12/2026): rê chuột cũng mở, bấm, Enter, chạm vẫn mở. Dùng cho icon trợ giúp, vì Tooltip không mở được bằng chạm. |

## Prop

| Figma | Code |
|---|---|
| `arrow` | `PopoverContent arrow` + `side` |
| `title` | `PopoverTitle` |
| `description` | `PopoverDescription` |
| `showHeader`, `showClose` | có hay không `PopoverHeader`, `PopoverClose` |
| `showContent`, slot `content` | children |
| `showFooter`, slot `actions` | `PopoverFooter` |

## In ra giấy (29/12/2026, Claude tự duyệt theo A13)

Khung nổi đang mở thì không in: class `print:hidden` đặt ở phần định vị (Positioner), nên class của nơi dùng trên khung không bật lại được. Trước đó khung đứng sai chỗ, che mất chữ của trang (bản in dàn trang lại, khung giữ toạ độ của màn hình). shadcn không có quy tắc nào cho bản in.
