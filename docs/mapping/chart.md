# Chart: bảng ánh xạ (cụm Charts)

Claude tự duyệt theo A13 (22/12/2026, mở rộng 23/12/2026); Linh duyệt thêm thư viện Recharts 22/12/2026. Khung lấy từ shadcn Chart (Base UI, Recharts 3); tên prop theo Tremor và Figma. Trang Chart là trang tổng quan của cụm, mỗi loại biểu đồ có trang riêng.

## Tệp

| Tệp | Vai trò | Recharts |
|---|---|---|
| `chart-base` | Màu, chú thích, khung tooltip, bảng số liệu, mốc trục | Không, chạy ở Server Component |
| `chart-text` (lib) | Chữ có sẵn, cách viết số và ngày. Bar list, Bullet chart, Chart card chỉ cần tệp này nên không cài `chart-base`; `chart-base` xuất lại mọi tên của nó | Không, chạy ở Server Component |
| `chart-labels` | Chữ có sẵn bằng tiếng Việt, tiếng Nhật; tiếng Anh nằm sẵn trong `chart-text` | Không |
| `chart-marks` | Tooltip, phím mũi tên cho biểu đồ dựng bằng HTML, SVG | Không |
| `chart` | API shadcn Chart để tự ghép với Recharts; xuất lại các tên của `chart-base` | Có |
| `cartesian-frame` | Trục, lưới, tooltip, đường mục tiêu của biểu đồ có trục X danh mục | Có |
| `vietnam-map-base` | Khung, đường viền cả nước, hai quần đảo và tên của chúng cho hai bản đồ Việt Nam | Không, chạy ở Server Component |

Recharts chỉ dùng ở area, line, bar, combo, donut, histogram, waterfall, box plot, candlestick. 15 loại còn lại là HTML, SVG thuần: không tải thư viện vẽ, dựng được trong Server Component.

## Biểu đồ

| Figma | Code | Ghi chú |
|---|---|---|
| Area chart 17050:7392 | `AreaChart` | type default, stacked, percent; fill gradient 30% (nhiều chuỗi đè nhau 12%), solid 30%, none; curve |
| Line chart 17050:7631 | `LineChart` | Nét 2, thẳng; điểm 10 viền nền 2 chỉ hiện khi trỏ |
| Bar chart 17050:9018 | `BarChart` | Khe nhóm 10%, khe cột 2, bo 2 ở đầu, chồng nhau hở 1; layout horizontal là cột nằm ngang |
| Combo chart 17050:9987 | `ComboChart` | `lines` chọn chuỗi vẽ đường; axis dual bắt buộc tên hai trục; đường có viền nền 2 để tách khỏi cột |
| Donut chart 1084:114 | `DonutChart` | 120, 160, 200, 240, 280; lỗ 75%; khe 2; nhãn % từ 8% |
| Spark chart 17053:2788 | `SparkChart` | 80 × 32, 112 × 48; không cần "use client" |
| Waterfall chart 17070:3062 | `WaterfallChart` | Tự cộng dồn từ `value`; `total` là cột tổng; đường nối nét đứt border-primary |
| Histogram 17070:3379 | `Histogram` | `data` là dãy số (tự chia khoảng tròn) hoặc khoảng đã chia; nhãn trục ở mép cột |
| Box plot 17070:3706 | `BoxPlot` | Tự tính tứ phân vị; râu tới số xa nhất trong 1,5 IQR; dưới 5 mẫu hiện điểm thật |
| Candlestick chart 17073:3229 | `CandlestickChart` | Tăng thân rỗng, giảm thân đặc; `upColor`, `downColor` đổi theo thị trường; `showVolume` thêm hàng khối lượng (Figma cùng tên, mặc định tắt) |
| Scatter chart 17064:3378 | `ScatterChart` | Điểm 8; có `size` là bubble 8 đến 36, diện tích theo giá trị |
| Heatmap 17065:3162, matrix | `Heatmap` | Hàng × cột; `scale` sequential, diverging |
| Heatmap 17065:3162, calendar | `CalendarHeatmap` | Dữ liệu theo ngày; tự chọn hàng đầu tuần, tên tháng ở tuần có ngày 1. Tên tháng viết như trong một ngày khi dạng đó có chữ và ngắn hơn: tiếng Việt "thg 10", tiếng Anh vẫn "Oct" (28/12/2026) |
| Funnel chart 17065:3240 | `FunnelChart` | layout vertical, horizontal; khung hẹp tự sang horizontal |
| Treemap 17072:2906 | `Treemap` | Thuật toán squarified; categorical nền 24%, sequential ba bậc |
| Sankey chart 17074:2873 | `SankeyChart` | Mọi cột một tỉ lệ; nút lớn lên trên (`sortOrder`) |
| Map chart 17076:2905, world | `WorldMapChart` | Mã nước ISO 3166-1 hai chữ; sequential, diverging |
| Map chart 17076:2905, vietnam | `VietnamMapChart` | Bong bóng theo kinh độ, vĩ độ; luôn có Hoàng Sa, Trường Sa |
| Map chart 17076:2905, vietnam-province | `VietnamProvinceMapChart` | Tô màu 34 tỉnh, thành theo mã; sequential, diverging; luôn có Hoàng Sa, Trường Sa; `VIETNAM_PROVINCES` là danh sách mã và tên |
| Radar chart 1084:7362 | `RadarChart` | Tối đa 3 chuỗi, vùng tô 20%; tên tiêu chí xuống dòng khi hẹp |
| Activity gauge 1078:155 | `ActivityGauge` | 160, 200, 240, 280; mỗi vòng một `max` |
| Bar list 17056:315, Bar list row 17056:448 | `BarList` | Hàng là phần tử của `data`; có `href` là link, có `onValueChange` thì cả hàng là nút |
| Category bar 17055:85 | `CategoryBar` | `marker` là vạch giá trị; số ở ranh giới tự ẩn khi sát nhau |
| Bullet chart 17066:92 | `BulletChart` | role meter; `ranges` tối đa 3 vùng, ba bậc xám |
| Delta bar 17066:125 | `DeltaBar` | `value` có dấu; trang trí (aria-hidden) khi không có `label` |
| Tracker 17056:893 | `Tracker` | Khung hẹp hiện 30, 60, 90 ô gần nhất |
| Chart card 17062:3959 | `ChartCard` | Card lg, dưới 768 như Card sm; đủ 5 state, vùng nội dung giữ chiều cao. Ô chọn kỳ không đủ chỗ cạnh tiêu đề thì xuống dòng riêng; trên điện thoại luôn ở dòng riêng (28/12/2026). Viền nằm trong đệm (khung Figma không tính viền), tiêu đề cách nội dung 20 ở mọi cỡ (30/12/2026) |
| Chart legend 17046:2652, Legend item 17045:2553 | `ChartLegendList` | Mục cao 24, cách 2, xuống dòng thì hai hàng cách 4 (30/12/2026); swatch square, line, dot, thêm dashed; `onToggle` thành button aria-pressed; showSlider là `scrollButtons` (biểu đồ dựng sẵn: `scrollLegend`) |
| Chart marker 8100:193259 | tooltip, cursor, activeDot | Vạch 1 border-primary; cột dùng nền bg-tertiary |

## Thuộc tính

| Figma | Code | Ghi chú |
|---|---|---|
| showLegend, showXAxis, showYAxis, showGridLines, showTooltip, showDataLabels | cùng tên | showTooltip mặc định bật trong code (Figma tắt vì là ảnh tĩnh) |
| showAxisLabels | `xAxisLabel`, `yAxisLabel` | Có chữ là hiện; Scatter chart bắt buộc có tên hai trục nên còn giữ `showAxisLabels` |
| showReferenceLine | `referenceLine` | value, label (mặc định Target) |
| showAnnotation | `annotation` | at, label |
| showForecast | `forecast` | from, label, band (cận dưới, cận trên) |
| showComparison | `comparison` | key, label; nét đứt 4 4 chart-neutral |
| highlightSeries | `highlight` | Khoá chuỗi; chuỗi khác còn 30% |
| showPattern | `pattern` | Sọc 45° ở chuỗi thứ hai, tư |
| breakpoint desktop, mobile | theo bề rộng khung (480) | Cao 262 và 222 (vùng vẽ 240, 200), trong Chart card trên điện thoại 190 (biến `--chart-height-small`, 30/12/2026); hẹp thì trục X chỉ đầu và cuối |
| (không có) | `label` | Bắt buộc: tên đọc của biểu đồ và tên của bảng số liệu ẩn |
| (không có) | `locale`, `labels` | Cách viết số, ngày và mọi chữ có sẵn. Biểu đồ client theo LabelsProvider (nhóm `chart`); biểu đồ chạy được ở server thì truyền thẳng, bộ chữ tiếng Việt, tiếng Nhật ở `chart-labels` |

## Màu

Kiểm bằng máy (OKLab, mô phỏng mù màu): chart-1 đến chart-8 brand mặc định, chế độ sáng đạt độ sáng, độ đậm, tách màu mù màu (thấp nhất 12,9), tương phản 3:1. Chế độ tối đạt tách màu (10,6) và tương phản, riêng độ sáng cao hơn dải khuyến nghị ở 6 màu (rực hơn trên nền tối). Giữ token của Figma, không đổi.

Thang chart-seq đảo chiều ở chế độ tối (số lớn sáng hơn), nên tài liệu ghi "màu càng nổi trên nền, số càng lớn", không ghi "càng đậm".

## Quyết định

- Mốc trục tự tính (bước 1, 2, 2.5, 5) thay vì để Recharts chọn: Recharts cho mốc như 950, 1.900, 2.850.
- Hai trục: trục phải cùng số khoảng với trục trái để trùng đường lưới. Tài liệu khuyên ưu tiên hai biểu đồ riêng.
- `animate` mặc định tắt: dashboard cập nhật liên tục không nên vẽ lại từ đầu.
- Mỗi loại một tệp, một trang (23/12/2026): cài đúng loại cần dùng, tìm "biểu đồ phễu" tới thẳng trang Funnel chart. Bỏ mục `cartesian-chart` gộp bốn loại; người đã cài giữ nguyên tệp của mình.
- Bàn phím: cả biểu đồ là một điểm dừng Tab, phím mũi tên đi qua từng điểm hoặc từng hình. Biểu đồ nhiều ô (heatmap, tracker, bản đồ) không thành hàng trăm điểm dừng. Esc đóng tooltip cả khi chỉ rê chuột (WCAG 1.4.13); biểu đồ nằm trong Dialog thì Esc lần sau mới đóng Dialog.
- Mọi biểu đồ kèm bảng số liệu cho trình đọc màn hình, trừ loại tự đọc được bằng chữ: Bar list (danh sách), Bullet chart (role meter), Delta bar và Spark chart (đứng cạnh con số).
- Số âm, số có dấu dùng "−" (U+2212), rộng bằng "+" nên cột số thẳng hàng.
- Bản đồ thế giới lấy đường viền từ Natural Earth 1:110m (phạm vi công cộng), theo ranh giới thực tế nên không dùng để nói về chủ quyền; sản phẩm ở Việt Nam dùng `VietnamMapChart`.
- Bản đồ 34 tỉnh, thành (25/12/2026) là component riêng, dữ liệu riêng (23 KB): app chỉ tải bản đồ mình dùng. Khoá là mã đơn vị hành chính (Quyết định 19/2025/QĐ-TTg), không phải tên, vì tên có nhiều cách viết; nhận cả số (1 là "01"). Mã không có trong danh mục (mã tỉnh cũ) không vẽ được nhưng vẫn nằm trong bảng số liệu ẩn, để thấy là còn sót.
- Ranh giới hai bản đồ Việt Nam lấy từ [COD-AB Việt Nam](https://data.humdata.org/dataset/cod-ab-vnm) (Cục Đo đạc, Bản đồ và Thông tin địa lý Việt Nam; FAO và OCHA phát hành, CC BY 3.0 IGO). Đã loại: Natural Earth (Lai Châu nhỏ hơn thật 35%, Côn Đảo nằm trong Sóc Trăng), GADM (giấy phép không cho dùng thương mại), geoBoundaries (số liệu 2008), OpenStreetMap (ODbL lan sang dữ liệu của app). Giấy phép buộc ghi nguồn, nên mẫu nào có bản đồ cũng có dòng ghi nguồn ở chân thẻ.
- `scripts/vietnam-map-build.mjs` sinh hai tệp dữ liệu: giản lược 0,1 px² nên cả nước 7,7 KB; đảo nhỏ đứng riêng (Lý Sơn, Phú Quý, Bạch Long Vĩ…) vẽ thành chấm để không mất; quần đảo Thổ Chu trong nguồn lệch 28 km về phía tây nên đặt lại theo điểm A1 của đường cơ sở. `tests/vietnam-map.spec.ts` kiểm 63 tỉnh, thành cũ và 15 đảo rơi đúng tỉnh, thành mới.
- Hoàng Sa thuộc Đà Nẵng, Trường Sa thuộc Khánh Hòa: cùng màu, cùng tooltip, cùng sáng khi trỏ hoặc đi bằng phím, vùng trỏ rộng hơn hình. Tên hai quần đảo luôn hiện, không có prop để tắt.
- Tỉnh không có số liệu có màu riêng, vẫn trỏ được để biết tên, đứng cuối thứ tự phím và ghi "No data" trong bảng: số 0 và thiếu số là hai chuyện khác nhau.
- Tô màu theo vùng cần tỉ lệ (trên 1.000 dân, phần trăm), không phải tổng: tổng chỉ vẽ lại dân số. Mẫu trong tài liệu dùng tỉ lệ; tổng thì dùng bong bóng.
- Đường kính bong bóng làm tròn về px nguyên: đường kính lẻ bị trình duyệt làm tròn khác nhau theo hai chiều, bong bóng thành bầu dục.
- Khối lượng của Candlestick (25/12/2026): bật bằng `showVolume`, mặc định tắt vì không phải bảng giá nào cũng cần. Hàng riêng cao 72 px dưới vùng giá, cùng trục X và tooltip, có thang đo riêng: giá và khối lượng khác đơn vị nên không vẽ chồng hai thang lên nhau. Vùng giá giữ nguyên chiều cao. Màu trung tính vì khối lượng không có chiều. Phiên thiếu số liệu ghi "No data", không ghi 0.
- Chiều cao mặc định nằm ở biến `--chart-height` (25/12/2026): nơi dùng đặt một class như `h-80` là thay được ở mọi bề rộng khung. Trước đây viết thành hai class, nên khung rộng vẫn cao 262.
- Không làm: biểu đồ 3D, đồng hồ kim, biểu đồ bong bóng xếp khối. Đồng hồ một chỉ số là [Meter](meter.md), kế hoạch theo thời gian là Gantt chart.

## Lên Stable

- 22/12/2026: so ảnh Area, Donut, Chart card (5 trạng thái) với trang docs, khớp màu, chú thích, trục. Nhãn đường mục tiêu chuyển sang đầu trục để không đè điểm cuối.
- 23/12/2026: 17 set còn lại so ảnh Figma và trang docs ở chế độ sáng, tối, khung rộng và hẹp. Mười chỗ Figma sai hoặc thiếu đã sửa ở CS-333 (FB-139 đến FB-148).

## Chữ dài trên biểu đồ (25/12/2026, Claude tự duyệt theo A13)

- Tên danh mục dài hơn ô: ô từ 72 px thì hai dòng rồi dấu ba chấm; hẹp hơn thì bớt nhãn, khung dưới 480 px chỉ giữ nhãn đầu và cuối, mỗi nhãn nhiều nhất nửa vùng vẽ. Ngày tháng chỉ là quá nhiều thì vẫn bớt nhãn như cũ.
- Nhãn của điểm đang trỏ ẩn các nhãn trục nó che lên, và dời vào trong khi ở sát mép.
- Chữ giữa vòng Donut, Activity gauge nằm trong lòng vòng, dài thì xuống dòng rồi có dấu ba chấm. Tiêu đề trục dọc dài hơn vùng vẽ thì có dấu ba chấm.
- Tên đầy đủ luôn có trong tooltip và bảng dữ liệu ẩn. Treemap, Funnel, Sankey: ô quá nhỏ thì không vẽ tên.
- Recharts đo chữ ở ngoài biểu đồ nên class không tới: cỡ chữ và màu phải đặt bằng `style`, `fill`.

## Dữ liệu trống hoặc chỉ một phần tử (26/12/2026, Claude tự duyệt theo A13)

- Chưa có dữ liệu thì dùng Chart card `state="empty"`. Có ít dữ liệu thì chính biểu đồ phải vẽ cho đúng nghĩa, theo các dòng dưới.
- Line, Area, Combo: điểm mà hai bên đều thiếu số hiện bằng chấm đặc 6 px cùng màu chuỗi. Recharts chỉ vẽ chấm khi cả chuỗi có đúng một điểm, nên điểm lẻ ở giữa từng biến mất. Spark chart một giá trị cũng là một chấm.
- Mốc trục: số liệu toàn số nguyên thì mốc nguyên (không có 2,5 đơn hàng), toàn số 0 thì trục từ 0 đến 1. Trục không có 0 (Scatter, Box plot, Candlestick): mọi giá trị bằng nhau thì giá trị nằm giữa trục.
- Radar: tiêu chí thiếu số thì hình hở ở đó, không kéo về tâm (tâm đọc thành 0). Một, hai tiêu chí, hoặc hai bên đều thiếu số thì chấm luôn hiện vì không có nét nào.
- Donut: chỉ một phần có số thì vòng liền, không khe; tổng 0 thì còn vòng trống màu trung tính. Category bar, Bullet: còn rãnh trống; mục bằng 0 không chiếm chỗ.
- Calendar heatmap: ít hơn bốn tuần thì khung giữ bề rộng tối thiểu để tên tháng không bị cắt.

## In ra giấy (29/12/2026, Claude tự duyệt theo A13)

Trình duyệt không chạy lại JavaScript lúc dàn trang in nên Recharts giữ bề rộng của màn hình: hình tràn khỏi giấy hoặc bị cắt. `ChartContainer` cho khung của Recharts `print:w-full`, `print:h-auto`, hình co theo `viewBox`. Biểu đồ, Chart card không bị chia đôi giữa hai tờ. Chú thích cuộn ngang (Chart legend row) xuống dòng, hai nút cuộn không in. Biểu đồ đứng cạnh nhau trên màn hình thì in ra to hơn, vì giấy A4 dọc dùng bố cục điện thoại: chấp nhận.
- Biểu đồ và chú thích nằm trong một `figure` không bị chia đôi.
