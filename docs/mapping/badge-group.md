# Badge group: bảng ánh xạ prop (F5 bước 1, 2)

Đọc set [Badge group 1046:8088](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1046-8088) ngày 12/12/2026: 120 biến thể, 90 instance trong file (Hero, Pricing, Blog header). Mặc định `badge=leading, size=md, type=pill-color, color=gray, state=default`. Dùng Badge bên trong (Aligned, `registry/healing/ui/badge.tsx`).

**Stable 12/12/2026** (Linh duyệt theo đề xuất; trang duyệt Figma và code khớp). Trước đó: Aligned (code `registry/healing/ui/badge-group.tsx`, 12/12/2026). FB-26 đã sửa ở cả hai bên (CS-023). FB-31 đã sửa (CS-024): mọi biến thể modern có quầng chấm, code không cần ngoại lệ. FB-28, FB-29 đóng (CS-022, ghi vào description).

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
| `message` | TEXT | `children` | Để trống thì chỉ còn Badge, lề 4 px bốn phía, không mũi tên đứng lẻ (30/12/2026, dùng ở pricing-19) |
| `label` (Badge lồng, đã expose) | TEXT | `label: ReactNode` | Bắt buộc |
| `showIcon` | BOOLEAN | `showIcon?: boolean` | Mũi tên, mặc định `true`. Tắt thì chữ đứng cuối cách mép 12 px thay vì 8; Figma sửa theo ở CS-356 |
| (không có) | | `href` → thẻ `<a>`; không có `href` → `<button type="button">` | Description: "là liên kết hoặc nút" |

## Kích thước và màu (biến đã gắn)

| | md | lg |
|---|---|---|
| Cao | 28 | 32 |
| Padding (leading) | trái `spacing-xs`, phải `spacing-md`, trên dưới `spacing-xs` | như md |
| Padding (trailing) | trái `spacing-xl` (modern `spacing-lg`, FB-28), phải `spacing-xs` | trái `spacing-xl` |
| Chấm trước câu (trailing modern) | `.Dot` highlighted sm, gap `spacing-sm` | `.Dot` highlighted md, gap `spacing-md` |
| Gap Badge và câu | `spacing-md` | `spacing-md` |
| Gap câu và mũi tên | `spacing-xs` | `spacing-xs` |
| Chữ câu | Text xs/Medium | Text sm/Medium |
| Badge bên trong | size sm | size md |
| Mũi tên | 16 px (leading, trong khung); trailing: icon-trailing của Badge (12 px) | |

| type | Nền | Hover | Viền | Bo góc | Focus | Badge bên trong | Chữ câu | Mũi tên |
|---|---|---|---|---|---|---|---|---|
| pill-color | `utility-{c}-50` | `utility-{c}-100` | `utility-{c}-200` | `radius-full` | `focus-ring` | outline-pill cùng color | gray: `text-secondary`; còn lại `utility-{c}-700` | `utility-{c}-500` |
| badge-modern | `bg-primary` | `bg-secondary` | `border-primary` + `shadow-xs` | `radius-lg` | `focus-ring-shadow-xs` | modern + dot có quầng 3 px `utility-{c}-100` (leading), modern + icon-trailing gray (trailing, chấm highlighted theo color đặt trước câu) | `text-secondary` | `utility-neutral-500` |

## Bàn phím, a11y

- Có `href`: liên kết, Enter mở. Không có: nút, Enter và Space. Focus ring theo type.
- Tên đọc gồm label và message: chèn dấu hai chấm ẩn (`<span class="sr-only">: </span>`) để đọc "New: Read about our 2026 roadmap" như description.
- Mũi tên `aria-hidden`. Badge bên trong là chữ thường (không có nút xoá).

## Lỗi Figma tìm thấy (FIGMA_FEEDBACK)

Bản ghi đầu (cùng ngày) có 3/4 mục sai; đọc lại kỹ ở CS-021 trước khi sửa Figma nên **không sửa gì trong Figma**. Bài học: docs/lessons.md.

- **FB-26 (đã chọn a):** modern gray: chấm success ở 4/6 leading (fill bị ghi đè) và 6/6 trailing. Linh chọn gray là chấm gray; code đã theo, Figma sửa 10 biến thể sau khi Linh xem ảnh trước, sau.
- **FB-27 (đóng):** trailing modern có chấm highlighted `utility-{c}-500` trước câu, `color` có tác dụng.
- **FB-28 (đóng, giữ):** trailing modern md lề trái `spacing-lg` (lg `spacing-xl`), cố ý vì bắt đầu bằng chấm. Code theo Figma.
- **FB-29 (đóng phần label):** Badge lồng expose ở 120 biến thể, chữ gắn `label` của Badge. Chỉ `showIcon` không tác dụng ở trailing (mũi tên là `iconTrailing` của Badge lồng); code cho `showIcon` tắt icon đó.

## Quyết định đã duyệt (12/12/2026)

1. Tên prop theo Figma: `badge`, `label`, `children` (message), `showIcon`.
2. Có `href` là `<a>`, không có là `<button type="button">`; prop `render` của Base UI (`useRender`) để dùng Next `Link`.
3. FB-26: chấm gray. FB-28: giữ. FB-27, FB-29: không sửa cấu trúc Figma.

## Khi bị khoá (26/12/2026, Claude tự duyệt theo A13)

- Có `disabled` (nút thật): mờ 50%, trỏ vào không đổi nền. Figma không vẽ trạng thái này: theo luật "disabled mờ 50% cả component" của Readme.
