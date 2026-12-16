# Toggle group: bảng ánh xạ (A11 bước 1 đến 3)

Đọc [Toggle group 17010:8835](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=17010-8835) (8 biến thể: `size` xs · sm · md · lg, `type` single · multiple; ba instance Toggle chỉ icon) ngày 16/12/2026.

**Trạng thái: Aligned (16/12/2026, Claude tự duyệt theo A13); code `registry/healing/ui/toggle-group.tsx`, trang `/docs/components/toggle-group`.**

Nguồn: shadcn bản Base UI (`toggle-group.tsx`: `variant`, `size`, `spacing`, context truyền xuống item), docs Base UI Toggle Group (role group, `value` mảng, `multiple`, `orientation`, `loopFocus`, mũi tên di chuyển).

## Số đo Figma

Khung auto layout ngang, không padding, khe 4 (spacing-xs), không nền, không viền. Mỗi nút là instance Toggle chỉ icon cùng size với nhóm (32, 36, 40, 44). single: nút đầu bật; multiple: hai nút đầu bật.

| # | Mục | shadcn | Figma | Code (Claude tự duyệt theo A13) |
|---|---|---|---|---|
| 1 | Tên | ToggleGroup, ToggleGroupItem | Toggle group | Giữ như shadcn. |
| 2 | Size | sm · default · lg | xs · sm · md · lg | `size` ở nhóm, truyền xuống qua context; item vẫn ghi đè được. |
| 3 | type | `multiple` (Base UI) | single · multiple | Prop `multiple` như Base UI, shadcn. |
| 4 | Kiểu | variant default · outline, spacing | một kiểu, khe 4 | Không có variant, spacing. |
| 5 | A11y | role group, aria-pressed | single: radiogroup, radio | Theo Base UI (code quyết hành vi): role group, aria-pressed. Ghi FB-65 sửa mô tả Figma. |
| 6 | Item | Toggle trong context | instance Toggle | ToggleGroupItem là Toggle (icon + accessibleLabel, tooltip, hoặc chữ) với `value` bắt buộc. |
| 7 | Hướng | orientation | chỉ ngang | `orientation` vertical xếp dọc, mũi tên lên xuống. |
