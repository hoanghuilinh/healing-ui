# Close button: bảng ánh xạ (A11 bước 1 đến 3)

Đọc [Close button 2763:420129](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=2763-420129) (144 biến thể: `size` 5xs đến xl, `style` base · dark-background · overlay · overlay-light, `state` default · hover · focused · disabled; `accessibleLabel`) ngày 16/12/2026.

**Trạng thái: Stable (16/12/2026, Claude tự duyệt theo A13 trang so Figma và code 4 hàng https://claude.ai/artifact/FyuJUPoVy9iNCGWUpprNbu: khớp cỡ, padding, icon, màu mọi style và state); code `registry/healing/ui/close-button.tsx`, trang `/docs/components/close-button`. PopoverClose dùng CloseButton 3xs.**

Nguồn: shadcn bản Base UI không có component riêng (Dialog, Sheet đặt `Button variant="ghost" size="icon-sm"` có `XIcon` và chữ ẩn "Close"); Atlassian có CloseButton. Hành vi: Base UI Button.

## Số đo Figma

| size | cạnh | padding | bo | icon |
|---|---|---|---|---|
| 5xs | 16 | spacing-xxs 2 | radius-xs 4 | 12 |
| 4xs | 20 | spacing-xs 4 | radius-xs 4 | 12 |
| 3xs | 24 | spacing-xs 4 | radius-sm 6 | 16 |
| 2xs | 28 | spacing-sm 6 | radius-sm 6 | 16 |
| xs | 32 | spacing-md 8 | radius-md 8 | 16 |
| sm | 36 | spacing-md 8 | radius-md 8 | 20 |
| md | 40 | spacing-lg 10 | radius-lg 10 | 20 |
| lg | 44 | spacing-xl 12 | radius-xl 12 | 20 |
| xl | 48 | spacing-xl 12 | radius-xl 12 | 24 |

- base: trong suốt, icon fg-quaternary; hover nền bg-primary_hover, icon fg-quaternary_hover; focused nền bg-primary, focus-ring.
- dark-background: trong suốt, icon fg-white mờ 70%; hover nền bg-overlay-ghost_hover (trắng 20% ở cả hai giao diện; trước 23/12/2026 là alpha-white-20), viền gradient border-overlay, icon rõ; focused focus-ring-inverse.
- overlay: nền bg-overlay-control (hover _hover), viền gradient, blur; icon fg-white. overlay-light: nền bg-overlay-control-light, icon fg-black.
- disabled: mờ 50%.

## Ánh xạ

| # | Mục | shadcn | Figma | Code (Claude tự duyệt theo A13) |
|---|---|---|---|---|
| 1 | Tên | (không có) | Close button | `CloseButton`. Bảng mapping đề xuất là Icon button đặt sẵn icon; không gộp vì thang size 5xs đến xl và icon xl 24 khác Icon button (2xs đến xl, icon xl 20). Bảng mapping đổi trạng thái thành khớp. |
| 2 | Size | icon-sm | 9 cỡ | `size` 9 cỡ, mặc định md (Figma: "thường dùng md"). |
| 3 | Style | ghost | style 4 | `variant` (style trùng prop style của React): base dùng buttonVariants tertiary, overlay và overlay-light như Button, dark-background là overlay-ghost với nền hover bg-overlay-ghost-hover. |
| 4 | Tên đọc | chữ ẩn "Close" | accessibleLabel | `accessibleLabel` mặc định "Close" thành aria-label như Icon button. |
| 5 | Tooltip | không có | không có | Không có (khác Icon button): icon X ai cũng hiểu. |
| 6 | Dùng trong lớp nổi | DialogClose render | | `<DialogClose render={<CloseButton />} />`; PopoverClose tự dùng CloseButton 3xs. |

Bo góc (23/12/2026): token của nút (`--button-radius-*`, Figma `Button/radius-*`), nên mode ultra-rounded đổi được như Button.

## Màu icon (30/12/2026, Claude tự duyệt theo A13)

- Dấu X lấy cỡ từ Close button, không mang class cỡ của Button (`buttonVariants` gọi với `size: null`).
