# Checkbox: bảng ánh xạ (A11 bước 1 đến 3)

Đọc [Checkbox 1097:63652](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1097-63652) và `.Checkbox base` 1097:63886 ngày 14/12/2026. Thuộc tính Figma: `size` sm · md · lg, `checked`, `indeterminate`, `state` default · hover · focused · disabled, `invalid`, `text` false · true, `controlPosition` leading · trailing.

**Trạng thái: Stable (16/12/2026, Linh duyệt trang so Figma và code https://claude.ai/artifact/CLMMyAmf4KdXZp3TYgYsGx); code từ 14/12/2026, `registry/healing/ui/checkbox.tsx`, trang `/docs/components/checkbox`.** Linh duyệt trang so sánh 16 mục ngày 14/12/2026 ("Duyệt tất cả theo đề xuất"): https://claude.ai/artifact/CCkXWpHwqrPpouTJKEt2Rg. Nội dung đã duyệt chép đủ ở đây.

## Quyết định đã duyệt

| # | Mục | Quyết định |
|---|---|---|
| 1 | Cấu trúc | Như shadcn: `Checkbox` chỉ là ô (Base UI Checkbox.Root + Indicator). Figma `text=true` là Field ngang (`FieldLabel`, `FieldContent`, `FieldDescription`). Một control một vai trò ARIA. |
| 2 | Size | Prop `size` sm (mặc định) · md · lg: ô 16 · 20 · 24, bo radius-xs · sm · md, icon 12 · 14 · 16. Nhãn đặt cùng cỡ (`FieldLabel size`). |
| 3 | Chưa chọn | Nền `bg-primary`, viền 1 px `border-control` (inset-ring), hover `border-control-hover`. |
| 4 | Đã chọn | Nền `bg-brand-control` (hover `-hover`), icon `fg-on-brand-control`, bóng `shadow-xs-skeuomorphic`. |
| 5 | Indeterminate | Prop `indeterminate` của Base UI, icon `MinusIcon`; aria-checked mixed. |
| 6 | Icon | `CheckIcon`, `MinusIcon` của @healing-icons/react. Trang duyệt Figma và code (14/12/2026) cho thấy nét mặc định mảnh hơn Figma: đặt `strokeWidth` 2,5 · 2,57 · 2,7 (đơn vị viewBox 18 của @healing-icons) cho sm · md · lg, bằng nét 1,67 · 2 · 2,4 px của Figma. Không cần icon riêng. |
| 7 | Focus | `shadow-focus-ring` chỉ khi dùng phím (`focus-visible`); khác Input vì bấm chuột đã thấy kết quả. |
| 8 | Lỗi | `aria-invalid` hoặc Field cha lỗi. Chưa chọn: viền `border-error` (hover `-hover`), focus `focus-ring-error`. Đã chọn: nền `bg-error-solid`, icon `fg-white`. |
| 9 | Khoá | Cả ô mờ 50%; chưa chọn nền `bg-tertiary`. Nhãn không mờ. |
| 10 | Vùng bấm | Lớp `::after` vô hình nới 12 px ngang, 8 px dọc như shadcn. |
| 11 | Nhãn trước, ô sau | Không thành prop: đặt `Checkbox` sau `FieldContent`. Docs có ví dụ "Dòng cài đặt". |
| 12 | Canh dòng nhãn đầu | Trong Field có FieldContent, ô lùi 2 px (nhãn cùng cỡ luôn cao hơn ô 4 px) ở cả 3 size; test đo vị trí. |
| 13 | Mô tả, lỗi | `FieldDescription`, `FieldError` trong `FieldContent`. Theo Figma text=true: mô tả cùng cỡ nhãn (Field size md, lg, xl cho ô sm, md, lg); ô md, lg cách chữ 12 px (spacing-xl), sm 8 px. Mô tả cách nhãn 2 px, riêng ô sm liền nhau (Radio, Switch cũng vậy; Field ngang tự đặt `--field-content-gap`). |
| 14 | Props hành vi | Giữ tên Base UI: checked, defaultChecked, onCheckedChange, indeterminate, disabled, readOnly, required, name, value, uncheckedValue. Không có prop `state`. |
| 15 | Nhóm | Ví dụ nhóm bằng FieldSet + FieldLegend, ví dụ "Chọn tất cả" có indeterminate. `CheckboxGroup` là component riêng ([bảng](checkbox-group.md)). |
| 16 | Trang Field | Ví dụ "Ngang và nhóm" dùng Checkbox thật; ảnh so lấy lại từ CI. |

## Bảng prop

| Figma | Code |
|---|---|
| size sm · md · lg | `size` sm · md · lg |
| checked | `checked`, `defaultChecked` |
| indeterminate | `indeterminate` |
| state hover · focused | trạng thái thật (`:hover`, `:focus-visible`) |
| state disabled | `disabled` (hoặc Field `disabled`) |
| invalid | `aria-invalid` (hoặc Field `invalid`) |
| text=true | Field ngang + FieldLabel, FieldContent |
| controlPosition trailing | thứ tự con trong Field |

## Giữ focus (26/12/2026, Claude tự duyệt theo A13)

- Đang đứng ở ô bằng bàn phím mà ô bị khoá thì focus ở lại; ô biến mất (dòng của nó bị xoá, danh sách lọc lại) thì focus sang điểm dừng gần nhất, không rơi về đầu trang (`useKeepFocus`, quy tắc B4 trong [ui-rules.md](../ui-rules.md)).
