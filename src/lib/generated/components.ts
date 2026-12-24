// File sinh ra bởi scripts/mapping-build.ts từ docs/mapping/component-mapping.md. Không sửa tay: sửa bảng rồi chạy pnpm mapping:build.

export type ComponentEntry = {
  name: string
  slug: string
  aliases: readonly string[]
  /** Từ khoá theo việc (mục 16 của bảng), chỉ cho search. */
  keywords: readonly string[]
  category: string
  group: "components" | "charts" | "ai"
  /** Có trang docs (src/app/docs/components/<slug>). Không có thì sidebar ghi "Coming soon". */
  hasPage: boolean
}

export const COMPONENTS: readonly ComponentEntry[] = [
  {
    "name": "Accordion",
    "slug": "accordion",
    "aliases": [],
    "keywords": [
      "câu hỏi thường gặp",
      "faq",
      "mở rộng nhiều mục"
    ],
    "category": "Layout",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Activity gauge",
    "slug": "activity-gauge",
    "aliases": [
      "Radial chart",
      "Progress rings"
    ],
    "keywords": [
      "vòng tiến độ",
      "vòng hoạt động",
      "mục tiêu ngày",
      "activity rings"
    ],
    "category": "Charts",
    "group": "charts",
    "hasPage": true
  },
  {
    "name": "Alert",
    "slug": "alert",
    "aliases": [
      "Callout",
      "Inline message"
    ],
    "keywords": [
      "thông báo trong trang",
      "cảnh báo",
      "lỗi form"
    ],
    "category": "Feedback",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Alert dialog",
    "slug": "alert-dialog",
    "aliases": [
      "Confirm dialog",
      "Status modal",
      "Alert Dialog"
    ],
    "keywords": [
      "xác nhận xoá",
      "xác nhận",
      "hỏi lại",
      "confirm delete"
    ],
    "category": "Overlays",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "App bar",
    "slug": "app-bar",
    "aliases": [
      "Navigation bar",
      "Top app bar",
      "Header mobile"
    ],
    "keywords": [
      "top app bar",
      "header Android",
      "thanh đầu màn hình iOS"
    ],
    "category": "Navigation",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Area chart",
    "slug": "area-chart",
    "aliases": [],
    "keywords": [
      "biểu đồ vùng",
      "biểu đồ miền",
      "xu hướng"
    ],
    "category": "Charts",
    "group": "charts",
    "hasPage": true
  },
  {
    "name": "Aspect ratio",
    "slug": "aspect-ratio",
    "aliases": [
      "Image ratio",
      "Aspect Ratio"
    ],
    "keywords": [
      "tỉ lệ khung hình",
      "16:9",
      "khung ảnh",
      "ảnh vuông"
    ],
    "category": "Media",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Assistant message",
    "slug": "assistant-message",
    "aliases": [
      "AI message"
    ],
    "keywords": [
      "AI chat bubble",
      "chat turn",
      "assistant response",
      "prompt bubble",
      "conversation message"
    ],
    "category": "AI Elements",
    "group": "ai",
    "hasPage": true
  },
  {
    "name": "Attachment",
    "slug": "attachment",
    "aliases": [
      "File chip",
      "Prompt attachment"
    ],
    "keywords": [
      "attachment chip",
      "file chip",
      "prompt attachment",
      "tệp đính kèm",
      "đính kèm file"
    ],
    "category": "AI Elements",
    "group": "ai",
    "hasPage": true
  },
  {
    "name": "Audio player",
    "slug": "audio-player",
    "aliases": [],
    "keywords": [
      "phát âm thanh",
      "tin nhắn thoại",
      "podcast",
      "dạng sóng"
    ],
    "category": "Media",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Avatar",
    "slug": "avatar",
    "aliases": [],
    "keywords": [
      "ảnh đại diện",
      "profile picture"
    ],
    "category": "Data display",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Avatar group",
    "slug": "avatar-group",
    "aliases": [],
    "keywords": [
      "thành viên",
      "người tham gia",
      "người xem",
      "stacked avatars"
    ],
    "category": "Data display",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Badge",
    "slug": "badge",
    "aliases": [
      "Tag",
      "Label",
      "Pill"
    ],
    "keywords": [
      "nhãn",
      "trạng thái ngắn",
      "label nhỏ"
    ],
    "category": "Data display",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Badge duo",
    "slug": "badge-duo",
    "aliases": [
      "Split badge",
      "Shield"
    ],
    "keywords": [
      "nhãn và giá trị",
      "phiên bản",
      "độ phủ",
      "coverage",
      "version"
    ],
    "category": "Data display",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Badge group",
    "slug": "badge-group",
    "aliases": [
      "Announcement",
      "Pill link"
    ],
    "keywords": [
      "thông báo tính năng mới",
      "what's new",
      "cập nhật mới"
    ],
    "category": "Data display",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Bar chart",
    "slug": "bar-chart",
    "aliases": [
      "Column chart"
    ],
    "keywords": [
      "biểu đồ cột",
      "biểu đồ thanh",
      "column chart"
    ],
    "category": "Charts",
    "group": "charts",
    "hasPage": true
  },
  {
    "name": "Bar list",
    "slug": "bar-list",
    "aliases": [
      "Ranked list"
    ],
    "keywords": [
      "danh sách xếp hạng",
      "trang xem nhiều nhất",
      "nguồn truy cập",
      "top sources"
    ],
    "category": "Charts",
    "group": "charts",
    "hasPage": true
  },
  {
    "name": "Box plot",
    "slug": "box-plot",
    "aliases": [
      "Box and whisker plot"
    ],
    "keywords": [
      "biểu đồ hộp",
      "trung vị",
      "tứ phân vị",
      "ngoại lai"
    ],
    "category": "Charts",
    "group": "charts",
    "hasPage": true
  },
  {
    "name": "Breadcrumb",
    "slug": "breadcrumb",
    "aliases": [
      "Breadcrumbs"
    ],
    "keywords": [
      "đường dẫn trang",
      "đang ở đâu"
    ],
    "category": "Navigation",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Bubble",
    "slug": "bubble",
    "aliases": [
      "Message bubble"
    ],
    "keywords": [
      "chat bubble",
      "message bubble",
      "iMessage bubble",
      "tapback",
      "chat bubble group",
      "message cluster",
      "conversation thread"
    ],
    "category": "Data display",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Bullet chart",
    "slug": "bullet-chart",
    "aliases": [],
    "keywords": [
      "so với mục tiêu",
      "thực tế và kế hoạch",
      "vùng đánh giá",
      "target"
    ],
    "category": "Charts",
    "group": "charts",
    "hasPage": true
  },
  {
    "name": "Button",
    "slug": "button",
    "aliases": [],
    "keywords": [
      "nút",
      "gửi",
      "lưu",
      "submit",
      "call to action"
    ],
    "category": "Actions",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Button group",
    "slug": "button-group",
    "aliases": [
      "Button Group"
    ],
    "keywords": [
      "nhóm nút",
      "nút liền nhau",
      "nút tăng giảm số lượng",
      "phân trang",
      "thao tác copy edit share"
    ],
    "category": "Actions",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Button utility",
    "slug": "button-utility",
    "aliases": [
      "Toolbar button"
    ],
    "keywords": [
      "nút công cụ",
      "thanh công cụ",
      "nút sao chép",
      "toolbar button",
      "nút icon nhỏ"
    ],
    "category": "Actions",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Calendar",
    "slug": "calendar",
    "aliases": [
      "Date grid"
    ],
    "keywords": [
      "chọn ngày",
      "lịch tháng"
    ],
    "category": "Forms",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Candlestick chart",
    "slug": "candlestick-chart",
    "aliases": [
      "OHLC chart",
      "Stock chart"
    ],
    "keywords": [
      "biểu đồ nến",
      "giá cổ phiếu",
      "chứng khoán",
      "tỉ giá"
    ],
    "category": "Charts",
    "group": "charts",
    "hasPage": true
  },
  {
    "name": "Card",
    "slug": "card",
    "aliases": [
      "Panel",
      "Tile"
    ],
    "keywords": [
      "thẻ",
      "khối nội dung"
    ],
    "category": "Layout",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Carousel",
    "slug": "carousel",
    "aliases": [
      "Slider (ảnh)"
    ],
    "keywords": [
      "trình chiếu ảnh",
      "slider ảnh",
      "slideshow"
    ],
    "category": "Media",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Category bar",
    "slug": "category-bar",
    "aliases": [],
    "keywords": [
      "thanh phân đoạn",
      "phân bổ ngân sách",
      "dung lượng lưu trữ",
      "thang điểm"
    ],
    "category": "Charts",
    "group": "charts",
    "hasPage": true
  },
  {
    "name": "Chain of thought",
    "slug": "chain-of-thought",
    "aliases": [],
    "keywords": [],
    "category": "AI Elements",
    "group": "ai",
    "hasPage": true
  },
  {
    "name": "Chart",
    "slug": "chart",
    "aliases": [],
    "keywords": [
      "biểu đồ",
      "đồ thị",
      "thống kê",
      "dashboard",
      "graph"
    ],
    "category": "Charts",
    "group": "charts",
    "hasPage": true
  },
  {
    "name": "Chart card",
    "slug": "chart-card",
    "aliases": [],
    "keywords": [
      "thẻ biểu đồ",
      "khung biểu đồ",
      "thẻ dashboard",
      "trạng thái tải biểu đồ"
    ],
    "category": "Charts",
    "group": "charts",
    "hasPage": true
  },
  {
    "name": "Chat",
    "slug": "chat",
    "aliases": [],
    "keywords": [],
    "category": "AI Elements",
    "group": "ai",
    "hasPage": true
  },
  {
    "name": "Checkbox",
    "slug": "checkbox",
    "aliases": [],
    "keywords": [
      "đánh dấu",
      "đồng ý điều khoản",
      "chọn nhiều"
    ],
    "category": "Forms",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Checkbox group",
    "slug": "checkbox-group",
    "aliases": [],
    "keywords": [
      "chọn nhiều",
      "danh sách checkbox",
      "đánh dấu nhiều mục",
      "multi select"
    ],
    "category": "Forms",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Checkpoint",
    "slug": "checkpoint",
    "aliases": [],
    "keywords": [],
    "category": "AI Elements",
    "group": "ai",
    "hasPage": true
  },
  {
    "name": "Chip",
    "slug": "chip",
    "aliases": [
      "Filter chip",
      "Choice chip"
    ],
    "keywords": [
      "lọc nhanh",
      "bộ lọc",
      "chọn nhanh",
      "filter"
    ],
    "category": "Forms",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Choice card",
    "slug": "choice-card",
    "aliases": [
      "Checkbox card",
      "Radio card",
      "Switch card",
      "Selectable card"
    ],
    "keywords": [
      "integration switch",
      "settings card",
      "toggle card",
      "thẻ chọn",
      "chọn gói",
      "chọn phương án có mô tả",
      "plan picker"
    ],
    "category": "Forms",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Close button",
    "slug": "close-button",
    "aliases": [],
    "keywords": [
      "nút đóng",
      "nút X",
      "đóng hộp thoại",
      "dismiss"
    ],
    "category": "Actions",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Code block",
    "slug": "code-block",
    "aliases": [
      "Code snippet",
      "Code Block"
    ],
    "keywords": [
      "đoạn mã",
      "hiển thị code",
      "copy code"
    ],
    "category": "Data display",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Collapsible",
    "slug": "collapsible",
    "aliases": [
      "Disclosure"
    ],
    "keywords": [],
    "category": "Layout",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Color picker",
    "slug": "color-picker",
    "aliases": [],
    "keywords": [
      "chọn màu",
      "bảng màu",
      "mã màu hex",
      "eyedropper"
    ],
    "category": "Forms",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Color swatch group",
    "slug": "color-swatch-group",
    "aliases": [
      "Color selector",
      "Swatch picker"
    ],
    "keywords": [
      "color selector",
      "swatch picker",
      "preset colors"
    ],
    "category": "Forms",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Combo chart",
    "slug": "combo-chart",
    "aliases": [
      "Composed chart"
    ],
    "keywords": [
      "biểu đồ kết hợp",
      "cột và đường",
      "hai trục"
    ],
    "category": "Charts",
    "group": "charts",
    "hasPage": true
  },
  {
    "name": "Combobox",
    "slug": "combobox",
    "aliases": [
      "Autocomplete"
    ],
    "keywords": [
      "tìm và chọn",
      "chọn có gõ",
      "gợi ý khi gõ"
    ],
    "category": "Forms",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Command menu",
    "slug": "command-menu",
    "aliases": [
      "Command palette",
      "Cmd+K",
      "Command"
    ],
    "keywords": [
      "bảng lệnh",
      "command palette",
      "phím tắt tìm"
    ],
    "category": "Overlays",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Confirmation",
    "slug": "confirmation",
    "aliases": [],
    "keywords": [],
    "category": "AI Elements",
    "group": "ai",
    "hasPage": true
  },
  {
    "name": "Content label",
    "slug": "content-label",
    "aliases": [
      "Content card",
      "Media object"
    ],
    "keywords": [
      "content card",
      "media object",
      "item header"
    ],
    "category": "Data display",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Context",
    "slug": "context",
    "aliases": [],
    "keywords": [],
    "category": "AI Elements",
    "group": "ai",
    "hasPage": true
  },
  {
    "name": "Context menu",
    "slug": "context-menu",
    "aliases": [
      "Right-click menu",
      "Context Menu"
    ],
    "keywords": [
      "chuột phải",
      "right click"
    ],
    "category": "Overlays",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Count badge",
    "slug": "count-badge",
    "aliases": [
      "Notification badge",
      "Counter"
    ],
    "keywords": [
      "số đếm",
      "số thông báo chưa đọc"
    ],
    "category": "Data display",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Date input",
    "slug": "date-input",
    "aliases": [
      "Date field"
    ],
    "keywords": [
      "nhập ngày",
      "ngày sinh",
      "gõ ngày tháng",
      "dd/mm/yyyy"
    ],
    "category": "Forms",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Date picker",
    "slug": "date-picker",
    "aliases": [
      "Date Picker"
    ],
    "keywords": [
      "chọn ngày",
      "ngày sinh",
      "khoảng ngày",
      "date range"
    ],
    "category": "Forms",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Day planner",
    "slug": "day-planner",
    "aliases": [
      "Agenda timeline",
      "Schedule list"
    ],
    "keywords": [
      "kế hoạch ngày",
      "lịch trong ngày",
      "việc hôm nay",
      "daily plan",
      "timeline ngày"
    ],
    "category": "Forms",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Delta bar",
    "slug": "delta-bar",
    "aliases": [],
    "keywords": [
      "mức tăng giảm",
      "chênh lệch",
      "so với kỳ trước",
      "lệch so với mục tiêu"
    ],
    "category": "Charts",
    "group": "charts",
    "hasPage": true
  },
  {
    "name": "Description list",
    "slug": "description-list",
    "aliases": [
      "Key value list"
    ],
    "keywords": [
      "thông tin chi tiết",
      "nhãn và giá trị",
      "thông số",
      "tóm tắt đơn hàng",
      "metadata"
    ],
    "category": "Data display",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Dialog",
    "slug": "dialog",
    "aliases": [
      "Modal"
    ],
    "keywords": [
      "hộp thoại",
      "cửa sổ nổi",
      "popup"
    ],
    "category": "Overlays",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Direction provider",
    "slug": "direction-provider",
    "aliases": [
      "RTL",
      "Direction"
    ],
    "keywords": [],
    "category": "Foundations, utility",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Donut chart",
    "slug": "donut-chart",
    "aliases": [
      "Pie chart"
    ],
    "keywords": [
      "biểu đồ tròn",
      "biểu đồ vòng",
      "pie chart",
      "tỉ trọng"
    ],
    "category": "Charts",
    "group": "charts",
    "hasPage": true
  },
  {
    "name": "Dot",
    "slug": "dot",
    "aliases": [
      "Status dot",
      "Indicator"
    ],
    "keywords": [
      "status dot",
      "color dot",
      "bullet"
    ],
    "category": "Data display",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Drawer",
    "slug": "drawer",
    "aliases": [
      "Sheet",
      "Side sheet",
      "Bottom sheet",
      "Offcanvas",
      "Sheet, Drawer"
    ],
    "keywords": [
      "ngăn kéo",
      "bảng trượt",
      "bottom sheet",
      "side panel"
    ],
    "category": "Overlays",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Editable heading",
    "slug": "editable-heading",
    "aliases": [
      "Inline edit title",
      "Editable title"
    ],
    "keywords": [
      "inline edit title",
      "heading field",
      "editable title"
    ],
    "category": "Forms",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Empty state",
    "slug": "empty-state",
    "aliases": [
      "Empty",
      "Zero state"
    ],
    "keywords": [
      "không có dữ liệu",
      "danh sách trống",
      "no results"
    ],
    "category": "Feedback",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Event calendar",
    "slug": "event-calendar",
    "aliases": [
      "Scheduler",
      "Big calendar"
    ],
    "keywords": [
      "lịch sự kiện",
      "lịch họp",
      "lịch tuần",
      "lịch tháng",
      "đặt lịch",
      "schedule"
    ],
    "category": "Forms",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "FAB",
    "slug": "fab",
    "aliases": [
      "Floating action button",
      "Nút nổi"
    ],
    "keywords": [
      "floating action button",
      "nút nổi",
      "Android"
    ],
    "category": "Actions",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Featured icon",
    "slug": "featured-icon",
    "aliases": [
      "Icon tile"
    ],
    "keywords": [
      "icon tile (Atlassian)",
      "theme icon (Mantine)",
      "icon container",
      "icon badge",
      "dock icon",
      "icon nổi bật",
      "khung icon"
    ],
    "category": "Foundations, utility",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Field",
    "slug": "field",
    "aliases": [
      "Form field",
      "Form item"
    ],
    "keywords": [
      "ô form",
      "nhãn và gợi ý",
      "lỗi nhập",
      "form field",
      "field wrapper",
      "form control"
    ],
    "category": "Forms",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "File tree",
    "slug": "file-tree",
    "aliases": [],
    "keywords": [],
    "category": "AI Elements",
    "group": "ai",
    "hasPage": true
  },
  {
    "name": "File type icon",
    "slug": "file-type-icon",
    "aliases": [
      "File icon"
    ],
    "keywords": [
      "icon tệp",
      "loại tệp",
      "pdf",
      "docx",
      "đuôi tệp"
    ],
    "category": "Media",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "File upload",
    "slug": "file-upload",
    "aliases": [
      "Dropzone",
      "File input"
    ],
    "keywords": [
      "tải tệp lên",
      "kéo thả tệp",
      "dropzone"
    ],
    "category": "Forms",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Funnel chart",
    "slug": "funnel-chart",
    "aliases": [],
    "keywords": [
      "biểu đồ phễu",
      "tỉ lệ chuyển đổi",
      "conversion",
      "bước rơi rụng"
    ],
    "category": "Charts",
    "group": "charts",
    "hasPage": true
  },
  {
    "name": "Gantt chart",
    "slug": "gantt-chart",
    "aliases": [
      "Project timeline",
      "Roadmap chart",
      "Gantt"
    ],
    "keywords": [
      "biểu đồ gantt",
      "kế hoạch dự án",
      "tiến độ dự án",
      "lộ trình",
      "roadmap"
    ],
    "category": "Forms",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Heatmap",
    "slug": "heatmap",
    "aliases": [
      "Heat map",
      "Calendar heatmap",
      "Contribution graph"
    ],
    "keywords": [
      "bản đồ nhiệt",
      "giờ cao điểm",
      "lịch hoạt động",
      "theo giờ và ngày"
    ],
    "category": "Charts",
    "group": "charts",
    "hasPage": true
  },
  {
    "name": "Histogram",
    "slug": "histogram",
    "aliases": [],
    "keywords": [
      "biểu đồ tần suất",
      "phân bố",
      "phân phối",
      "khoảng giá trị"
    ],
    "category": "Charts",
    "group": "charts",
    "hasPage": true
  },
  {
    "name": "Hover card",
    "slug": "hover-card",
    "aliases": [
      "Preview card",
      "Hover Card"
    ],
    "keywords": [
      "xem trước khi rê chuột",
      "preview"
    ],
    "category": "Overlays",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Icon button",
    "slug": "icon-button",
    "aliases": [
      "Icon-only button"
    ],
    "keywords": [
      "nút icon",
      "nút đóng",
      "close"
    ],
    "category": "Actions",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Icon button group",
    "slug": "icon-button-group",
    "aliases": [],
    "keywords": [
      "nhóm nút icon",
      "cụm nút trên thanh điều hướng",
      "thanh công cụ nổi",
      "toolbar icon"
    ],
    "category": "Actions",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Image upload",
    "slug": "image-upload",
    "aliases": [
      "Avatar upload",
      "Logo upload",
      "Profile photo"
    ],
    "keywords": [
      "avatar upload",
      "profile photo",
      "logo upload",
      "change photo"
    ],
    "category": "Forms",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Inline citation",
    "slug": "inline-citation",
    "aliases": [],
    "keywords": [],
    "category": "AI Elements",
    "group": "ai",
    "hasPage": true
  },
  {
    "name": "Inline field",
    "slug": "inline-field",
    "aliases": [
      "Inline input",
      "Property input",
      "Inspector field"
    ],
    "keywords": [
      "inline input",
      "property input",
      "inspector field",
      "compact field"
    ],
    "category": "Forms",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Input",
    "slug": "input",
    "aliases": [
      "Text field",
      "Text input"
    ],
    "keywords": [
      "ô nhập",
      "ô chữ",
      "mật khẩu",
      "email",
      "text field",
      "search field",
      "ô tìm kiếm (type=search)"
    ],
    "category": "Forms",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Input group",
    "slug": "input-group",
    "aliases": [
      "Input addon",
      "Input Group"
    ],
    "keywords": [
      "ô có icon",
      "tiền tố",
      "hậu tố",
      "prefix",
      "suffix",
      "nút trong ô",
      "hiện mật khẩu",
      "nút xoá trong ô",
      "đơn vị"
    ],
    "category": "Forms",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Input OTP",
    "slug": "input-otp",
    "aliases": [
      "Verification code input",
      "PIN input",
      "One-time code"
    ],
    "keywords": [
      "mã xác thực",
      "mã một lần",
      "verification code"
    ],
    "category": "Forms",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Kbd",
    "slug": "kbd",
    "aliases": [
      "Keyboard key",
      "Shortcut"
    ],
    "keywords": [
      "phím tắt",
      "keyboard shortcut",
      "keyboard",
      "shortcut",
      "hotkey"
    ],
    "category": "Data display",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Label",
    "slug": "label",
    "aliases": [],
    "keywords": [
      "field label",
      "option label",
      "sublabel",
      "optional",
      "nhãn ô nhập",
      "tên trường",
      "trường bắt buộc"
    ],
    "category": "Forms",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Line chart",
    "slug": "line-chart",
    "aliases": [],
    "keywords": [
      "biểu đồ đường",
      "xu hướng",
      "dự báo"
    ],
    "category": "Charts",
    "group": "charts",
    "hasPage": true
  },
  {
    "name": "Link",
    "slug": "link",
    "aliases": [
      "Text link"
    ],
    "keywords": [
      "liên kết",
      "đường link"
    ],
    "category": "Actions",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "List",
    "slug": "list",
    "aliases": [
      "Item",
      "List item",
      "Row"
    ],
    "keywords": [
      "danh sách",
      "dòng danh sách",
      "hàng có hành động",
      "danh sách cài đặt"
    ],
    "category": "Data display",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Map chart",
    "slug": "map-chart",
    "aliases": [
      "World map chart",
      "Vietnam map chart",
      "Vietnam province map chart",
      "Choropleth map",
      "Bubble map"
    ],
    "keywords": [
      "bản đồ",
      "theo quốc gia",
      "theo tỉnh thành",
      "vị trí khách hàng"
    ],
    "category": "Charts",
    "group": "charts",
    "hasPage": true
  },
  {
    "name": "Marker",
    "slug": "marker",
    "aliases": [
      "System message"
    ],
    "keywords": [],
    "category": "Data display",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Menu",
    "slug": "menu",
    "aliases": [
      "Dropdown menu",
      "Action menu",
      "Dropdown Menu"
    ],
    "keywords": [
      "menu thả xuống",
      "thêm hành động",
      "more actions"
    ],
    "category": "Overlays",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Menubar",
    "slug": "menubar",
    "aliases": [],
    "keywords": [
      "thanh menu",
      "menu file edit view",
      "menu ứng dụng"
    ],
    "category": "Navigation",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Message",
    "slug": "message",
    "aliases": [],
    "keywords": [
      "tin nhắn chat",
      "hội thoại ai",
      "messaging",
      "chat feed",
      "message row"
    ],
    "category": "Data display",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Message scroller",
    "slug": "message-scroller",
    "aliases": [
      "Message Scroller"
    ],
    "keywords": [],
    "category": "Data display",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Meter",
    "slug": "meter",
    "aliases": [
      "Gauge"
    ],
    "keywords": [
      "đồng hồ đo",
      "mức sử dụng",
      "điểm sức khoẻ",
      "vùng ngưỡng"
    ],
    "category": "Data display",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Metric",
    "slug": "metric",
    "aliases": [
      "Stat",
      "Statistic",
      "KPI"
    ],
    "keywords": [
      "con số quan trọng",
      "chỉ số tăng giảm",
      "số liệu tổng quan",
      "dashboard"
    ],
    "category": "Data display",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Model selector",
    "slug": "model-selector",
    "aliases": [],
    "keywords": [],
    "category": "AI Elements",
    "group": "ai",
    "hasPage": true
  },
  {
    "name": "Native select",
    "slug": "native-select",
    "aliases": [
      "Native Select"
    ],
    "keywords": [
      "select gốc",
      "menu hệ thống",
      "ô chọn đơn giản"
    ],
    "category": "Forms",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Navigation menu",
    "slug": "navigation-menu",
    "aliases": [
      "Mega menu",
      "Header navigation",
      "Navigation Menu"
    ],
    "keywords": [
      "menu điều hướng",
      "mega menu",
      "thanh menu web"
    ],
    "category": "Navigation",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Number input",
    "slug": "number-input",
    "aliases": [
      "Number field",
      "Stepper"
    ],
    "keywords": [
      "ô số",
      "tăng giảm số",
      "number stepper",
      "số lượng"
    ],
    "category": "Forms",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Page header",
    "slug": "page-header",
    "aliases": [
      "Section header",
      "Page heading",
      "Page title"
    ],
    "keywords": [
      "page title",
      "page heading",
      "tiêu đề trang",
      "đầu khối"
    ],
    "category": "Layout",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Pagination",
    "slug": "pagination",
    "aliases": [],
    "keywords": [
      "phân trang",
      "trang sau",
      "trang trước"
    ],
    "category": "Navigation",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Password input",
    "slug": "password-input",
    "aliases": [
      "Password strength"
    ],
    "keywords": [
      "ô mật khẩu",
      "hiện mật khẩu",
      "độ mạnh mật khẩu",
      "password strength"
    ],
    "category": "Forms",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Payment method icon",
    "slug": "payment-method-icon",
    "aliases": [
      "Payment icon"
    ],
    "keywords": [
      "thẻ thanh toán",
      "phương thức thanh toán",
      "logo thẻ",
      "visa"
    ],
    "category": "Media",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Plan",
    "slug": "plan",
    "aliases": [],
    "keywords": [],
    "category": "AI Elements",
    "group": "ai",
    "hasPage": true
  },
  {
    "name": "Popover",
    "slug": "popover",
    "aliases": [],
    "keywords": [
      "khung nổi",
      "bảng nổi",
      "nội dung phụ"
    ],
    "category": "Overlays",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Progress",
    "slug": "progress",
    "aliases": [
      "Progress bar",
      "Progress circle"
    ],
    "keywords": [
      "tiến độ",
      "đang tải phần trăm",
      "upload progress"
    ],
    "category": "Feedback",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Prompt input",
    "slug": "prompt-input",
    "aliases": [
      "Chat input",
      "Composer"
    ],
    "keywords": [
      "ô chat",
      "ô hỏi ai",
      "gửi tin nhắn",
      "chat input",
      "composer",
      "prompt field",
      "AI input"
    ],
    "category": "AI Elements",
    "group": "ai",
    "hasPage": true
  },
  {
    "name": "Property field",
    "slug": "property-field",
    "aliases": [
      "Property row",
      "Record field",
      "Detail field"
    ],
    "keywords": [
      "property row",
      "record field",
      "detail field",
      "attribute"
    ],
    "category": "Forms",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Questionnaire",
    "slug": "questionnaire",
    "aliases": [],
    "keywords": [],
    "category": "AI Elements",
    "group": "ai",
    "hasPage": true
  },
  {
    "name": "Queue",
    "slug": "queue",
    "aliases": [],
    "keywords": [],
    "category": "AI Elements",
    "group": "ai",
    "hasPage": true
  },
  {
    "name": "Radar chart",
    "slug": "radar-chart",
    "aliases": [
      "Spider chart"
    ],
    "keywords": [
      "biểu đồ mạng nhện",
      "so nhiều tiêu chí",
      "đánh giá kỹ năng"
    ],
    "category": "Charts",
    "group": "charts",
    "hasPage": true
  },
  {
    "name": "Radio group",
    "slug": "radio-group",
    "aliases": [
      "Radio",
      "Radio Group"
    ],
    "keywords": [
      "chọn một",
      "lựa chọn duy nhất"
    ],
    "category": "Forms",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Rating",
    "slug": "rating",
    "aliases": [
      "Rate",
      "Star rating"
    ],
    "keywords": [
      "đánh giá sao",
      "chấm điểm",
      "stars",
      "star rating",
      "đánh giá",
      "sao"
    ],
    "category": "Forms",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Reasoning",
    "slug": "reasoning",
    "aliases": [],
    "keywords": [],
    "category": "AI Elements",
    "group": "ai",
    "hasPage": true
  },
  {
    "name": "Requirement list",
    "slug": "requirement-list",
    "aliases": [
      "Checklist",
      "Password requirements"
    ],
    "keywords": [
      "input conditions",
      "password requirements",
      "validation checklist"
    ],
    "category": "Forms",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Resizable",
    "slug": "resizable",
    "aliases": [
      "Split pane",
      "Splitter"
    ],
    "keywords": [
      "kéo đổi kích thước",
      "chia đôi màn hình",
      "panel co giãn",
      "split view"
    ],
    "category": "Layout",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Resource schedule",
    "slug": "resource-schedule",
    "aliases": [
      "Resource timeline",
      "Scheduler resource view",
      "Room booking"
    ],
    "keywords": [
      "lịch tài nguyên",
      "đặt phòng",
      "phân ca",
      "lịch nhóm",
      "resource timeline"
    ],
    "category": "Forms",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Rich text editor",
    "slug": "rich-text-editor",
    "aliases": [
      "Text editor",
      "WYSIWYG"
    ],
    "keywords": [
      "soạn thảo",
      "định dạng chữ",
      "wysiwyg"
    ],
    "category": "Forms",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Sankey chart",
    "slug": "sankey-chart",
    "aliases": [
      "Sankey diagram",
      "Flow diagram"
    ],
    "keywords": [
      "dòng chảy",
      "luồng truy cập",
      "dòng tiền",
      "hành trình người dùng"
    ],
    "category": "Charts",
    "group": "charts",
    "hasPage": true
  },
  {
    "name": "Scatter chart",
    "slug": "scatter-chart",
    "aliases": [
      "Scatter plot",
      "Bubble chart"
    ],
    "keywords": [
      "biểu đồ phân tán",
      "tương quan",
      "biểu đồ bong bóng"
    ],
    "category": "Charts",
    "group": "charts",
    "hasPage": true
  },
  {
    "name": "Scroll area",
    "slug": "scroll-area",
    "aliases": [
      "Scrollbar",
      "Scroll Area"
    ],
    "keywords": [
      "thanh cuộn",
      "cuộn nội dung",
      "vùng cuộn"
    ],
    "category": "Layout",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Search bar",
    "slug": "search-bar",
    "aliases": [
      "Thanh tìm kiếm",
      "Search field mobile"
    ],
    "keywords": [
      "thanh tìm kiếm",
      "iOS",
      "Android"
    ],
    "category": "Forms",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Segmented control",
    "slug": "segmented-control",
    "aliases": [
      "Segmented button"
    ],
    "keywords": [
      "chuyển chế độ xem",
      "nhóm nút chọn"
    ],
    "category": "Forms",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Select",
    "slug": "select",
    "aliases": [
      "Dropdown",
      "Picker"
    ],
    "keywords": [
      "chọn từ danh sách",
      "dropdown chọn"
    ],
    "category": "Forms",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Separator",
    "slug": "separator",
    "aliases": [
      "Divider",
      "Rule"
    ],
    "keywords": [
      "đường kẻ",
      "chia cách",
      "divider"
    ],
    "category": "Layout",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Sidebar",
    "slug": "sidebar",
    "aliases": [
      "Side navigation",
      "Navigation rail"
    ],
    "keywords": [
      "thanh bên",
      "điều hướng bên trái",
      "side nav"
    ],
    "category": "Navigation",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Skeleton",
    "slug": "skeleton",
    "aliases": [
      "Placeholder"
    ],
    "keywords": [
      "khung chờ tải",
      "placeholder đang tải"
    ],
    "category": "Feedback",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Skip link",
    "slug": "skip-link",
    "aliases": [
      "Skip to content"
    ],
    "keywords": [
      "bỏ qua điều hướng",
      "nhảy tới nội dung chính",
      "skip navigation",
      "dùng bàn phím"
    ],
    "category": "Actions",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Slider",
    "slug": "slider",
    "aliases": [
      "Range"
    ],
    "keywords": [
      "thanh kéo",
      "chọn khoảng giá",
      "range"
    ],
    "category": "Forms",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Slider field",
    "slug": "slider-field",
    "aliases": [
      "Scrubber",
      "Number slider",
      "Drag input"
    ],
    "keywords": [
      "kéo để chỉnh số",
      "độ mờ",
      "bảng thuộc tính",
      "scrubber"
    ],
    "category": "Forms",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Social button",
    "slug": "social-button",
    "aliases": [
      "Sign in with",
      "Login button",
      "OAuth button"
    ],
    "keywords": [
      "sign in with google",
      "login button",
      "oauth",
      "social login"
    ],
    "category": "Actions",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Sources",
    "slug": "sources",
    "aliases": [],
    "keywords": [],
    "category": "AI Elements",
    "group": "ai",
    "hasPage": true
  },
  {
    "name": "Spark chart",
    "slug": "spark-chart",
    "aliases": [
      "Sparkline"
    ],
    "keywords": [
      "biểu đồ nhỏ",
      "sparkline",
      "biểu đồ mini"
    ],
    "category": "Charts",
    "group": "charts",
    "hasPage": true
  },
  {
    "name": "Spinner",
    "slug": "spinner",
    "aliases": [
      "Loading indicator",
      "Loader"
    ],
    "keywords": [
      "đang tải",
      "loading",
      "chờ",
      "loader"
    ],
    "category": "Feedback",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Stack trace",
    "slug": "stack-trace",
    "aliases": [],
    "keywords": [],
    "category": "AI Elements",
    "group": "ai",
    "hasPage": true
  },
  {
    "name": "Status badge",
    "slug": "status-badge",
    "aliases": [],
    "keywords": [
      "trạng thái công việc",
      "tiến độ task",
      "đang làm",
      "hoàn thành",
      "to do"
    ],
    "category": "Data display",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Steps",
    "slug": "steps",
    "aliases": [
      "Stepper",
      "Progress steps",
      "Wizard"
    ],
    "keywords": [
      "các bước",
      "quy trình nhiều bước",
      "wizard"
    ],
    "category": "Navigation",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Subagent",
    "slug": "subagent",
    "aliases": [],
    "keywords": [],
    "category": "AI Elements",
    "group": "ai",
    "hasPage": true
  },
  {
    "name": "Switch",
    "slug": "switch",
    "aliases": [
      "Toggle switch"
    ],
    "keywords": [
      "bật tắt",
      "toggle setting"
    ],
    "category": "Forms",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Tab bar",
    "slug": "tab-bar",
    "aliases": [
      "Bottom navigation",
      "Navigation bar (M3)"
    ],
    "keywords": [
      "bottom navigation",
      "thanh tab đáy",
      "iOS",
      "Android"
    ],
    "category": "Navigation",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Table",
    "slug": "table",
    "aliases": [],
    "keywords": [
      "bảng dữ liệu",
      "data table",
      "danh sách cột"
    ],
    "category": "Data display",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Table cell editor",
    "slug": "table-cell-editor",
    "aliases": [
      "Editable cell",
      "Editable table"
    ],
    "keywords": [
      "sửa tại ô",
      "sửa trong bảng",
      "bảng tính",
      "data grid",
      "inline cell edit",
      "spreadsheet"
    ],
    "category": "Data display",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Tabs",
    "slug": "tabs",
    "aliases": [
      "Tab list",
      "Tab bar"
    ],
    "keywords": [
      "thẻ chuyển",
      "chuyển nội dung",
      "tab bar",
      "Horizontal tabs",
      "Vertical tabs"
    ],
    "category": "Navigation",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Tag",
    "slug": "tag",
    "aliases": [
      "Removable chip"
    ],
    "keywords": [
      "thẻ gỡ được",
      "người nhận",
      "kỹ năng",
      "bộ lọc đã áp"
    ],
    "category": "Forms",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Tag input",
    "slug": "tag-input",
    "aliases": [
      "Tags input",
      "Chips input"
    ],
    "keywords": [
      "nhập nhiều thẻ",
      "nhập nhiều email",
      "chips input",
      "token field",
      "multi-value input",
      "invite field"
    ],
    "category": "Forms",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Task",
    "slug": "task",
    "aliases": [],
    "keywords": [],
    "category": "AI Elements",
    "group": "ai",
    "hasPage": true
  },
  {
    "name": "Terminal",
    "slug": "terminal",
    "aliases": [],
    "keywords": [],
    "category": "AI Elements",
    "group": "ai",
    "hasPage": true
  },
  {
    "name": "Test results",
    "slug": "test-results",
    "aliases": [],
    "keywords": [],
    "category": "AI Elements",
    "group": "ai",
    "hasPage": true
  },
  {
    "name": "Textarea",
    "slug": "textarea",
    "aliases": [
      "Multi-line text"
    ],
    "keywords": [
      "ô nhập nhiều dòng",
      "nhận xét",
      "ghi chú"
    ],
    "category": "Forms",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Time picker",
    "slug": "time-picker",
    "aliases": [
      "Time input"
    ],
    "keywords": [
      "chọn giờ"
    ],
    "category": "Forms",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Time slot",
    "slug": "time-slot",
    "aliases": [
      "Time slot button",
      "Appointment slot"
    ],
    "keywords": [
      "appointment slot",
      "booking time",
      "available times"
    ],
    "category": "Forms",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Time slot picker",
    "slug": "time-slot-picker",
    "aliases": [
      "Appointment picker",
      "Booking slots"
    ],
    "keywords": [
      "chọn khung giờ",
      "giờ trống",
      "đặt hẹn",
      "appointment picker",
      "booking calendar"
    ],
    "category": "Forms",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Timeline",
    "slug": "timeline",
    "aliases": [
      "Activity feed"
    ],
    "keywords": [
      "dòng thời gian",
      "lịch sử hoạt động"
    ],
    "category": "Data display",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Toast",
    "slug": "toast",
    "aliases": [
      "Sonner",
      "Snackbar",
      "Notification"
    ],
    "keywords": [
      "thông báo nhanh",
      "đã lưu",
      "thông báo nổi"
    ],
    "category": "Feedback",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Toggle",
    "slug": "toggle",
    "aliases": [
      "Toggle button"
    ],
    "keywords": [
      "nút bật tắt",
      "in đậm",
      "bold"
    ],
    "category": "Actions",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Toggle group",
    "slug": "toggle-group",
    "aliases": [
      "Toggle Group"
    ],
    "keywords": [
      "căn lề",
      "căn trái giữa phải",
      "định dạng chữ",
      "in đậm nghiêng gạch chân",
      "thanh định dạng",
      "text alignment"
    ],
    "category": "Actions",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Tool",
    "slug": "tool",
    "aliases": [],
    "keywords": [],
    "category": "AI Elements",
    "group": "ai",
    "hasPage": true
  },
  {
    "name": "Toolbar",
    "slug": "toolbar",
    "aliases": [],
    "keywords": [],
    "category": "Layout",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Tooltip",
    "slug": "tooltip",
    "aliases": [],
    "keywords": [
      "gợi ý khi rê chuột",
      "chú thích nhỏ",
      "hint"
    ],
    "category": "Overlays",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Tour",
    "slug": "tour",
    "aliases": [
      "Coachmark",
      "Spotlight",
      "Onboarding tip"
    ],
    "keywords": [
      "hướng dẫn lần đầu",
      "onboarding",
      "giới thiệu tính năng"
    ],
    "category": "Overlays",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Trace",
    "slug": "trace",
    "aliases": [],
    "keywords": [],
    "category": "AI Elements",
    "group": "ai",
    "hasPage": true
  },
  {
    "name": "Tracker",
    "slug": "tracker",
    "aliases": [
      "Uptime tracker"
    ],
    "keywords": [
      "uptime",
      "lịch sử trạng thái",
      "chấm công",
      "lịch sử deploy"
    ],
    "category": "Charts",
    "group": "charts",
    "hasPage": true
  },
  {
    "name": "Tree view",
    "slug": "tree-view",
    "aliases": [
      "Tree"
    ],
    "keywords": [
      "cây thư mục",
      "danh sách lồng nhau",
      "kéo thả sắp xếp"
    ],
    "category": "Navigation",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Treemap",
    "slug": "treemap",
    "aliases": [
      "Tree map"
    ],
    "keywords": [
      "bản đồ cây",
      "cơ cấu",
      "tỉ trọng nhiều mục",
      "ngân sách theo mục"
    ],
    "category": "Charts",
    "group": "charts",
    "hasPage": true
  },
  {
    "name": "Video player",
    "slug": "video-player",
    "aliases": [],
    "keywords": [
      "phát video",
      "xem video",
      "play video"
    ],
    "category": "Media",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Waterfall chart",
    "slug": "waterfall-chart",
    "aliases": [
      "Bridge chart"
    ],
    "keywords": [
      "biểu đồ thác nước",
      "lãi lỗ",
      "tăng giảm từng khoản",
      "dòng tiền"
    ],
    "category": "Charts",
    "group": "charts",
    "hasPage": true
  },
  {
    "name": "Wheel picker",
    "slug": "wheel-picker",
    "aliases": [
      "Picker",
      "Scroll picker"
    ],
    "keywords": [
      "bộ chọn cuộn",
      "chọn giờ iOS",
      "picker wheel"
    ],
    "category": "Forms",
    "group": "components",
    "hasPage": true
  }
]
