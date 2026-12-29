# Slider field: bảng ánh xạ Figma, code

Đọc [Slider field 18752:600](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=18752-600) (size 4, tone 2, state 5; 40 biến thể). shadcn không có. Code dựng trên Base UI Slider.

**Trạng thái: Aligned** (Claude tự duyệt theo A13, 17/12/2026). Bảng mapping cũ ghi "Slider field là Field + Slider (gộp)"; đọc kỹ thì đây là một ô vừa kéo (role slider) vừa gõ số (textbox), API khác Slider nên tách thành `SliderField` (A1b). Figma CS-122.

## Đo từ Figma

- Khung: bo 8, nền bg-primary, đổ bóng xs, viền 1 px border-control vẽ ở lớp Border nằm trên đoạn tô.
- Cao 32, 36, 40, 44 (xs, sm, md, lg); đệm ngang 8 (xs), 12; chữ Text sm (xs, sm), Text md (md, lg). Nhãn text-secondary co giãn, số Medium text-primary.
- Đoạn tô: neutral bg-tertiary (hover bg-tertiary_hover, kéo bg-tertiary_pressed); brand bg-brand-primary (hover bg-brand-secondary, kéo bg-brand-primary_pressed). Hover và kéo: viền border-control_hover.
- typing: đoạn tô ẩn, viền 2 px border-brand, vòng focus ring. disabled: mờ 50%.

## Ánh xạ

| Figma | Code | Ghi chú |
|---|---|---|
| Slider field | `SliderField` | |
| `size` xs · sm · md · lg | `size?:` như Figma, mặc định xs | |
| `tone` neutral · brand | `tone?:` như Figma | |
| `state` hover · dragging | (trạng thái thật) | `:hover`, `data-dragging` của Base UI |
| `state` typing | (trạng thái thật) | Bấm vào số hoặc Enter mở ô gõ; Enter, rời ô lưu; Esc huỷ |
| `state` disabled | `disabled` | |
| `label` (text) | `label` | Cũng là tên của núm (aria-labelledby) |
| `value` (text) | `value`, `defaultValue`, `format`, `locale` | Số định dạng bằng Intl.NumberFormat (ví dụ phần trăm) |
| (không có) | `min`, `max`, `step`, `onValueChange` | Số gõ vào làm tròn theo bước, giới hạn trong thang |

## a11y

- Núm ẩn (input range của Base UI) là role slider: tên từ nhãn, aria-valuenow, min, max; ← → ↑ ↓ một bước, Shift hoặc Page Up, Page Down 10 bước, Home, End.
- Ô gõ là textbox cùng tên nhãn, inputMode decimal.

## Lên Stable (17/12/2026)

Slider field Stable, Claude tự duyệt theo A13. Trang so 10 hàng (4 size × 2 tone, default và disabled; hover hai tone): https://claude.ai/artifact/GggVKt2MM8VfL53M7o6nSV
- Sửa khi so: Base UI gắn style lên Track (position:relative) và Indicator (height:inherit) nên thanh tô không hiện, nhãn lệch 9 px; code đè bằng absolute!, h-full!, test giữ.
- dragging, typing: trạng thái thật, kiểm bằng test hành vi.

## Trong form (25/12/2026, Claude tự duyệt theo A13)

- Trong Field: nhóm mang nhãn, ô số và thanh trượt giữ tên riêng, form nhận số. Field khoá thì bấm vào số không mở ô gõ.
- Ô số đọc được chữ số, dấu thập phân ٫ và dấu trừ − của bàn phím tiếng Ả Rập, Ba Tư (27/12/2026).

## Kéo trên Firefox, Safari (27/12/2026, Claude tự duyệt theo A13)

- Thanh trong ô tự giữ con trỏ lúc kéo như Slider (`holdPointer` của `lib/hold-pointer`, lý do ở `docs/ui-rules.md` mục B23).

## Trong form (29/12/2026, Claude tự duyệt theo A13)

- Nhấn vào con số để gõ không còn làm rơi con trỏ một nhịp (thư viện form tưởng là đã rời ô).
- Đang gõ dở con số mà form nhập lại thì ô gõ hiện lại giá trị đầu.
- Quy tắc chung cho mọi ô nhập: `docs/ui-rules.md` mục B30.
