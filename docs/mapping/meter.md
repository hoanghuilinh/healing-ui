# Meter: bảng ánh xạ

Claude tự duyệt theo A13 (17/12/2026). Nguồn: Figma Meter (17072:2931); Base UI Meter; APG Meter. shadcn không có.

| Figma | Code |
|---|---|
| `type` zones · single | `type` zones · single |
| `size` xs · md · xl (cung 160, 240, 320; nét 12, 16, 20; khung 202 × 108, 266 × 150, 332 × 192) | `size` xs · md · xl, cùng số đo |
| 3 vùng cố định 0 đến 40, 40 đến 70, 70 đến 100 | `zones` (mặc định như Figma, đổi được số vùng, ngưỡng, tone, tên) |
| `label`, `value` | `label`, `value` + `valueText` (mặc định phần trăm do Base UI định dạng) |
| `showTarget` | `target` (giá trị); vạch 2 × (nét + 10) fg-primary |
| `showMarker` | `showMarker`; vạch 4 × (nét + 8) fg-primary viền 2 bg-primary |
| `showZoneLabels` (Poor, Fair, Good; single: 0%, 100%) | `showZoneLabels`; tên vùng ở giữa mỗi vùng, cách mép ngoài 6 px |

Chữ giữa: label Text xs (md, xl: Text sm) Medium text-tertiary; giá trị Text xl, Display xs, Display sm Semibold text-primary. Màu vùng fg-error-primary, fg-warning-primary, fg-success-primary, khe 4 px; single chart-1 trên bg-tertiary.

A11y: role="meter", aria-valuetext = giá trị + tên vùng hiện tại; SVG aria-hidden.

## Lên Stable (17/12/2026)

Claude tự duyệt theo A13. Trang so Figma và code (zones, single; có và không vạch mục tiêu; xs md xl): https://claude.ai/artifact/5QhwDw8TZ8oPHYEvQ5NZ74
- Sửa: vạch chỉ giá trị đủ 4 × (nét + 8), viền trắng 2 vẽ phía ngoài (paint-order) như Figma.
- Giữ: tên vùng đặt giữa mỗi vùng (Figma cố định ba vị trí); vạch mục tiêu type single đặt trên cung (Figma lệch ra ngoài, FB-77).
- Khung hẹp hơn 202, 266, 332 thì cung co theo khung, giữ tỉ lệ (22/12/2026).
