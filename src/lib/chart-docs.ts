import type { ComparisonItem } from "@/components/ComparisonList"

// Phần dùng chung của các trang trong cụm Charts: câu "dùng khi" (trang Chart và mục So sánh của từng trang),
// các dòng API giống nhau. Sửa ở đây thì mọi trang cùng đổi.

/** Biểu đồ nào trả lời câu hỏi gì. Slug trùng bảng mapping. */
export const CHART_GUIDE = [
  {
    id: "trend",
    title: "Thay đổi theo thời gian",
    charts: {
      "line-chart":
        "so xu hướng của một đến vài chuỗi, đường nào cao hơn, đổi lúc nào.",
      "area-chart":
        "xu hướng có nhấn vào độ lớn, hoặc phần cộng dồn của vài chuỗi.",
      "combo-chart":
        "một chỉ số dạng cột và một chỉ số dạng đường trên cùng trục thời gian.",
      "candlestick-chart": "giá mở, cao, thấp, đóng của từng phiên giao dịch.",
      "spark-chart":
        "xu hướng nhỏ không trục, đặt cạnh con số trong bảng hoặc thẻ.",
      tracker: "trạng thái tốt, lỗi của từng ngày hoặc từng lần chạy.",
    },
  },
  {
    id: "compare",
    title: "So sánh, xếp hạng",
    charts: {
      "bar-chart": "so độ lớn giữa các danh mục hoặc các kỳ.",
      "bar-list": "danh sách xếp hạng có tên dài, bấm vào từng hàng được.",
      "bullet-chart":
        "một chỉ số so với mục tiêu và vùng đánh giá, gọn trong một hàng.",
      "delta-bar": "mức tăng giảm quanh mốc 0, đặt cạnh con số có dấu.",
      "radar-chart":
        "so một đến ba đối tượng theo nhiều tiêu chí cùng thang điểm.",
      "activity-gauge": "vài chỉ số đã đi được bao nhiêu phần tới mục tiêu.",
    },
  },
  {
    id: "part",
    title: "Tỉ trọng trong một tổng",
    charts: {
      "donut-chart": "tối đa 7 phần của một tổng.",
      treemap:
        "nhiều phần hơn Donut chart, hoặc phần lớn phần nhỏ chênh nhau nhiều.",
      "category-bar": "tỉ trọng hoặc thang điểm gọn trong một thanh.",
      "waterfall-chart": "từng khoản tăng, giảm đưa số đầu kỳ tới số cuối kỳ.",
    },
  },
  {
    id: "spread",
    title: "Phân bố, tương quan",
    charts: {
      histogram: "một chỉ số phân bố thế nào: đa số nằm ở khoảng nào.",
      "box-plot":
        "so phân bố giữa các nhóm bằng trung vị, tứ phân vị, ngoại lai.",
      "scatter-chart":
        "hai chỉ số có liên quan nhau không; thêm chỉ số thứ ba thành bong bóng.",
      heatmap:
        "độ lớn theo hai chiều (giờ và ngày) hoặc theo từng ngày trong năm.",
    },
  },
  {
    id: "flow",
    title: "Dòng chảy, hành trình",
    charts: {
      "funnel-chart": "số người còn lại qua từng bước theo một đường duy nhất.",
      "sankey-chart": "dòng chảy tách và gộp giữa nhiều bước.",
    },
  },
  {
    id: "place",
    title: "Địa lý",
    charts: {
      "map-chart":
        "số liệu theo nước, theo tỉnh, thành hoặc theo địa điểm ở Việt Nam.",
    },
  },
] as const satisfies readonly {
  id: string
  title: string
  charts: Record<string, string>
}[]

type KeysOf<T> = T extends unknown ? keyof T : never
export type ChartSlug = KeysOf<(typeof CHART_GUIDE)[number]["charts"]> & string

const USES: Partial<Record<string, string>> = Object.assign(
  {},
  ...CHART_GUIDE.map((group) => group.charts)
)

/** Dòng của mục So sánh, câu "dùng khi" lấy từ CHART_GUIDE. */
export const chartCompare = (
  ...slugs: readonly ChartSlug[]
): readonly ComparisonItem[] =>
  slugs.map((slug) => [slug, USES[slug] ?? ""] as const)

type Row = readonly [string, string, string]

export const LABEL_ROW: Row = [
  "label",
  "tên biểu đồ cho trình đọc màn hình, nên nêu ý chính (bắt buộc)",
  "",
]

const FORMATTER_ROW: Row = [
  "valueFormatter",
  "đổi số thành chữ ở mọi nơi trong biểu đồ, ví dụ thêm đơn vị",
  "1,234",
]

/** Ngôn ngữ của biểu đồ client: theo LabelsProvider. */
export const TEXT_ROWS: readonly Row[] = [
  FORMATTER_ROW,
  [
    "locale",
    "ngôn ngữ của số, phần trăm, ngày có sẵn",
    "theo LabelsProvider, rồi en-US",
  ],
  [
    "labels",
    "đổi chữ có sẵn chỉ cho biểu đồ này",
    "theo LabelsProvider, rồi tiếng Anh",
  ],
]

/** Ngôn ngữ của biểu đồ chạy được trong Server Component: không đọc được LabelsProvider nên truyền thẳng. */
export const SERVER_TEXT_ROWS: readonly Row[] = [
  FORMATTER_ROW,
  [
    "locale",
    "ngôn ngữ của số, phần trăm, ngày có sẵn; chạy ở server nên truyền thẳng, không theo LabelsProvider",
    '"en-US"',
  ],
  [
    "labels",
    "đổi chữ có sẵn; bộ tiếng Việt, tiếng Nhật: CHART_LABELS_VI, CHART_LABELS_JA ở chart-labels",
    "tiếng Anh",
  ],
]

/** Biểu đồ có trục X, Y dựng trên Recharts. */
export const AXIS_ROWS: readonly Row[] = [
  ["showXAxis · showYAxis · showGridLines", "hiện trục, đường lưới", "true"],
  ["showTooltip", "tooltip khi trỏ, chạm hoặc dùng phím mũi tên", "true"],
  ["xAxisLabel · yAxisLabel", "tên trục", ""],
  ["yAxisWidth", "bề rộng cột nhãn trục Y, tăng khi số dài", "56"],
  [
    "chartClassName",
    "lớp của vùng vẽ, thường để đổi chiều cao, ví dụ h-80",
    "cao 262, khung dưới 480 px cao 222",
  ],
]

/** Biểu đồ nhiều chuỗi theo danh mục: Area, Line, Bar, Combo. */
export const SERIES_ROWS: readonly Row[] = [
  LABEL_ROW,
  ["data · index", "mảng dữ liệu · khoá của trục danh mục (bắt buộc)", ""],
  [
    "config",
    "mỗi khoá một chuỗi: label, color hoặc theme; thứ tự khoá là thứ tự màu chart-1 đến chart-8 (bắt buộc)",
    "",
  ],
  ...TEXT_ROWS,
  ["showLegend", "hiện chú thích", "bật khi có từ 2 chuỗi"],
  ["interactiveLegend", "mục chú thích là nút bật, tắt chuỗi", "false"],
  [
    "scrollLegend",
    "nhiều chuỗi: chú thích giữ một hàng, cuộn ngang bằng hai nút",
    "false",
  ],
  ...AXIS_ROWS,
  ["referenceLine", "đường mục tiêu nét đứt: value, label", ""],
  ["annotation", "mốc sự kiện: at, label", ""],
  ["highlight", "khoá chuỗi làm nổi, chuỗi khác mờ 30%", ""],
  [
    "showDataLabels",
    "số trên cột cao nhất của mỗi nhóm, hoặc tên chuỗi ở cuối đường",
    "false",
  ],
  ["animate", "chuyển động lúc vẽ", "false"],
]
