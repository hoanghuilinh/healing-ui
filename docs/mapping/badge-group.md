# Badge group: bảng ánh xạ prop (F5 bước 1, 2)

Đọc set [Badge group 1046:8088](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1046-8088) ngày 12/12/2026: 120 biến thể, 90 instance trong file (Hero, Pricing, Blog header). Mặc định `badge=leading, size=md, type=pill-color, color=gray, state=default`. Dùng Badge bên trong (Aligned, `registry/healing/ui/badge.tsx`).

**Trạng thái: chờ Linh duyệt mục Quyết định cần duyệt** (cuối file).

## API đề xuất

```tsx
<BadgeGroup href="/roadmap" label="New" color="brand">Read about our 2026 roadmap</BadgeGroup>
<BadgeGroup href="/changelog" label="v2.4" badge="trailing">See what's new</BadgeGroup>
<BadgeGroup type="badge-modern" color="success" label="Live" onClick={openDemo}>Watch the demo</BadgeGroup>
```

| Figma | Kiểu | Code | Ghi chú |
|---|---|---|---|
| `badge` leading · trailing | VARIANT | `badge?: "leading" \| "trailing"` | Vị trí Badge so với câu. Mặc định `leading` |
| `size` md · lg | VARIANT | `size?: "md" \| "lg"` | Cao 28, 32; Badge bên trong sm, md. Mặc định `md` như Figma |
| `type` pill-color · badge-modern | VARIANT | `type?: "pill-color" \| "badge-modern"` | |
| `color` gray · brand · error · warning · success | VARIANT | `color?: …` 5 giá trị | Mặc định `gray` |
| `state` default · hover · focused | VARIANT | (CSS `:hover`, `:focus-visible`) | Không thành prop |
| `message` | TEXT | `children` | |
| `label` (Badge lồng, đã expose) | TEXT | `label: ReactNode` | Bắt buộc |
| `showIcon` | BOOLEAN | `showIcon?: boolean` | Mũi tên, mặc định `true` |
| (không có) | | `href` → thẻ `<a>`; không có `href` → `<button type="button">` | Description: "là liên kết hoặc nút" |

## Kích thước và màu (biến đã gắn)

| | md | lg |
|---|---|---|
| Cao | 28 | 32 |
| Padding (leading) | trái `spacing-xs`, phải `spacing-md`, trên dưới `spacing-xs` | như md |
| Padding (trailing) | trái `spacing-xl` (modern `spacing-lg`, FB-28), phải `spacing-xs` | trái `spacing-xl` |
| Gap Badge và câu | `spacing-md` | `spacing-md` |
| Gap câu và mũi tên | `spacing-xs` | `spacing-xs` |
| Chữ câu | Text xs/Medium | Text sm/Medium |
| Badge bên trong | size sm | size md |
| Mũi tên | 16 px (leading, trong khung); trailing: icon-trailing của Badge (12 px) | |

| type | Nền | Hover | Viền | Bo góc | Focus | Badge bên trong | Chữ câu | Mũi tên |
|---|---|---|---|---|---|---|---|---|
| pill-color | `utility-{c}-50` | `utility-{c}-100` | `utility-{c}-200` | `radius-full` | `focus-ring` | outline-pill cùng color | gray: `text-secondary`; còn lại `utility-{c}-700` | `utility-{c}-500` |
| badge-modern | `bg-primary` | `bg-secondary` | `border-primary` + `shadow-xs` | `radius-lg` | `focus-ring-shadow-xs` | modern + dot (leading), modern + icon-trailing gray (trailing) | `text-secondary` | `utility-neutral-500` |

## Bàn phím, a11y

- Có `href`: liên kết, Enter mở. Không có: nút, Enter và Space. Focus ring theo type.
- Tên đọc gồm label và message: chèn dấu hai chấm ẩn (`<span class="sr-only">: </span>`) để đọc "New: Read about our 2026 roadmap" như description.
- Mũi tên `aria-hidden`. Badge bên trong là chữ thường (không có nút xoá).

## Lỗi Figma tìm thấy (FIGMA_FEEDBACK)

- **FB-26:** `badge-modern` `color=gray`: chấm của Badge lồng là success ở 4 biến thể (leading lg default, md và lg hover, lg focused), gray ở 2 biến thể còn lại. Hover đổi màu chấm là lỗi.
- **FB-27:** `badge=trailing` + `badge-modern`: Badge lồng luôn gray ở mọi color (vì Badge modern chỉ có màu với dot, icon-leading), nên trục `color` không đổi gì; 24 biến thể trùng hình.
- **FB-28:** `badge=trailing` padding trái: pill-color `spacing-xl` cả hai size, modern md `spacing-lg`.
- **FB-29:** `badge=trailing`: `label` và `showIcon` không gắn vào node nào (chỉ `message` có), nên đổi chữ Badge hay tắt mũi tên ở biến thể trailing không có tác dụng.

## Quyết định cần duyệt

1. **Tên prop theo Figma:** `badge` (vị trí), `label` (chữ Badge), `children` (message), `showIcon`. Không đổi tên, không lệch.
2. **Thẻ HTML:** có `href` là `<a>`, không có là `<button>`. Dùng với Next `Link`: thêm prop `render` của Base UI (`render={<Link href="/roadmap" />}`), giống cách Base UI làm, để không phải bọc thêm thẻ.
3. **FB-26:** sửa Figma cho chấm theo `color` (gray là gray) ở 4 biến thể. Đổi hình 4 biến thể, có trước, sau.
4. **FB-27:** trailing + modern không có chỗ nào để tô màu (Badge lồng không có chấm). Code bỏ qua `color` trong trường hợp này và ghi trong docs; Figma giữ nguyên, không thêm hay bớt biến thể.
5. **FB-28:** sửa modern md trailing thành `spacing-xl` cho đồng bộ (2 × 3 trạng thái × 5 màu = 15 biến thể, đổi 4 px).
6. **FB-29:** gắn `label` vào chữ Badge lồng và `showIcon` vào icon-trailing của Badge lồng ở 60 biến thể trailing. Không đổi hình.
