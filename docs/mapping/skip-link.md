# Skip link: bảng ánh xạ (A11 bước 1 đến 3)

Đọc [Skip link 16777:108](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=16777-108) ngày 16/12/2026. Thuộc tính Figma: `state` default (ẩn, chỉ để đặt vị trí) · focused; `label` "Skip to main content".

**Trạng thái: Stable (16/12/2026, Claude tự duyệt theo A13 trang so Figma và code https://claude.ai/artifact/2MmJDs37dpSVWe4hgmLvS9: khớp 189 × 62 px); code từ 16/12/2026, `registry/healing/ui/skip-link.tsx`, trang `/docs/components/skip-link`. Docs site dùng ở mọi trang (`src/app/layout.tsx`).**

Nguồn: shadcn không có; WCAG 2.4.1 Bypass Blocks; mô tả A11y trong Figma.

## Số đo Figma

Nền bg-primary, viền border-control 1 px (ngoài padding, cao 38), bo radius-md, padding spacing-xl × spacing-md (12 × 8), chữ Text sm Semibold text-primary, focused thêm focus-ring.

## Quyết định (Claude tự duyệt theo A13)

| # | Mục | shadcn | Figma | Đề xuất |
|---|---|---|---|---|
| 1 | Tên | không có | Skip link | `SkipLink` (bảng mapping). |
| 2 | Ẩn, hiện | | state default · focused | Không có prop state: sr-only tới khi focus, rồi fixed góc trên trái (12 px), z-index cao. |
| 3 | Đích | | href="#main", main tabindex=-1 | `href` mặc định "#main"; bấm tự thêm tabindex=-1 cho đích nếu chưa có rồi focus vào đó, nên lần Tab sau đi tiếp từ nội dung chính. |
| 4 | Chữ | | "Skip to main content" | `children`, mặc định tiếng Anh như Figma; docs site dùng "Bỏ qua tới nội dung chính". |
| 5 | Viền | | stroke 1 px | Viền thật (border) để cao 38 như Figma, không dùng inset ring. |

## Prop

| Figma | Code |
|---|---|
| `state` | focus thật |
| `label` | `children` |
| (A11y: href="#main") | `href` |
