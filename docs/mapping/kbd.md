# Kbd: bảng ánh xạ (A11 bước 1 đến 3)

Đọc [Kbd 16465:4201](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=16465-4201) ngày 14/12/2026. Thuộc tính Figma: `size` sm · md, chữ phím.

**Trạng thái: Stable (16/12/2026, Linh duyệt trang so Figma và code https://claude.ai/artifact/EZTXdvHT7hv6SybXPUuejk); code từ 14/12/2026, `registry/healing/ui/kbd.tsx`, trang `/docs/components/kbd`.** Linh duyệt trang so sánh 10 mục ngày 14/12/2026 (https://claude.ai/artifact/1sFg5QfHgShUMnUR3n5zgi), thêm một yêu cầu: tự hiện ⌘ trên Mac, Ctrl trên Windows.

## Quyết định đã duyệt

| # | Mục | Quyết định |
|---|---|---|
| 1 | Thành phần | `Kbd` (thẻ kbd) và `KbdGroup` (kbd bọc nhiều Kbd), cách spacing-xs 4 px. |
| 2 | Size | `size` sm (mặc định) · md: cao control-height-4xs · 3xs (20 · 24), tối thiểu vuông, padding spacing-xs · spacing-sm cộng 1 px viền mỗi bên (Figma strokesIncludedInLayout, sửa 30/12/2026), Text xs · sm Medium. Chuỗi như ⌘K viết liền, `mod` ghi "⌘K" hoặc "Ctrl K"; khe 2 px chỉ giữa icon của người dùng và chữ. |
| 3 | Màu, viền | Không nền, viền 1 px `border-secondary` (inset-ring), chữ `text-quaternary`. |
| 4 | Bo góc | `radius-xs` cả hai size. |
| 5 | Chữ | font chữ thường (sans), Medium. |
| 6 | Tên đọc | Ký hiệu ⌘ ⌥ ⇧ ⌃ ↵ ⌫ và mũi tên có tên đọc ẩn, ký hiệu hiện ra aria-hidden. Không aria-label trên kbd. Thêm ⏎ ⌦ ⇥ ⎋. |
| 7 | Trong Tooltip | Làm cùng Tooltip (P1): kiểu trên nền tối, đề xuất biến thể Figma. **Đã làm 16/12/2026**: chip của `TooltipContent shortcut` dựng từ Kbd bằng className (viền cùng màu chữ, cao 18); chưa cần biến thể Figma. |
| 8 | Icon | Cho phép icon @healing-icons/react 12 px (sm) · 14 px (md). Ký tự ↑ ↓ ← → tự hiện bằng `ArrowUpIcon`, `ArrowDownIcon`, `ArrowLeftIcon`, `ArrowRightIcon` (Linh duyệt 14/12/2026: font khác nhau vẽ mũi tên khác nhau; bộ HL đã có sẵn, không cần thêm icon). |
| 9 | Không bấm, không chọn | `pointer-events-none select-none`. |
| 10 | Dùng ngay | Ví dụ tìm kiếm của Input group và nút Search của docs site dùng Kbd; ảnh so lấy lại từ CI. |
| 11 | ⌘ hoặc Ctrl (Linh thêm) | Prop `mod`: ⌘ trên máy Apple (macOS, iOS, iPadOS), Ctrl ở máy khác; trước khi trang tải xong hiện ⌘ (như shadcn). Hook `useIsApple` xuất kèm. |

## Bảng prop

| Figma | Code |
|---|---|
| size sm · md | `size` sm · md (Kbd hoặc KbdGroup) |
| chữ phím | `children` |
| nhiều Kbd cạnh nhau | `KbdGroup` |
| (không có) | `mod` |

## Trang viết từ phải sang trái (27/12/2026, Claude tự duyệt theo A13)

- Tổ hợp phím đọc từ trái sang phải ở mọi ngôn ngữ (⌘K, Ctrl+K), như khi đứng trong câu chữ thường. Bản shadcn đảo thứ tự phím theo trang. Chưa thấy hướng dẫn nào của Apple hay Material nói riêng về phím tắt.
- `dir="ltr"` nằm ở lớp trong của `Kbd` và `KbdGroup`, để `ms-auto`, `ps-*` của nơi dùng vẫn theo trang.

## Màu icon (30/12/2026, Claude tự duyệt theo A13)

- Figma (`.Command shortcut` dual) đặt mũi tên 16 px, fg-quaternary giữa hai phím bấm lần lượt, cách 4. `KbdGroup` tự đặt cỡ, màu đó cho icon là con trực tiếp, ở cả hai size (Figma chỉ vẽ cỡ md). Trước đó trong Command menu là 20 px, đứng riêng là 24.
- Mũi tên không lật ở trang viết từ phải sang trái: tổ hợp phím luôn đọc từ trái sang phải.
