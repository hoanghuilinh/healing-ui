# Tooltip: bảng ánh xạ (A11 bước 1 đến 3)

Đọc [Tooltip 1052:489](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1052-489) ngày 16/12/2026 (54 biến thể). Thuộc tính Figma: `style` neutral · stroke · overlay; `arrow` none · top-left · top-center · top-right · bottom-left · bottom-center · bottom-right · left · right; `supportingText` false · true; `showShortcut`; văn bản `label`, `description`, `shortcut`.

**Trạng thái: Stable (16/12/2026, Claude tự duyệt theo A13 trang so Figma và code 8 hàng https://claude.ai/artifact/XBWqZBsDcRhnVSwAhVgoVw: 7 hàng khớp kích thước; hàng phím tắt rộng hơn 2 px do glyph ⌘ của font web); code từ 16/12/2026, `registry/healing/ui/tooltip.tsx`, trang `/docs/components/tooltip`.** Trang so sánh 9 mục: https://claude.ai/artifact/7cHrUgeKNmKuSUFxRjmFio.

Nguồn: shadcn bản Base UI (`tooltip.tsx`: TooltipProvider delay 0, Tooltip, TooltipTrigger, TooltipContent side top, offset 4, luôn có mũi tên), docs Base UI Tooltip (Provider, Root, Trigger delay 600, Portal, Positioner, Popup, Arrow). Base UI không đặt role="tooltip" và không nối aria-describedby.

## Số đo Figma

Một dòng: padding spacing-xl 12 / spacing-md 8, cao 32, rộng theo chữ, chữ dài xuống dòng ở 296 (rộng tối đa 320); radius-md. Nhãn Text xs Semibold. Có mô tả: rộng 320, padding 12, nhãn và mô tả (Text xs Medium) cách spacing-xxs 2. Chip phím tắt: cao 18, padding spacing-xs 4, viền border-width-sm cùng màu chữ, radius-xs, chữ Text xs Medium, cách nhãn spacing-md 8. Mũi tên: tam giác 12 × 6 (vuông 12 xoay 45° trong khung 16 × 6); mũi tên góc có đỉnh cách mép 20.
- neutral: bg-inverse-solid, chữ text-primary_on-inverse, shadow-lg.
- stroke: bg-primary, viền trong border-secondary, shadow-lg; chữ text-primary, mô tả text-tertiary; mũi tên có viền, đè lên viền khung 1 px.
- overlay: bg-overlay-control (đen 60%) + Overlay/backdrop-blur 24, chữ text-white, không bóng.

## Quyết định (Claude tự duyệt theo A13)

| # | Mục | shadcn | Figma | Đề xuất |
|---|---|---|---|---|
| 1 | Tên, phần con | TooltipProvider, Tooltip, TooltipTrigger, TooltipContent | Tooltip một set | Giữ tên shadcn. Mô tả, phím tắt là prop của TooltipContent (chỉ là chữ, không cần phần con riêng). |
| 2 | Thời gian chờ | Provider delay 0 | hiện sau khoảng 500 ms khi rê chuột, ngay khi focus | `delay` 500 ở TooltipProvider và TooltipTrigger; focus bằng bàn phím hiện ngay (Base UI). Khác shadcn theo Figma. |
| 3 | Kiểu | một kiểu bg-foreground | style neutral · stroke · overlay | Prop `variant` (tên `style` trùng thuộc tính style của React). |
| 4 | Mũi tên | luôn có | arrow 9 giá trị, mặc định none | `arrow` boolean, cạnh theo `side`, góc theo `align` start · end. Figma bottom-center là side top; bottom-left là side top align start. Mũi tên góc chỉ vào giữa trigger (Base UI tự tính), không cố định 20 px. |
| 5 | Mô tả | không có | supportingText, description | Prop `description`: khung rộng 320, padding 12. |
| 6 | Phím tắt | không có | showShortcut, shortcut | Prop `shortcut`: chip dựng từ Kbd (có tên đọc cho ⌘), viền cùng màu chữ, cao 18. Đây là "Kbd trong Tooltip" ghi ở docs/mapping/kbd.md mục 7: làm bằng className, chưa cần biến thể Figma riêng. |
| 7 | Kích thước | w-fit max-w-xs, style shadcn | padding 12 / 8, cao 32, tối đa 320, radius-md | Theo Figma. |
| 8 | A11y | không role, không describedby | role=tooltip, aria-describedby, Esc ẩn, 1.4.13 | Thêm role="tooltip". Không nối aria-describedby (khung chỉ có trong DOM khi hiện): tooltip là phần nhắc cho người nhìn; thông tin trình đọc cũng cần thì đặt ở aria-label hoặc aria-description của trigger. Esc ẩn, rê lên tooltip không mất (Base UI). |
| 9 | Icon button | (tự bọc) | Icon button có accessibleLabel | IconButton có prop `tooltip` (mặc định true, hiện accessibleLabel; chuỗi thì hiện chuỗi; false tắt), theo quyết định 12/12/2026 ở docs/mapping/icon-button.md. |

## Prop

| Figma | Code |
|---|---|
| `style` | `TooltipContent variant` |
| `arrow` | `TooltipContent arrow` + `side` + `align` |
| `label` | children của `TooltipContent` |
| `supportingText`, `description` | `TooltipContent description` |
| `showShortcut`, `shortcut` | `TooltipContent shortcut` |
| (không có) | `TooltipContent container` (25/12/2026): nơi gắn khung, mặc định body. Video player dùng để tooltip hiện được khi đang toàn màn hình |

## Help icon (Figma 1054:13)

Claude tự duyệt theo A13 (17/12/2026; đổi từ Tooltip sang Popover ngày 26/12/2026). Help icon không thành component riêng (bảng mapping ghi "gộp"): ghép từ component có sẵn. Figma vẽ Tooltip; code dùng Popover có `openOnHover`, vì Tooltip của Base UI không mở bằng chạm nên người dùng điện thoại không đọc được lời giải thích ([docs Base UI](https://base-ui.com/react/components/tooltip) cũng khuyên vậy). Mô tả của set Help icon trong Figma đã ghi theo (CS-347).

| Figma Help icon | Code |
|---|---|
| icon circle-question 16 | `ButtonUtility size="4xs" hierarchy="tertiary" icon={<CircleQuestionIcon />}` |
| `open` | `PopoverTrigger openOnHover`: rê chuột, bấm, chạm, Enter đều mở |
| `description` | `PopoverDescription` (nhãn là `PopoverTitle`) |
| `tooltip` (top-no-arrow, top-arrow, top-right, top-left, bottom, right, left) | `PopoverContent side` + `align`; Popover không có mũi tên |
| `state` focused | focus-visible của nút |
| Nội dung dài, có link | Bỏ `openOnHover` (Toggletip): khung chỉ mở khi bấm, không tự đóng lúc đang đọc. Mục Toggletip trang Tooltip |

A11y: `accessibleLabel` = "Trợ giúp: " + nhãn; khung có tiêu đề và mô tả nên trình đọc đọc được khi mở. Vùng bấm 20 mở rộng bằng lớp `after`: 24 với chuột (WCAG 2.5.8), 40 trên màn cảm ứng.

## Màn hẹp (25/12/2026, Claude tự duyệt theo A13)

- Bề rộng tối đa 320 của Figma, và không quá màn hình trừ 32 px (WCAG 1.4.10 ở 320 px).

## In ra giấy (29/12/2026, Claude tự duyệt theo A13)

Khung nổi đang mở thì không in: class `print:hidden` đặt ở phần định vị (Positioner), nên class của nơi dùng trên khung không bật lại được. Trước đó khung đứng sai chỗ, che mất chữ của trang (bản in dàn trang lại, khung giữ toạ độ của màn hình). shadcn không có quy tắc nào cho bản in.
