# Chart: bảng ánh xạ

Claude tự duyệt theo A13 (22/12/2026); Linh duyệt thêm thư viện Recharts cùng ngày. Khung lấy từ shadcn Chart (Base UI, Recharts 3); tên prop theo Tremor và Figma.

| Figma | Code | Ghi chú |
|---|---|---|
| Area chart 17050:7392 | `AreaChart` | type default, stacked, percent; fill gradient 30% (nhiều chuỗi đè nhau 12%), solid 30%, none; curve |
| Line chart 17050:7631 | `LineChart` | Nét 2, thẳng; điểm 10 viền nền 2 chỉ hiện khi trỏ |
| Bar chart 17050:9018 | `BarChart` | Khe nhóm 10%, khe cột 2, bo 2 ở đầu, chồng nhau hở 1; layout horizontal là cột nằm ngang |
| Combo chart 17050:9987 | `ComboChart` | `lines` chọn chuỗi vẽ đường; axis dual bắt buộc tên hai trục; đường có viền nền 2 để tách khỏi cột |
| Donut chart 1084:114 | `DonutChart` | 120, 160, 200, 240, 280; lỗ 75%; khe 2; nhãn % từ 8% |
| Spark chart 17053:2788 | `SparkChart` | SVG thuần, không Recharts, chạy được ở Server Component; 80 × 32, 112 × 48 |
| Chart card 17062:3959 | `ChartCard` | Card lg, dưới 768 như Card sm; đủ 5 state, vùng nội dung giữ chiều cao |
| Chart legend 17046:2652, Legend item 17045:2553 | `ChartLegendList` | Mục cao 24, cách 2; swatch square, line, dot, thêm dashed; `onToggle` thành button aria-pressed |
| Chart marker 8100:193259 | tooltip, cursor, activeDot | Vạch 1 border-primary; cột dùng nền bg-tertiary |
| showLegend, showXAxis, showYAxis, showGridLines, showTooltip, showDataLabels | cùng tên | showTooltip mặc định bật trong code (Figma tắt vì là ảnh tĩnh) |
| showAxisLabels | `xAxisLabel`, `yAxisLabel` | Có chữ là hiện |
| showReferenceLine | `referenceLine` | value, label (mặc định Target) |
| showAnnotation | `annotation` | at, label |
| showForecast | `forecast` | from, label, band (cận dưới, cận trên) |
| showComparison | `comparison` | key, label; nét đứt 4 4 chart-neutral |
| highlightSeries | `highlight` | Khoá chuỗi; chuỗi khác còn 30% |
| showPattern | `pattern` | Sọc 45° ở chuỗi thứ hai, tư |
| breakpoint desktop, mobile | theo bề rộng khung (480) | Cao 262 và 222 (vùng vẽ 240, 200); hẹp thì trục X chỉ đầu và cuối |

## Màu

Kiểm bằng máy (OKLab, mô phỏng mù màu): chart-1 đến chart-8 brand mặc định, chế độ sáng đạt độ sáng, độ đậm, tách màu mù màu (thấp nhất 12,9), tương phản 3:1. Chế độ tối đạt tách màu (10,6) và tương phản, riêng độ sáng cao hơn dải khuyến nghị ở 6 màu (rực hơn trên nền tối). Giữ token của Figma, không đổi.

## Quyết định

- Mốc trục tự tính (bước 1, 2, 2.5, 5) thay vì để Recharts chọn: Recharts cho mốc như 950, 1.900, 2.850.
- Hai trục: trục phải cùng số khoảng với trục trái để trùng đường lưới. Tài liệu khuyên ưu tiên hai biểu đồ riêng.
- `animate` mặc định tắt: dashboard cập nhật liên tục không nên vẽ lại từ đầu.

## Lên Stable (22/12/2026)

So ảnh Area, Donut, Chart card (5 trạng thái) với trang docs: khớp màu, chú thích, trục. Nhãn đường mục tiêu chuyển sang đầu trục để không đè điểm cuối.
