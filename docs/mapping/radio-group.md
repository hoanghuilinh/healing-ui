# Radio group: bảng ánh xạ (A11 bước 1 đến 3)

Đọc [Radio 16736:120066](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=16736-120066) và [Radio group 17010:4043](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=17010-4043) ngày 16/12/2026. Thuộc tính Figma: Radio `checked`, `size` sm · md · lg, `invalid`, `state` (default, hover, focused, disabled), `text`, `controlPosition`; Radio group `orientation` vertical · horizontal, `size` sm · md, `invalid`, `showLabel`, `showHint`, slot `options` (2 đến 8 Radio).

**Trạng thái: Stable (16/12/2026, Claude tự duyệt theo A13 trang so Figma và code: Radio 7 hàng https://claude.ai/artifact/NayJMDR99Fh5prHoeZwx1L, Radio group 3 hàng https://claude.ai/artifact/BM7tALM8H1Fj7DDR2cFJWp; lệch còn lại: chữ hẹp hơn khoảng 2 px như các component khác); code từ 16/12/2026, `registry/healing/ui/radio-group.tsx`, trang `/docs/components/radio-group`.** Claude tự duyệt theo A13 (Linh xem lại sau): trang so sánh 10 mục https://claude.ai/artifact/3CBqr13eL9xVqdFWUNH77R.

Nguồn: shadcn bản Base UI (`radio-group.mdx`, `radio-group.tsx`: `RadioGroup`, `RadioGroupItem`, nhãn bằng Label htmlFor, nhóm bằng FieldSet), docs Base UI Radio Group (role radiogroup, mũi tên đổi lựa chọn, `required`, `readOnly`).

## Quyết định (Claude tự duyệt theo A13)

| # | Mục | Đề xuất |
|---|---|---|
| 1 | Tên | `RadioGroup`, `RadioGroupItem` như shadcn, tên pattern APG (bảng mapping). Radio của Figma là RadioGroupItem. |
| 2 | Mục và nhãn | RadioGroupItem chỉ là vòng tròn; nhãn bằng `FieldItem` + `FieldLabel` (tự nối, không cần id); mô tả bằng `FieldContent`; controlPosition trailing là đặt RadioGroupItem sau FieldContent. Giống Checkbox group. |
| 3 | Hình | Vòng 16, 20, 24 px rounded-full; chưa chọn bg-primary viền border-control (hover border-control-hover); đã chọn bg-brand-control, shadow-xs-skeuomorphic (hover bg-brand-control-hover), chấm fg-on-brand-control 6, 8, 10 px. |
| 4 | Size | Nhóm sm · md (vòng 16, 20; nhãn Text sm, md; gợi ý 12, 14 px) truyền xuống mục qua `RadioSizeContext`; RadioGroupItem có sm · md · lg riêng. |
| 5 | Hướng | vertical · horizontal · responsive, dùng chung `choiceGroupVariants` (chuyển từ CheckboxGroup sang Field). Dọc 12 px, ngang 16 px; ngang rộng bằng hàng mục. |
| 6 | Lỗi | `invalid` ở nhóm đặt lỗi cho mọi mục (viền border-error; đã chọn nền bg-error-solid, chấm fg-white) và hiện FieldError. Figma đặt từng Radio: FIGMA_FEEDBACK 59. |
| 7 | Khoá | `disabled` ở nhóm và từng mục: mờ 50%, chưa chọn nền bg-tertiary; nhãn không mờ. Nhóm Figma chưa có: FIGMA_FEEDBACK 60. |
| 8 | Focus | Chỉ khi dùng phím (focus-visible), focus-ring; đã chọn thêm shadow-xs-skeuomorphic. |
| 9 | Bàn phím, ARIA | Base UI: role radiogroup, tên từ FieldLegend, gợi ý qua aria-describedby; Tab tới mục đang chọn, mũi tên đổi lựa chọn; `required`, `readOnly`. |
| 10 | Vùng bấm | Vô hình rộng hơn vòng 12 px ngang, 8 px dọc như Checkbox; cả nhãn là vùng bấm. |

## Prop

| Figma | Code |
|---|---|
| Radio group `orientation` | `RadioGroup orientation` (thêm responsive) |
| Radio group `size` | `RadioGroup size` |
| Radio group `invalid` | `RadioGroup invalid` |
| Radio group showLabel, label | `FieldLegend variant="label"` |
| Radio group showHint, hint | `FieldDescription`, `FieldError` |
| Radio `checked` | `RadioGroup value` / `defaultValue` |
| Radio `size` | `RadioGroupItem size` (mặc định theo nhóm) |
| Radio `state` hover, focused | trạng thái thật, không có prop |
| Radio `state` disabled | `RadioGroupItem disabled` hoặc `RadioGroup disabled` |
| Radio `text`, `description`, `showDescription` | `FieldItem` + `FieldLabel` / `FieldContent` + `FieldDescription` |
| Radio `controlPosition` trailing | thứ tự con trong FieldItem |

## Trong form (29/12/2026, Claude tự duyệt theo A13)

- `ref.focus()` vào lựa chọn đang có, chưa chọn thì vào lựa chọn đầu; `onBlur` chạy khi rời cả nhóm. Khung có `tabIndex` của nơi dùng thì con trỏ dừng ở khung.
- Quy tắc chung cho mọi ô nhập: `docs/ui-rules.md` mục B30.
