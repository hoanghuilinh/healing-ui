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
| `placeholder` | `placeholder` | cũng là tên đọc mặc định |
| `cancelLabel` | `cancelLabel` | |
| `value` | `value`, `defaultValue` | |
| mic | `onVoiceInput` | không có thì ẩn |

## Khác có lý do

- Bảng mapping lúc kiểm kê ghi gộp vào Input `type="search"`. Code tách `SearchBar` vì khác API: nút Cancel, mũi tên quay lại, mic, nút xoá và trạng thái đang gõ; Input vẫn dùng cho ô tìm trong form, web (A1b).
- Mic chỉ hiện khi có `onVoiceInput`, tránh nút không làm gì.
