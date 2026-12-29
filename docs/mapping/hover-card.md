# Hover card: bảng ánh xạ

Claude tự duyệt theo A13 (17/12/2026). Nguồn: shadcn Hover Card (bản Base UI), Base UI Preview Card. Figma không có set.

| shadcn | Code | Ghi chú |
|---|---|---|
| `HoverCard` | `HoverCard` | Giống |
| `HoverCardTrigger` | `HoverCardTrigger` | Giống (thẻ a, delay 600, closeDelay 300) |
| `HoverCardContent` (sideOffset 4, style theo theme) | `HoverCardContent` (sideOffset 8) | Khung như PopoverContent: rộng 320, bo radius-xl, viền border-secondary, bg-primary, shadow-lg, đệm 16, khe 10 |

Đề xuất Figma: thêm set Hover card (thẻ hồ sơ: avatar, tên, mô tả) khi có thiết kế; hiện dùng hình Popover.

## Lên Stable (22/12/2026)

Figma không có hình; khung theo Popover, kiểm bằng test hành vi.

## In ra giấy (29/12/2026, Claude tự duyệt theo A13)

Khung nổi đang mở thì không in: class `print:hidden` đặt ở phần định vị (Positioner), nên class của nơi dùng trên khung không bật lại được. Trước đó khung đứng sai chỗ, che mất chữ của trang (bản in dàn trang lại, khung giữ toạ độ của màn hình). shadcn không có quy tắc nào cho bản in.
