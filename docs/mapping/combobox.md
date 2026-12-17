# Combobox: ánh xạ Figma, shadcn và code

Đọc [Combobox 16826:15221](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=16826-15221) (`multiple` false · true, `size` xs · sm · md · lg, `invalid`, `state` placeholder · filled · hover · focused · open · disabled; showShortcut, showDescription, showCreate, showScrollBar), [Multi-select 12206:577041](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=12206-577041) (trùng Combobox multiple theo bảng mapping), shadcn Combobox bản Base UI và Base UI Combobox ngày 17/12/2026. Claude tự duyệt theo A13.

## Đo từ Figma

- Ô như Input: cao 32, 36, 40, 44; padding xs 6/8, sm 6/12, md 8/12, lg 10/12; bo 8; khe 8.
- Đầu ô: icon magnifier-outline 16 (xs), 20 (sm, md, lg). Cuối ô: Shortcut (chữ xs, viền, bo 2 hoặc 4).
- multiple: chip là Tag action=x-close, icon=avatar; Tag sm ở xs, sm; Tag md ở md, lg; khe 6; một dòng.
- open: danh sách cách ô 6, rộng bằng ô, lùi 4 (xs, sm) hoặc 6 (md, lg), bo 10 hoặc 12, cao 224 (xs) đến 256 (md); dòng .Select menu item cùng cỡ như Select.

## Ánh xạ

| Figma | shadcn | Code | Ghi chú |
|---|---|---|---|
| Combobox | `Combobox` | `Combobox size` | size ở gốc như Select. |
| multiple | `multiple` | `multiple` + `ComboboxChips`, `ComboboxChip`, `ComboboxChipsInput`, `ComboboxValue` | |
| magnifier-outline | (không) | `ComboboxInput icon` (mặc định kính lúp) | |
| showShortcut, shortcut | (không) | `ComboboxInput shortcut` | Kbd; ẩn khi đang gõ. |
| (không) | `showTrigger` (mặc định bật), `showClear` | `showTrigger` (mặc định tắt), `showClear` | Figma không có mũi tên. |
| showDescription | (không) | `ComboboxItem description` | |
| showCreate, createLabel | (không) | ghép ComboboxItem có icon plus (demo) | Không thành prop. |
| invalid | `aria-invalid` | `aria-invalid` hoặc Field invalid | Icon cảnh báo tự hiện. |
| state open | `ComboboxContent` | `ComboboxContent` (sideOffset 6) | |
| (không) | `ComboboxEmpty`, nhóm | `ComboboxEmpty`, `ComboboxGroup`, `ComboboxLabel`, `ComboboxCollection`, `ComboboxSeparator` | FB-68. |
| Multi-select | (không) | dùng `Combobox multiple` | Gộp set chờ Linh. |

## Khác (có lý do)

- Không cần `useComboboxAnchor`: khung ô và khung chip là `Combobox.InputGroup` của Base UI nên danh sách tự neo và rộng bằng khung.
- Chip xuống dòng khi nhiều (Figma một dòng), để không giấu giá trị đã chọn.
- Chưa làm: Autocomplete (gõ tự do có gợi ý, Base UI Autocomplete), danh sách ảo hoá cho hàng nghìn mục.

## Lên Stable (17/12/2026)

Claude tự duyệt theo A13. Trang so Figma và code 5 hàng: https://claude.ai/artifact/FNVc4VNqrMwd9wnZTKMJPC

- Sửa: khoảng icon kính lúp và chữ 8 như Figma (trước 12: `data-slot="combobox-input"` làm luật `pl-md` của InputGroup không bắt); icon cỡ sm 16 như Figma (trước 20).
- Thêm: `ComboboxChips shortcut` (Figma multiple có Shortcut wrapper), ẩn khi đang gõ.
- Lệch giữ lại: Figma sm placeholder và sm filled lệch nhau 4 px vị trí chữ (code theo filled); Kbd ⌘K rộng hơn 2 px; thanh cuộn của hệ điều hành thay thumb vẽ.
