# Checkbox group: bảng ánh xạ (A11 bước 1 đến 3)

Đọc [Checkbox group 17010:1050](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=17010-1050) ngày 15/12/2026. Thuộc tính Figma: `orientation` vertical · horizontal, `size` sm · md, `invalid`, `showLabel`, `showHint`, slot `options` (2 đến 12 Checkbox).

**Trạng thái: Stable (16/12/2026, Claude tự duyệt theo A13 trang so Figma và code https://claude.ai/artifact/Y5ggevrScmWWa4qX778wFb; xếp ngang sửa cho nhóm rộng bằng hàng ô như Figma).** Code ở #59, `registry/healing/ui/checkbox-group.tsx`, trang `/docs/components/checkbox-group`. Linh duyệt trang so sánh 13 mục ngày 16/12/2026 ("Duyệt tất cả theo đề xuất"): https://claude.ai/artifact/JZHDdW2Chu5hcuAyJGXzs6.

Nguồn: shadcn bản Base UI không có component riêng (docs checkbox.mdx mục Group: FieldSet, FieldLegend, FieldGroup, Field ngang); Base UI có `CheckboxGroup` (`value` mảng, `allValues` và Checkbox `parent` cho ô Chọn tất cả).

## Quyết định đã duyệt

| # | Mục | Đề xuất |
|---|---|---|
| 1 | Thành phần | `CheckboxGroup`: Base UI CheckboxGroup vẽ thành fieldset; bên trong `FieldLegend`, các `Field` ngang có Checkbox, `FieldDescription` hoặc `FieldError`. |
| 2 | Giá trị | `value`, `defaultValue`, `onValueChange` là mảng; mỗi Checkbox có `value`. |
| 3 | Hướng | `orientation` vertical · horizontal · responsive; dọc cách 12 px (spacing-xl), ngang 16 px (spacing-2xl), ngang tự xuống dòng. |
| 4 | Size | `size` sm · md truyền xuống ô, nhãn, gợi ý; không mở lg khi Figma chưa có. |
| 5 | Khoảng cách | Nhãn nhóm, khối ô, gợi ý cách 12 px; FieldSet dùng chung giữ 16 px. |
| 6 | Nhãn nhóm | `FieldLegend variant="label"` (Text sm Medium, text-secondary) ở cả hai size. |
| 7 | Gợi ý, lỗi | FieldDescription, FieldError cuối nhóm, cỡ theo size; nhóm tự nối aria-describedby. |
| 8 | Lỗi | `invalid` ở nhóm tự đặt lỗi cho mọi ô (Figma phải đặt từng ô; ghi FIGMA_FEEDBACK). |
| 9 | Khoá | `disabled` ở nhóm (Figma chưa có; ghi FIGMA_FEEDBACK). |
| 10 | Chọn tất cả | `allValues` ở nhóm, `parent` ở ô cha; ô con lùi 24 px; thay ví dụ tự viết trên trang Checkbox. |
| 11 | Mô tả từng mục | Field ngang + FieldContent như Checkbox. |
| 12 | A11y | fieldset + legend, Tab qua từng ô, Space đổi; không gom phím mũi tên. |
| 13 | Trang docs | `/docs/components/checkbox-group`: Dọc, Ngang, Responsive, Size, Có mô tả, Lỗi, Khoá, Chọn tất cả, Trong form; So sánh với Radio group, Checkbox card group, Switch. |

## Bảng prop (dự kiến)

| Figma | Code |
|---|---|
| orientation vertical · horizontal | `orientation` vertical · horizontal · responsive |
| size sm · md | `size` sm · md |
| invalid | `invalid` |
| showLabel, nested Label | `FieldLegend variant="label"` |
| showHint, nested Hint | `FieldDescription`, `FieldError` |
| slot options (Checkbox) | Field ngang có `Checkbox value` |
| (không có) | `value`, `defaultValue`, `onValueChange`, `allValues`, `disabled` |

## Trong form (29/12/2026, Claude tự duyệt theo A13)

- `ref.focus()` vào ô đầu tiên; `onBlur` chạy khi rời cả nhóm.
- Quy tắc chung cho mọi ô nhập: `docs/ui-rules.md` mục B30.
