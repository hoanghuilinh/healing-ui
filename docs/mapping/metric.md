# Metric: bảng ánh xạ

Claude tự duyệt theo A13 (17/12/2026). Nguồn: Figma Metric 19005:2682, Metric trend 1563:260319; Tremor Metric, Ant Statistic. shadcn không có.

## Metric

| Figma | Code | Ghi chú |
|---|---|---|
| label, value, unit (+ showUnit) | `label`, `value`, `unit` | Có unit thì hiện |
| size xs · sm · md · lg · xl | `size` | Giống: giá trị Text lg, Text xl, Display xs, sm, md; nhãn Text sm, Text md (lg, xl) |
| iconPlacement top · start · end · bottom | `iconPlacement` | Giống |
| showIcon + Featured icon | `icon` (ReactNode hoặc hàm nhận size md, lg) | Khác có lý do: icon tuỳ ý, hàm gợi ý size theo Figma |
| showTrend + Metric trend | `trend` | Thường là `MetricTrend` |
| showSwatch (chart-1) | `swatch` (màu CSS) | Nối với chuỗi biểu đồ bất kỳ |
| showLabelIcon | `labelIcon` | |
| showCount, showHint | `labelAside` | Gộp: phần cuối hàng nhãn |
| showAction | `action` | |
| showExtra + slot extra | `extra` | |
| surface default · on-brand | `surface` | Giống |

## Metric trend

| Figma | Code | Ghi chú |
|---|---|---|
| type arrow · trend · outline · soft | `type` | Giống |
| trend positive · negative · neutral | `trend` | Giống: màu nói tốt, xấu; chữ ẩn "Up", "Down", "No change" theo `direction` |
| direction auto · down · up | `direction` up · down · flat (mặc định theo trend) | Giống: tỉ lệ thoát giảm là tốt nên hướng mũi tên tách khỏi màu. auto là không truyền prop; Figma chỉ vẽ bốn cặp khác mặc định (positive + down, negative + up, neutral + up, neutral + down) (CS-347, 26/12/2026) |
| value, comparison (+ showComparison) | `value`, `comparison` | Có comparison thì hiện |
| surface | `surface` | Giống |

Metric card, Metric item: Blocks (Card + Metric), không thành component.

## Lên Stable (17/12/2026)

Claude tự duyệt theo A13. Trang so Figma và code: Metric (5 cỡ, 4 vị trí icon md và lg) https://claude.ai/artifact/AeDPKKvsV6D3rti6pngrAe; Metric trend (4 kiểu × 3 hướng) https://claude.ai/artifact/QiE7uRV9SC7D6uQ3cBFKNf
- Sửa (Metric trend): chữ số thường như Figma (trước tabular, rộng hơn 4 px); outline viền vẽ phía trong (cao 24, trước 26); outline, soft đệm trái 6 phải 8.
- Metric: khớp, không đổi code.

## Lên Stable (17/12/2026)

Metric trend Stable: đã so cùng Metric (4 kiểu × 3 hướng) https://claude.ai/artifact/QiE7uRV9SC7D6uQ3cBFKNf; dòng bản đồ cập nhật sau.

## Sửa sau Stable (23/12/2026)

- Metric cỡ sm: khoảng icon với thân 10 như Figma (trước 8). Đo lại set gốc 19005:2682: 8, 10, 10, 12, 12.
- Metric trend: thêm `direction`, mặc định không đổi hành vi cũ.

## In ra giấy (29/12/2026, Claude tự duyệt theo A13)

- Là một khối, không bị chia đôi giữa hai tờ giấy (`print:break-inside-avoid`). Quy tắc chung: ui-rules B27.

## Màu icon (30/12/2026, Claude tự duyệt theo A13)

Đọc lại Figma kèm các ô icon đang ẩn, sửa code cho khớp. Bảng chung: ui-rules B31.

- Metric trend: icon có màu riêng, tươi hơn chữ. arrow, trend, outline: `fg-success-secondary`, `fg-error-secondary`, `fg-tertiary`; soft: `fg-success-primary`, `fg-error-primary`, `fg-tertiary`. Trên nền đậm vẫn theo chữ.
