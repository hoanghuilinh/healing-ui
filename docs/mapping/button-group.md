# Button group: ánh xạ Figma, shadcn và code

Đọc [Button group 18277:38156](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=18277-38156) (8 biến thể: `size` sm · md, `icon` false · stepper · leading · only; slot `items`), [Button group item 1046:9312](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1046-9312) (64 biến thể: `size`, `current`, `iconPosition` none · only · leading · dot, `state`) và shadcn Button Group bản Base UI ngày 16/12/2026. Claude tự duyệt theo A13.

## Đo từ Figma

- Nhóm: viền border-primary 1 px, bo 8, shadow-xs-skeuomorphic, cắt nội dung; không nền riêng.
- Mục: nền bg-primary, viền phải border-primary 1 px (đường chia; mục cuối trùng viền nhóm), chữ Text sm Semibold text-secondary. sm: cao 36, padding 8 / 12; md: cao 40, padding 8 / 16; cách icon và chữ 6 (dot 8).
- Icon 20: leading fg-quaternary, only fg-tertiary, hover lấy biến `_hover` của mỗi loại; chỉ icon rộng 40 (sm, mục stepper) và 44 (md).
- hover: bg-primary_hover, text-secondary_hover. current: bg-primary_hover, text-secondary_hover, viền trong 1.5 px border-control. focused: focus-ring. disabled: chữ và icon mờ 50%, khung giữ nguyên.
- stepper: mục chỉ icon (trừ, tắt), mục chữ "1", mục chỉ icon (cộng); mỗi mục rộng 40.
- A11y Figma: role=group có tên, hoặc toolbar khi là thanh công cụ; current là aria-pressed; chỉ icon có aria-label.

## Ánh xạ

| Figma | shadcn | Code | Ghi chú |
|---|---|---|---|
| Button group | `ButtonGroup` | `ButtonGroup` | role=group; `orientation` như shadcn. |
| size (nhóm và mục) | size trên từng Button | `size` trên `ButtonGroup` | Mọi mục cùng size như mô tả Figma. |
| icon (nhóm) | (không) | (ghép con) | false, leading, only, stepper là cách đặt con trong mục. |
| Button group item | `Button` variant outline | `ButtonGroupItem` | Mục riêng: không viền, bóng, bo riêng như Figma. |
| iconPosition only | `size="icon"` | `iconOnly` | Bắt buộc aria-label. |
| iconPosition dot | (không) | `<Dot size="md" />` làm con | Khoảng cách tự lên 8; chấm 8 px nằm trong khung 10 px như Figma, Button group tự thêm khung. |
| current | (không) | `pressed` | aria-pressed; chỉ cho công cụ bật tắt. |
| state | (CSS) | (CSS) | hover, focus-visible, disabled. |
| mục chữ của stepper | `ButtonGroupText` | `ButtonGroupText` | |
| (đường chia do mục vẽ) | `ButtonGroupSeparator` | (không có) | Mục đã có đường chia. |

## Khác (có lý do)

- Khung của Figma cắt nội dung; code không cắt, vì cắt thì mất viền focus của mục và số đếm ở góc nút. Mục đầu, mục cuối tự bo theo khung nên nhìn như Figma.
- Không có ButtonGroupSeparator: Figma vẽ đường chia trong từng mục, thêm Separator sẽ thành hai đường.
- Chọn một trong nhiều (Day, Week, Month) dùng Segmented control (bảng mapping mục Trùng), không dùng pressed.
- ButtonGroupItem nhận `render` để làm trigger cho Menu, Popover (nút tách).

## Lên Stable (17/12/2026)

Trang so Figma và code (4 kiểu icon × sm, md): https://claude.ai/artifact/T9UriwawbFj5XfkSGxq54H. Sửa code: viền nhóm vẽ phía trong như Figma (::after, trước cộng thêm 2 px cao, rộng); md có icon đứng đầu đệm trái 12; ô số (ButtonGroupText) md rộng tối thiểu 44. Claude tự duyệt theo A13.

## Giữ focus (26/12/2026, Claude tự duyệt theo A13)

- Mục vẽ bằng `ButtonRoot`: bấm bằng phím mà mục bị khoá (bước cuối của stepper) thì focus ở lại, mục biến mất thì focus sang điểm dừng gần nhất.
