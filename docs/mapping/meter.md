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

## Thanh ngang (24/12/2026, Claude tự duyệt theo A13)

Vấn đề: ô "Storage used" của app-shell-01, cột "License use" của data-table-03 và khung chi tiết của Context vẽ bằng Progress, nên trình đọc báo "progress bar" (một việc đang chạy tới 100%). APG, HTML và Base UI đều tách: số đo lên xuống được trong một thang là meter. Set Progress của Figma vẽ cả hai loại bằng một hình.

| Lựa chọn | Vì sao |
|---|---|
| `Meter shape="bar"` thay vì `<Progress role="meter">` | Có sẵn vùng ngưỡng, tên vùng, vạch mục tiêu; người dùng tìm "hạn mức" thì tới đúng component |
| Hình lấy từ Progress 1085:57382: rãnh bg-tertiary 4 (sm, chữ Text xs) · 8 (md, chữ Text sm), phần trăm text-secondary, tên text-primary, cách 8 (top), 12 (right) | Đổi từ Progress sang Meter không đổi pixel nào của hai block |
| `labelPosition` top (mặc định) · right · none | Progress mặc định none; số đo thì tên và con số quan trọng hơn hình, nên mặc định hiện |
| Có `zones`: cả đoạn tô mang màu vùng hiện tại, tên vùng cạnh giá trị (Text tertiary) | Nhiều đoạn màu cùng lúc là Category bar; ở đây chỉ cần biết đang ở mức nào, và nói được bằng chữ |
| Không truyền `zones`: một màu chart-1 | chart-1 trùng fg-brand-primary, bằng tone brand của Progress |
| `target`: vạch 2, cao hơn rãnh 4 mỗi phía, fg-primary, bo tròn | Cùng ý với cung (nét + 10) |
| `showMarker` chỉ cho cung | Đầu đoạn tô đã chỉ giá trị |

- `aria-valuetext`: "39 of 50, Running low". Số tự định dạng dừng ở max (Base UI kẹp giá trị); dùng quá hạn mức thì viết phần vượt bằng `valueText`.
- labelPosition right, none: tên vùng không hiện, nên câu hoặc tiêu đề cột bên cạnh phải nói bằng chữ (WCAG 1.4.1).
- Tương phản cao: rãnh có viền, đoạn tô giữ màu vùng (màu là dữ liệu). Viết từ phải sang trái: đầy từ bên phải.
- Test đo rãnh, đoạn tô, vạch mục tiêu, màu theo vùng, chữ đọc, phải sang trái, tương phản cao (11 phép phá đều bị bắt).
- Nơi đã chuyển: app-shell-01, data-table-03, công thức Context, bản xem trước của trang Create. metric-card-04 (tiến độ tới mục tiêu tháng) giữ Progress.

## Dữ liệu trống hoặc chỉ một phần tử (26/12/2026, Claude tự duyệt theo A13)

- Vùng mặc định tính theo phần trăm của thang (40, 70, 100%). Trước đây là số 40, 70, 100 cố định, nên `max={10}` thì cả cung thành một màu.
- Vùng cuối chưa tới `max` thì phần còn lại là rãnh trống. Vùng không có bề rộng thì không ghi tên, tên không đè lên nhau.
