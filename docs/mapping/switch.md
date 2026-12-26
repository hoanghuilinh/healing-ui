# Switch: bảng ánh xạ (A11 bước 1 đến 3)

Đọc [Switch 1102:4208](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1102-4208) (378 biến thể: `type` default · ultra · glossy, `checked`, `size` sm · md · lg, `invalid`, `state` default · hover · focused · disabled, `text`, `controlPosition` leading · trailing; `showDescription`, `showHint`, nested Label, Hint) và [.Switch base 122:3294](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=122-3294) (126 biến thể, `showIcon` + `icon`) ngày 16/12/2026.

**Trạng thái: Stable (16/12/2026, Claude tự duyệt theo A13 trang so Figma và code 6 hàng https://claude.ai/artifact/LAh3jDD7jApyheLHjovug2: khớp kích thước mọi hàng; đã sửa glossy theo Figma (rãnh có viền border-primary, chấm bg-quaternary khi tắt); lệch nhỏ: hàng có chữ code hẹp hơn 3 px do đo chữ, núm lg Figma không bóng (FB-64)); code `registry/healing/ui/switch.tsx`, trang `/docs/components/switch`.**

Nguồn: shadcn bản Base UI (`switch.tsx`: Root, Thumb, `size` sm · default), docs Base UI Switch (Root button role switch + input ẩn, Thumb, data-checked, data-unchecked, data-disabled, data-invalid trong Field).

## Số đo Figma

Rãnh bo tròn, padding 2. default, glossy: sm 36 × 20 (núm 16), md 44 × 24 (núm 20), lg 52 × 28 (núm 24). ultra rộng thêm 4: 40, 48, 56; núm viên thuốc 24 × 16, 30 × 20, 35 × 24.
Tắt: rãnh bg-tertiary (hover bg-tertiary_hover), viền 1 px border-primary (hover _hover) ở default, border-control ở ultra, border-primary ở glossy; núm fg-control-thumb-off shadow-sm (glossy shadow-xs, viền toggle-border, chấm bg-quaternary).
Bật: rãnh bg-brand-control (hover _hover), shadow-xs-skeuomorphic; núm fg-on-brand-control. glossy: viền núm toggle-slim-border_pressed, chấm 6, 8, 10 px bg-brand-control viền border-brand. ultra: I cao 6 (lg 7) fg-on-brand-control ở vùng trái; tắt: O 6 (lg 7) viền border-control ở vùng phải.
Focus: tắt focus-ring, bật focus-ring-shadow-xs-skeuomorphic. Lỗi: tắt viền border-error (hover _hover), focus focus-ring-error; bật rãnh bg-error-solid (hover _hover), núm, I fg-white, glossy viền núm toggle-slim-border_error, chấm error. Khoá: mờ 50%.
Có chữ: sm cách 8, md, lg cách 12; nhãn và mô tả cùng cỡ Text sm, md, lg; khung chữ cách nhau 0 (sm), 2 (md, lg).

| # | Mục | shadcn | Figma | Code (Claude tự duyệt theo A13) |
|---|---|---|---|---|
| 1 | Tên | Switch | Switch (đổi từ Toggle 06/11/2026) | Giữ Switch (APG, shadcn). |
| 2 | Size | sm · default | sm · md · lg, mặc định sm | `size` sm · md · lg, mặc định sm như Figma (giống Checkbox). |
| 3 | type | không có | default · ultra · glossy | Prop `variant` (type trùng thuộc tính type của thẻ button mà Base UI render). |
| 4 | Icon trong núm | không có | showIcon + icon (chỉ default) | Prop `icon` (chỉ variant default), 12 px (sm, md), 16 px (lg). Màu: fg-quaternary (tắt), fg-brand-primary (bật), fg-error-primary (lỗi bật); Figma gắn đúng ba biến này từ CS-338 (FB-64). |
| 5 | Nhãn, mô tả, lỗi | Field ngang | text, controlPosition, showDescription, showHint | Field orientation horizontal như Checkbox: Switch trước (leading) hoặc sau FieldContent (trailing). Field thêm khoảng 12 cho Switch md, lg. |
| 6 | Lỗi | viền | invalid: tắt viền đỏ, bật nền đỏ | Theo Figma, aria-invalid hoặc Field invalid. |
| 7 | Focus | ring | focused | Chỉ khi dùng phím (focus-visible), như Checkbox. |
| 8 | Vùng bấm | | sm cao 20 cần ngoại lệ 24 px | Vùng bấm vô hình rộng thêm 2 px mỗi phía (24 px với sm). |
| 9 | Núm lg | | lg không có bóng (sm, md shadow-sm) | Code để shadow-sm cả ba cỡ; Figma đã thêm bóng cho lg (FB-64, CS-330). |
| 10 | Hiệu ứng | trượt | không mô tả | Núm trượt 150 ms; tắt khi prefers-reduced-motion. |

## Giữ focus (26/12/2026, Claude tự duyệt theo A13)

- Như [Checkbox](checkbox.md): công tắc bị khoá trong lúc lưu thì focus ở lại, công tắc biến mất thì focus sang điểm dừng gần nhất (`useKeepFocus`).
