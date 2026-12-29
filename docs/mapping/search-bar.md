# Search bar: bảng ánh xạ Figma, code

Đọc [Search bar 16521:36047](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=16521-36047) (platform ios, android × state placeholder, filled, focused; text placeholder, cancelLabel, value). shadcn không có; tham khảo HIG Search field, M3 Search bar.

**Trạng thái: Stable** (Claude tự duyệt theo A13, 17/12/2026). Figma CS-149. So ảnh Figma và code khớp.

## Đo từ Figma

- Khung: bg-primary, đệm 8 16, khe 8 (iOS rộng 393 cao 52; Android cao 72).
- iOS: ô cao 36, bo 10, đệm ngang 8, khe 6, nền bg-tertiary, icon 18 fg-quaternary (kính lúp, mic); đang gõ: nút xoá circle-xmark (fill) 16, nút chữ Cancel Text md Medium text-brand-secondary.
- Android: ô cao 56, bo 28 (tròn), đệm ngang 16, khe 16, icon 24; đang gõ: mũi tên quay lại fg-secondary, nút xoá 20.
- Chữ Text md Regular: placeholder text-tertiary, value text-primary.

## Ánh xạ

| Figma | Code | Ghi chú |
|---|---|---|
| Search bar | `SearchBar` | role search, input type=search |
| `platform` | `platform` | |
| `state` placeholder, filled | ô rỗng, có chữ | |
| `state` focused | `active` hoặc focus thật | |
| `placeholder` | `placeholder` | là tên đọc khi không có Label hay `aria-label` |
| `cancelLabel` | `cancelLabel` | |
| `value` | `value`, `defaultValue` | |
| mic | `onVoiceInput` | không có thì ẩn |

## Khác có lý do

- Bảng mapping lúc kiểm kê ghi gộp vào Input `type="search"`. Code tách `SearchBar` vì khác API: nút Cancel, mũi tên quay lại, mic, nút xoá và trạng thái đang gõ; Input vẫn dùng cho ô tìm trong form, web (A1b).
- Mic chỉ hiện khi có `onVoiceInput`, tránh nút không làm gì.
- Cancel, mũi tên quay lại (26/12/2026): focus về khung `role="search"` (tabindex -1), không về ô, vì vào ô là thanh lại mở. Nút dựng trên `ButtonRoot` nên có tabindex: Safari không đưa focus vào nút thường khi chạm, mà nút chỉ hiện lúc ô có focus, nên trước đây nút biến mất trước khi nhận cú chạm.

## Trong App bar (24/12/2026, Claude tự duyệt theo A13)

- Đặt vào `accessory` của App bar thì Search bar bỏ đệm 16/8 và nền riêng: khe accessory đã có lề 16 (Figma Navigation bar: đệm 0 16 8 16), hai lề cộng lại làm ô tìm lệch vào 32 so với tiêu đề. Trong Figma thả Search bar vào khe này thì đặt lại đệm của nó về 0.
- `searchLabel` là tên của vùng tìm (role search); tên của ô gõ là nhãn của Field, `Label htmlFor` hoặc `aria-label`; không có cái nào thì trình duyệt lấy `placeholder` (25/12/2026: trước đó `placeholder` đè lên Label).
- `disabled` khoá ô gõ và nút mic, mờ 50%; Field, FieldSet khoá thì khoá theo.

## Trong form (29/12/2026, Claude tự duyệt theo A13)

- Nhập lại thì chữ về giá trị đầu; con trỏ còn trong ô thì nút Cancel vẫn ở đó. `onBlur` là của ô chữ: sang nút xoá là đã rời ô.
- Quy tắc chung cho mọi ô nhập: `docs/ui-rules.md` mục B30.
