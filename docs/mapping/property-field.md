# Property field: bảng ánh xạ Figma, code

Đọc [Property field 18561:8443](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=18561-8443) (label, showIcon, icon, showAction) và .Property value 18561:8442 (type 6 × state 4, slot values). shadcn không có.

**Trạng thái: Stable** (Claude tự duyệt theo A13, 17/12/2026). Bảng mapping lúc kiểm kê để Blocks Inline edit; Property field có cấu trúc và API riêng nên thành component (A1b). Figma CS-139. So ảnh Figma và code (field và .Property value 5 type × 4 state) khớp, chỉ khác ảnh avatar mẫu; trang duyệt tạo sau 07:00 18/12 (hết lượt tạo artifact trong ngày).

## Đo từ Figma

- Dòng: rộng 400 (Fill), cao tối thiểu 40, cột nhãn cách ô giá trị 8, canh trên.
- Cột nhãn rộng 128, cao 40, khe 8: icon 20 fg-quaternary, nhãn Text sm/Regular text-tertiary cắt 1 dòng, Action Button utility 3xs tertiary (ẩn mặc định).
- Ô giá trị: cao tối thiểu 40, đệm 4 dọc 12 ngang, bo radius-md, khe 6; chữ Text sm/Regular text-primary. placeholder "Empty" text-placeholder; hover nền bg-primary_hover; focused nền bg-primary, viền border-brand 2, focus-ring-shadow-xs.
- select: chevron-down 16 chỉ hiện khi hover, focused. status: Badge outline-pill dot md. person, tags: Tag sm (person icon=avatar), khe 4, tự xuống dòng.

## Ánh xạ

| Figma | Code | Ghi chú |
|---|---|---|
| Property field | `PropertyField` | |
| text label | `label` | phần đầu tên đọc của ô giá trị ("Status In progress"); ô gõ chữ nối bằng aria-labelledby |
| showIcon, icon | `icon` | có hay không |
| showAction | `action` | truyền ButtonUtility 3xs tertiary có tên |
| .Property value | `PropertyFieldValue` | nút; đặt làm render của MenuTrigger, PopoverTrigger |
| `type` select | `type="select"` | chevron khi rê, focus-visible, aria-expanded; máy không rê chuột được thì luôn hiện (26/12/2026) |
| `type` text, date, status, person, tags | children | chữ, Badge, Tag |
| `state` placeholder | children trống, `placeholder` | mặc định Empty |
| `state` hover, focused | trạng thái trình duyệt | focused: focus-visible hoặc aria-expanded (picker mở) |
| (không có) | `PropertyFieldInput` | gõ chữ tại chỗ (text, ngày dạng chữ) |

## Khi bị khoá (26/12/2026, Claude tự duyệt theo A13)

- `PropertyFieldValue` khoá: mờ 50%, không có nền và không hiện chevron khi trỏ vào. Figma không vẽ trạng thái này: theo luật "disabled mờ 50% cả component" của Readme.
