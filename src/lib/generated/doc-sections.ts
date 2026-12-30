// File sinh ra bởi scripts/mapping-build.ts từ các trang src/app/(site)/docs/**/page.tsx. Không sửa tay.

/** nested: mục con. Ví dụ của trang component cũng là mục con mà không ghi: ComponentDoc tự biết. */
export type DocSection = { page: string; href: string; id: string; title: string; nested?: true }

export const DOC_SECTIONS: readonly DocSection[] = [
  {
    "page": "Accessibility",
    "href": "/docs/accessibility",
    "id": "built-in",
    "title": "Có sẵn trong component"
  },
  {
    "page": "Accessibility",
    "href": "/docs/accessibility",
    "id": "yours",
    "title": "Phần của bạn"
  },
  {
    "page": "Accessibility",
    "href": "/docs/accessibility",
    "id": "long-text",
    "title": "Chữ dài, bản dịch"
  },
  {
    "page": "Accessibility",
    "href": "/docs/accessibility",
    "id": "touch",
    "title": "Màn cảm ứng"
  },
  {
    "page": "Accessibility",
    "href": "/docs/accessibility",
    "id": "high-contrast",
    "title": "Tương phản cao (Windows high contrast)"
  },
  {
    "page": "Accessibility",
    "href": "/docs/accessibility",
    "id": "before-release",
    "title": "Kiểm tra trước khi phát hành"
  },
  {
    "page": "AI assistants",
    "href": "/docs/ai-assistants",
    "id": "skill",
    "title": "Cài skill"
  },
  {
    "page": "AI assistants",
    "href": "/docs/ai-assistants",
    "id": "mcp",
    "title": "Nối với registry (MCP)"
  },
  {
    "page": "AI assistants",
    "href": "/docs/ai-assistants",
    "id": "markdown",
    "title": "Docs dạng Markdown"
  },
  {
    "page": "AI assistants",
    "href": "/docs/ai-assistants",
    "id": "habits",
    "title": "Quy ước khác shadcn"
  },
  {
    "page": "Colors",
    "href": "/docs/colors",
    "id": "nested",
    "title": "Đổi chủ đề trên một khung con"
  },
  {
    "page": "Colors",
    "href": "/docs/colors",
    "id": "hover",
    "title": "Màu khi trỏ chuột"
  },
  {
    "page": "Colors",
    "href": "/docs/colors",
    "id": "on-photo",
    "title": "Màu trên ảnh, video"
  },
  {
    "page": "Colors",
    "href": "/docs/colors",
    "id": "text",
    "title": "Text"
  },
  {
    "page": "Colors",
    "href": "/docs/colors",
    "id": "foreground",
    "title": "Foreground"
  },
  {
    "page": "Colors",
    "href": "/docs/colors",
    "id": "border",
    "title": "Border"
  },
  {
    "page": "Colors",
    "href": "/docs/colors",
    "id": "background",
    "title": "Background"
  },
  {
    "page": "Colors",
    "href": "/docs/colors",
    "id": "focus-ring",
    "title": "Focus ring"
  },
  {
    "page": "Colors",
    "href": "/docs/colors",
    "id": "chart",
    "title": "Chart"
  },
  {
    "page": "Colors",
    "href": "/docs/colors",
    "id": "alpha",
    "title": "Alpha"
  },
  {
    "page": "Colors",
    "href": "/docs/colors",
    "id": "utility",
    "title": "Utility"
  },
  {
    "page": "Figma",
    "href": "/docs/figma",
    "id": "find",
    "title": "Tìm component"
  },
  {
    "page": "Figma",
    "href": "/docs/figma",
    "id": "props",
    "title": "Thuộc tính thành prop"
  },
  {
    "page": "Figma",
    "href": "/docs/figma",
    "id": "variables",
    "title": "Biến thành class"
  },
  {
    "page": "Figma",
    "href": "/docs/figma",
    "id": "styles",
    "title": "Style thành class"
  },
  {
    "page": "Figma",
    "href": "/docs/figma",
    "id": "modes",
    "title": "Mode thành thuộc tính HTML"
  },
  {
    "page": "Figma",
    "href": "/docs/figma",
    "id": "example",
    "title": "Ví dụ: từ khung tới mã"
  },
  {
    "page": "Figma",
    "href": "/docs/figma",
    "id": "assistants",
    "title": "Dùng với trợ lý AI"
  },
  {
    "page": "Forms",
    "href": "/docs/forms",
    "id": "base-ui-form",
    "title": "Không cần thư viện"
  },
  {
    "page": "Forms",
    "href": "/docs/forms",
    "id": "server-action",
    "title": "Server Action"
  },
  {
    "page": "Forms",
    "href": "/docs/forms",
    "id": "libraries",
    "title": "Dùng thư viện form"
  },
  {
    "page": "Forms",
    "href": "/docs/forms",
    "id": "wiring",
    "title": "Nối từng loại ô"
  },
  {
    "page": "Forms",
    "href": "/docs/forms",
    "id": "errors",
    "title": "Hiện lỗi"
  },
  {
    "page": "Forms",
    "href": "/docs/forms",
    "id": "unreadable",
    "title": "Chữ gõ không đọc được"
  },
  {
    "page": "Forms",
    "href": "/docs/forms",
    "id": "disabled",
    "title": "Khoá ô"
  },
  {
    "page": "Forms",
    "href": "/docs/forms",
    "id": "blur",
    "title": "Khi nào tính là đã rời ô"
  },
  {
    "page": "Forms",
    "href": "/docs/forms",
    "id": "reset",
    "title": "Nhập lại"
  },
  {
    "page": "Forms",
    "href": "/docs/forms",
    "id": "shadcn",
    "title": "So với shadcn"
  },
  {
    "page": "Formisch",
    "href": "/docs/forms/formisch",
    "id": "install",
    "title": "Cài đặt"
  },
  {
    "page": "Formisch",
    "href": "/docs/forms/formisch",
    "id": "form",
    "title": "Form đầy đủ"
  },
  {
    "page": "Formisch",
    "href": "/docs/forms/formisch",
    "id": "when",
    "title": "Khi nào kiểm"
  },
  {
    "page": "Formisch",
    "href": "/docs/forms/formisch",
    "id": "server-errors",
    "title": "Nhiều câu lỗi, lỗi từ máy chủ"
  },
  {
    "page": "Formisch",
    "href": "/docs/forms/formisch",
    "id": "rows",
    "title": "Hàng thêm bớt"
  },
  {
    "page": "Formisch",
    "href": "/docs/forms/formisch",
    "id": "disabled-reset",
    "title": "Khoá ô, nhập lại"
  },
  {
    "page": "React Hook Form",
    "href": "/docs/forms/react-hook-form",
    "id": "install",
    "title": "Cài đặt"
  },
  {
    "page": "React Hook Form",
    "href": "/docs/forms/react-hook-form",
    "id": "form",
    "title": "Form đầy đủ"
  },
  {
    "page": "React Hook Form",
    "href": "/docs/forms/react-hook-form",
    "id": "when",
    "title": "Khi nào kiểm"
  },
  {
    "page": "React Hook Form",
    "href": "/docs/forms/react-hook-form",
    "id": "server-errors",
    "title": "Nhiều câu lỗi, lỗi từ máy chủ"
  },
  {
    "page": "React Hook Form",
    "href": "/docs/forms/react-hook-form",
    "id": "rows",
    "title": "Hàng thêm bớt"
  },
  {
    "page": "React Hook Form",
    "href": "/docs/forms/react-hook-form",
    "id": "disabled-reset",
    "title": "Khoá ô, nhập lại"
  },
  {
    "page": "TanStack Form",
    "href": "/docs/forms/tanstack-form",
    "id": "install",
    "title": "Cài đặt"
  },
  {
    "page": "TanStack Form",
    "href": "/docs/forms/tanstack-form",
    "id": "form",
    "title": "Form đầy đủ"
  },
  {
    "page": "TanStack Form",
    "href": "/docs/forms/tanstack-form",
    "id": "when",
    "title": "Khi nào kiểm"
  },
  {
    "page": "TanStack Form",
    "href": "/docs/forms/tanstack-form",
    "id": "server-errors",
    "title": "Nhiều câu lỗi, lỗi từ máy chủ"
  },
  {
    "page": "TanStack Form",
    "href": "/docs/forms/tanstack-form",
    "id": "rows",
    "title": "Hàng thêm bớt"
  },
  {
    "page": "TanStack Form",
    "href": "/docs/forms/tanstack-form",
    "id": "disabled-reset",
    "title": "Khoá ô, nhập lại"
  },
  {
    "page": "Gradients",
    "href": "/docs/gradients",
    "id": "brand",
    "title": "Brand"
  },
  {
    "page": "Gradients",
    "href": "/docs/gradients",
    "id": "neutral",
    "title": "Neutral"
  },
  {
    "page": "Gradients",
    "href": "/docs/gradients",
    "id": "overlay",
    "title": "Overlay"
  },
  {
    "page": "Gradients",
    "href": "/docs/gradients",
    "id": "shared",
    "title": "Chung"
  },
  {
    "page": "Installation",
    "href": "/docs/installation",
    "id": "new",
    "title": "Dự án mới"
  },
  {
    "page": "Installation",
    "href": "/docs/installation",
    "id": "create",
    "title": "1. Tạo dự án Next.js",
    "nested": true
  },
  {
    "page": "Installation",
    "href": "/docs/installation",
    "id": "init",
    "title": "2. Cài Healing UI",
    "nested": true
  },
  {
    "page": "Installation",
    "href": "/docs/installation",
    "id": "add",
    "title": "3. Thêm component",
    "nested": true
  },
  {
    "page": "Installation",
    "href": "/docs/installation",
    "id": "first-page",
    "title": "4. Thay trang mẫu",
    "nested": true
  },
  {
    "page": "Installation",
    "href": "/docs/installation",
    "id": "existing",
    "title": "Dự án đã dùng shadcn"
  },
  {
    "page": "Installation",
    "href": "/docs/installation",
    "id": "files",
    "title": "Lệnh init ghi những gì"
  },
  {
    "page": "Installation",
    "href": "/docs/installation",
    "id": "vite",
    "title": "Vite"
  },
  {
    "page": "Installation",
    "href": "/docs/installation",
    "id": "react-router",
    "title": "React Router"
  },
  {
    "page": "Installation",
    "href": "/docs/installation",
    "id": "package-imports",
    "title": "Alias bắt đầu bằng #"
  },
  {
    "page": "Installation",
    "href": "/docs/installation",
    "id": "icons",
    "title": "Icon"
  },
  {
    "page": "Installation",
    "href": "/docs/installation",
    "id": "italic",
    "title": "Chữ nghiêng"
  },
  {
    "page": "Installation",
    "href": "/docs/installation",
    "id": "unit-tests",
    "title": "Test đơn vị"
  },
  {
    "page": "Installation",
    "href": "/docs/installation",
    "id": "react-compiler",
    "title": "React Compiler"
  },
  {
    "page": "Installation",
    "href": "/docs/installation",
    "id": "csp",
    "title": "Chính sách bảo mật nội dung (CSP)"
  },
  {
    "page": "Installation",
    "href": "/docs/installation",
    "id": "manual",
    "title": "Cài tay"
  },
  {
    "page": "Installation",
    "href": "/docs/installation",
    "id": "update",
    "title": "Lấy bản mới"
  },
  {
    "page": "Installation",
    "href": "/docs/installation",
    "id": "browsers",
    "title": "Trình duyệt"
  },
  {
    "page": "Installation",
    "href": "/docs/installation",
    "id": "next",
    "title": "Tiếp theo"
  },
  {
    "page": "JavaScript",
    "href": "/docs/javascript",
    "id": "new",
    "title": "Dự án mới"
  },
  {
    "page": "JavaScript",
    "href": "/docs/javascript",
    "id": "create",
    "title": "1. Tạo dự án Next.js",
    "nested": true
  },
  {
    "page": "JavaScript",
    "href": "/docs/javascript",
    "id": "layout",
    "title": "2. Đổi tên layout.js thành layout.jsx",
    "nested": true
  },
  {
    "page": "JavaScript",
    "href": "/docs/javascript",
    "id": "init",
    "title": "3. Cài Healing UI",
    "nested": true
  },
  {
    "page": "JavaScript",
    "href": "/docs/javascript",
    "id": "add",
    "title": "4. Thêm component",
    "nested": true
  },
  {
    "page": "JavaScript",
    "href": "/docs/javascript",
    "id": "existing",
    "title": "Dự án có sẵn"
  },
  {
    "page": "JavaScript",
    "href": "/docs/javascript",
    "id": "samples",
    "title": "Đọc mã mẫu"
  },
  {
    "page": "Language",
    "href": "/docs/language",
    "id": "try",
    "title": "Thử ngay"
  },
  {
    "page": "Language",
    "href": "/docs/language",
    "id": "setup",
    "title": "Cài đặt"
  },
  {
    "page": "Language",
    "href": "/docs/language",
    "id": "priority",
    "title": "Thứ tự ưu tiên"
  },
  {
    "page": "Language",
    "href": "/docs/language",
    "id": "few",
    "title": "Đổi vài chữ"
  },
  {
    "page": "Language",
    "href": "/docs/language",
    "id": "locale",
    "title": "Chỉ đổi cách viết số, ngày"
  },
  {
    "page": "Language",
    "href": "/docs/language",
    "id": "routes",
    "title": "Nhiều ngôn ngữ trong một ứng dụng"
  },
  {
    "page": "Language",
    "href": "/docs/language",
    "id": "pack",
    "title": "Viết bộ chữ cho ngôn ngữ khác"
  },
  {
    "page": "Language",
    "href": "/docs/language",
    "id": "own",
    "title": "Dùng trong component của bạn"
  },
  {
    "page": "Language",
    "href": "/docs/language",
    "id": "server-charts",
    "title": "Biểu đồ dựng ở server"
  },
  {
    "page": "Language",
    "href": "/docs/language",
    "id": "strings",
    "title": "Bảng chữ"
  },
  {
    "page": "Language",
    "href": "/docs/language",
    "id": "api",
    "title": "API"
  },
  {
    "page": "Monorepo",
    "href": "/docs/monorepo",
    "id": "new",
    "title": "Dự án mới"
  },
  {
    "page": "Monorepo",
    "href": "/docs/monorepo",
    "id": "create",
    "title": "1. Tạo monorepo",
    "nested": true
  },
  {
    "page": "Monorepo",
    "href": "/docs/monorepo",
    "id": "app-packages",
    "title": "2. Thêm hai gói vào app",
    "nested": true
  },
  {
    "page": "Monorepo",
    "href": "/docs/monorepo",
    "id": "add",
    "title": "3. Thêm component",
    "nested": true
  },
  {
    "page": "Monorepo",
    "href": "/docs/monorepo",
    "id": "use",
    "title": "4. Dùng trong app",
    "nested": true
  },
  {
    "page": "Monorepo",
    "href": "/docs/monorepo",
    "id": "existing",
    "title": "Monorepo đã có shadcn"
  },
  {
    "page": "Monorepo",
    "href": "/docs/monorepo",
    "id": "registry",
    "title": "1. Khai báo registry",
    "nested": true
  },
  {
    "page": "Monorepo",
    "href": "/docs/monorepo",
    "id": "alias",
    "title": "2. Trỏ alias lib vào gói ui",
    "nested": true
  },
  {
    "page": "Monorepo",
    "href": "/docs/monorepo",
    "id": "tokens",
    "title": "3. Cài token và font",
    "nested": true
  },
  {
    "page": "Monorepo",
    "href": "/docs/monorepo",
    "id": "components",
    "title": "4. Thêm gói và component",
    "nested": true
  },
  {
    "page": "Monorepo",
    "href": "/docs/monorepo",
    "id": "files",
    "title": "File nằm ở đâu"
  },
  {
    "page": "Monorepo",
    "href": "/docs/monorepo",
    "id": "update",
    "title": "Lấy bản mới"
  },
  {
    "page": "Radius",
    "href": "/docs/radius",
    "id": "scale",
    "title": "Thang radius"
  },
  {
    "page": "Radius",
    "href": "/docs/radius",
    "id": "component",
    "title": "Radius của component"
  },
  {
    "page": "Radius",
    "href": "/docs/radius",
    "id": "avatar",
    "title": "Avatar"
  },
  {
    "page": "Right to left",
    "href": "/docs/rtl",
    "id": "try",
    "title": "Thử ngay"
  },
  {
    "page": "Right to left",
    "href": "/docs/rtl",
    "id": "setup",
    "title": "Cài đặt"
  },
  {
    "page": "Right to left",
    "href": "/docs/rtl",
    "id": "font",
    "title": "Font chữ"
  },
  {
    "page": "Right to left",
    "href": "/docs/rtl",
    "id": "turns",
    "title": "Phần nào đổi chiều"
  },
  {
    "page": "Right to left",
    "href": "/docs/rtl",
    "id": "numbers",
    "title": "Chữ số, ngày, tuần"
  },
  {
    "page": "Right to left",
    "href": "/docs/rtl",
    "id": "own",
    "title": "Trong component của bạn"
  },
  {
    "page": "Right to left",
    "href": "/docs/rtl",
    "id": "shadcn",
    "title": "So với shadcn"
  },
  {
    "page": "Shadows",
    "href": "/docs/shadows",
    "id": "demo",
    "title": "Focus trên phần tử thật"
  },
  {
    "page": "Shadows",
    "href": "/docs/shadows",
    "id": "shadow",
    "title": "Shadow"
  },
  {
    "page": "Shadows",
    "href": "/docs/shadows",
    "id": "focus-ring",
    "title": "Focus ring"
  },
  {
    "page": "Shadows",
    "href": "/docs/shadows",
    "id": "backdrop-blur",
    "title": "Backdrop blur"
  },
  {
    "page": "Spacing",
    "href": "/docs/spacing",
    "id": "spacing",
    "title": "Spacing"
  },
  {
    "page": "Spacing",
    "href": "/docs/spacing",
    "id": "control-height",
    "title": "Control height"
  },
  {
    "page": "Spacing",
    "href": "/docs/spacing",
    "id": "icon-size",
    "title": "Icon size"
  },
  {
    "page": "Spacing",
    "href": "/docs/spacing",
    "id": "width",
    "title": "Width"
  },
  {
    "page": "Theming",
    "href": "/docs/theming",
    "id": "axes",
    "title": "Các trục chủ đề"
  },
  {
    "page": "Theming",
    "href": "/docs/theming",
    "id": "try",
    "title": "Thử ngay"
  },
  {
    "page": "Theming",
    "href": "/docs/theming",
    "id": "scope",
    "title": "Cả trang hoặc một vùng"
  },
  {
    "page": "Theming",
    "href": "/docs/theming",
    "id": "dark-mode",
    "title": "Sáng tối"
  },
  {
    "page": "Theming",
    "href": "/docs/theming",
    "id": "font",
    "title": "Font riêng"
  },
  {
    "page": "Theming",
    "href": "/docs/theming",
    "id": "print",
    "title": "In ra giấy"
  },
  {
    "page": "Theming",
    "href": "/docs/theming",
    "id": "override",
    "title": "Ghi đè một token"
  },
  {
    "page": "Typography",
    "href": "/docs/typography",
    "id": "display",
    "title": "Display"
  },
  {
    "page": "Typography",
    "href": "/docs/typography",
    "id": "text",
    "title": "Text"
  },
  {
    "page": "Typography",
    "href": "/docs/typography",
    "id": "weight",
    "title": "Độ đậm"
  },
  {
    "page": "Typography",
    "href": "/docs/typography",
    "id": "mono",
    "title": "Mã"
  },
  {
    "page": "Typography",
    "href": "/docs/typography",
    "id": "paragraphs",
    "title": "Đoạn văn, liên kết trong component"
  },
  {
    "page": "Accordion",
    "href": "/docs/components/accordion",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Accordion",
    "href": "/docs/components/accordion",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Accordion",
    "href": "/docs/components/accordion",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Accordion",
    "href": "/docs/components/accordion",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Accordion",
    "href": "/docs/components/accordion",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Accordion",
    "href": "/docs/components/accordion",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Accordion",
    "href": "/docs/components/accordion",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Accordion",
    "href": "/docs/components/accordion",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Accordion",
    "href": "/docs/components/accordion",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Accordion",
    "href": "/docs/components/accordion",
    "id": "type",
    "title": "Type"
  },
  {
    "page": "Accordion",
    "href": "/docs/components/accordion",
    "id": "size",
    "title": "Size"
  },
  {
    "page": "Accordion",
    "href": "/docs/components/accordion",
    "id": "icon",
    "title": "Icon đầu và hành động"
  },
  {
    "page": "Accordion",
    "href": "/docs/components/accordion",
    "id": "disabled",
    "title": "Disabled"
  },
  {
    "page": "Activity gauge",
    "href": "/docs/components/activity-gauge",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Activity gauge",
    "href": "/docs/components/activity-gauge",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Activity gauge",
    "href": "/docs/components/activity-gauge",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Activity gauge",
    "href": "/docs/components/activity-gauge",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Activity gauge",
    "href": "/docs/components/activity-gauge",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Activity gauge",
    "href": "/docs/components/activity-gauge",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Activity gauge",
    "href": "/docs/components/activity-gauge",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Activity gauge",
    "href": "/docs/components/activity-gauge",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Activity gauge",
    "href": "/docs/components/activity-gauge",
    "id": "size",
    "title": "Size"
  },
  {
    "page": "Activity gauge",
    "href": "/docs/components/activity-gauge",
    "id": "legend",
    "title": "Chú thích có số, bên phải"
  },
  {
    "page": "Alert",
    "href": "/docs/components/alert",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Alert",
    "href": "/docs/components/alert",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Alert",
    "href": "/docs/components/alert",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Alert",
    "href": "/docs/components/alert",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Alert",
    "href": "/docs/components/alert",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Alert",
    "href": "/docs/components/alert",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Alert",
    "href": "/docs/components/alert",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Alert",
    "href": "/docs/components/alert",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Alert",
    "href": "/docs/components/alert",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Alert",
    "href": "/docs/components/alert",
    "id": "intent",
    "title": "Intent"
  },
  {
    "page": "Alert",
    "href": "/docs/components/alert",
    "id": "lighter",
    "title": "Lighter"
  },
  {
    "page": "Alert",
    "href": "/docs/components/alert",
    "id": "actions",
    "title": "Hành động, nút X"
  },
  {
    "page": "Alert",
    "href": "/docs/components/alert",
    "id": "full-width",
    "title": "Full width"
  },
  {
    "page": "Alert",
    "href": "/docs/components/alert",
    "id": "banner",
    "title": "Banner"
  },
  {
    "page": "Alert dialog",
    "href": "/docs/components/alert-dialog",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Alert dialog",
    "href": "/docs/components/alert-dialog",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Alert dialog",
    "href": "/docs/components/alert-dialog",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Alert dialog",
    "href": "/docs/components/alert-dialog",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Alert dialog",
    "href": "/docs/components/alert-dialog",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Alert dialog",
    "href": "/docs/components/alert-dialog",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Alert dialog",
    "href": "/docs/components/alert-dialog",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Alert dialog",
    "href": "/docs/components/alert-dialog",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Alert dialog",
    "href": "/docs/components/alert-dialog",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Alert dialog",
    "href": "/docs/components/alert-dialog",
    "id": "basic",
    "title": "Xác nhận xoá"
  },
  {
    "page": "Alert dialog",
    "href": "/docs/components/alert-dialog",
    "id": "type",
    "title": "Type"
  },
  {
    "page": "Alert dialog",
    "href": "/docs/components/alert-dialog",
    "id": "vertical",
    "title": "Vertical"
  },
  {
    "page": "Alert dialog",
    "href": "/docs/components/alert-dialog",
    "id": "mobile",
    "title": "Mobile"
  },
  {
    "page": "Alert dialog",
    "href": "/docs/components/alert-dialog",
    "id": "neutral",
    "title": "Icon trung tính"
  },
  {
    "page": "App bar",
    "href": "/docs/components/app-bar",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "App bar",
    "href": "/docs/components/app-bar",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "App bar",
    "href": "/docs/components/app-bar",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "App bar",
    "href": "/docs/components/app-bar",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "App bar",
    "href": "/docs/components/app-bar",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "App bar",
    "href": "/docs/components/app-bar",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "App bar",
    "href": "/docs/components/app-bar",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "App bar",
    "href": "/docs/components/app-bar",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "App bar",
    "href": "/docs/components/app-bar",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "App bar",
    "href": "/docs/components/app-bar",
    "id": "ios",
    "title": "iOS"
  },
  {
    "page": "App bar",
    "href": "/docs/components/app-bar",
    "id": "material",
    "title": "Material"
  },
  {
    "page": "App bar",
    "href": "/docs/components/app-bar",
    "id": "android",
    "title": "Android"
  },
  {
    "page": "App bar",
    "href": "/docs/components/app-bar",
    "id": "accessory",
    "title": "Phần dưới tiêu đề"
  },
  {
    "page": "App bar",
    "href": "/docs/components/app-bar",
    "id": "modal",
    "title": "Trong thẻ modal"
  },
  {
    "page": "Area chart",
    "href": "/docs/components/area-chart",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Area chart",
    "href": "/docs/components/area-chart",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Area chart",
    "href": "/docs/components/area-chart",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Area chart",
    "href": "/docs/components/area-chart",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Area chart",
    "href": "/docs/components/area-chart",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Area chart",
    "href": "/docs/components/area-chart",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Area chart",
    "href": "/docs/components/area-chart",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Area chart",
    "href": "/docs/components/area-chart",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Area chart",
    "href": "/docs/components/area-chart",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Area chart",
    "href": "/docs/components/area-chart",
    "id": "type",
    "title": "Cạnh nhau"
  },
  {
    "page": "Area chart",
    "href": "/docs/components/area-chart",
    "id": "stacked",
    "title": "Cộng dồn"
  },
  {
    "page": "Area chart",
    "href": "/docs/components/area-chart",
    "id": "percent",
    "title": "Tỉ lệ 100%"
  },
  {
    "page": "Area chart",
    "href": "/docs/components/area-chart",
    "id": "marks",
    "title": "So kỳ trước, mục tiêu, mốc"
  },
  {
    "page": "Aspect ratio",
    "href": "/docs/components/aspect-ratio",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Aspect ratio",
    "href": "/docs/components/aspect-ratio",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Aspect ratio",
    "href": "/docs/components/aspect-ratio",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Aspect ratio",
    "href": "/docs/components/aspect-ratio",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Aspect ratio",
    "href": "/docs/components/aspect-ratio",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Aspect ratio",
    "href": "/docs/components/aspect-ratio",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Aspect ratio",
    "href": "/docs/components/aspect-ratio",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Aspect ratio",
    "href": "/docs/components/aspect-ratio",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Aspect ratio",
    "href": "/docs/components/aspect-ratio",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Aspect ratio",
    "href": "/docs/components/aspect-ratio",
    "id": "ratio",
    "title": "Ratio"
  },
  {
    "page": "Aspect ratio",
    "href": "/docs/components/aspect-ratio",
    "id": "video",
    "title": "Video 16:9"
  },
  {
    "page": "Aspect ratio",
    "href": "/docs/components/aspect-ratio",
    "id": "rounded",
    "title": "Không bo góc"
  },
  {
    "page": "Assistant message",
    "href": "/docs/components/assistant-message",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Assistant message",
    "href": "/docs/components/assistant-message",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Assistant message",
    "href": "/docs/components/assistant-message",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Assistant message",
    "href": "/docs/components/assistant-message",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Assistant message",
    "href": "/docs/components/assistant-message",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Assistant message",
    "href": "/docs/components/assistant-message",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Assistant message",
    "href": "/docs/components/assistant-message",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Assistant message",
    "href": "/docs/components/assistant-message",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Assistant message",
    "href": "/docs/components/assistant-message",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Assistant message",
    "href": "/docs/components/assistant-message",
    "id": "conversation",
    "title": "Hội thoại"
  },
  {
    "page": "Assistant message",
    "href": "/docs/components/assistant-message",
    "id": "states",
    "title": "Trạng thái"
  },
  {
    "page": "Attachment",
    "href": "/docs/components/attachment",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Attachment",
    "href": "/docs/components/attachment",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Attachment",
    "href": "/docs/components/attachment",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Attachment",
    "href": "/docs/components/attachment",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Attachment",
    "href": "/docs/components/attachment",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Attachment",
    "href": "/docs/components/attachment",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Attachment",
    "href": "/docs/components/attachment",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Attachment",
    "href": "/docs/components/attachment",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Attachment",
    "href": "/docs/components/attachment",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Attachment",
    "href": "/docs/components/attachment",
    "id": "type",
    "title": "Type"
  },
  {
    "page": "Attachment",
    "href": "/docs/components/attachment",
    "id": "status",
    "title": "Đang tải lên, tải hỏng"
  },
  {
    "page": "Attachment",
    "href": "/docs/components/attachment",
    "id": "preview",
    "title": "Mở xem trước"
  },
  {
    "page": "Attachment",
    "href": "/docs/components/attachment",
    "id": "prompt",
    "title": "Trong Prompt input"
  },
  {
    "page": "Audio player",
    "href": "/docs/components/audio-player",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Audio player",
    "href": "/docs/components/audio-player",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Audio player",
    "href": "/docs/components/audio-player",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Audio player",
    "href": "/docs/components/audio-player",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Audio player",
    "href": "/docs/components/audio-player",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Audio player",
    "href": "/docs/components/audio-player",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Audio player",
    "href": "/docs/components/audio-player",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Audio player",
    "href": "/docs/components/audio-player",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Audio player",
    "href": "/docs/components/audio-player",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Audio player",
    "href": "/docs/components/audio-player",
    "id": "waveform",
    "title": "Dạng sóng"
  },
  {
    "page": "Audio player",
    "href": "/docs/components/audio-player",
    "id": "slider",
    "title": "Thanh trượt"
  },
  {
    "page": "Audio player",
    "href": "/docs/components/audio-player",
    "id": "voice",
    "title": "Tin nhắn thoại"
  },
  {
    "page": "Audio player",
    "href": "/docs/components/audio-player",
    "id": "file",
    "title": "Đọc sóng từ tệp"
  },
  {
    "page": "Avatar",
    "href": "/docs/components/avatar",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Avatar",
    "href": "/docs/components/avatar",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Avatar",
    "href": "/docs/components/avatar",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Avatar",
    "href": "/docs/components/avatar",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Avatar",
    "href": "/docs/components/avatar",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Avatar",
    "href": "/docs/components/avatar",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Avatar",
    "href": "/docs/components/avatar",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Avatar",
    "href": "/docs/components/avatar",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Avatar",
    "href": "/docs/components/avatar",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Avatar",
    "href": "/docs/components/avatar",
    "id": "content",
    "title": "Ảnh, chữ viết tắt, hình giữ chỗ"
  },
  {
    "page": "Avatar",
    "href": "/docs/components/avatar",
    "id": "size",
    "title": "Size"
  },
  {
    "page": "Avatar",
    "href": "/docs/components/avatar",
    "id": "shape",
    "title": "Shape"
  },
  {
    "page": "Avatar",
    "href": "/docs/components/avatar",
    "id": "color",
    "title": "Màu chữ viết tắt"
  },
  {
    "page": "Avatar",
    "href": "/docs/components/avatar",
    "id": "status",
    "title": "Trạng thái"
  },
  {
    "page": "Avatar",
    "href": "/docs/components/avatar",
    "id": "badge-icon",
    "title": "Badge icon"
  },
  {
    "page": "Avatar",
    "href": "/docs/components/avatar",
    "id": "label-group",
    "title": "Avatar kèm tên"
  },
  {
    "page": "Avatar",
    "href": "/docs/components/avatar",
    "id": "profile",
    "title": "Ảnh hồ sơ"
  },
  {
    "page": "Avatar group",
    "href": "/docs/components/avatar-group",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Avatar group",
    "href": "/docs/components/avatar-group",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Avatar group",
    "href": "/docs/components/avatar-group",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Avatar group",
    "href": "/docs/components/avatar-group",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Avatar group",
    "href": "/docs/components/avatar-group",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Avatar group",
    "href": "/docs/components/avatar-group",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Avatar group",
    "href": "/docs/components/avatar-group",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Avatar group",
    "href": "/docs/components/avatar-group",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Avatar group",
    "href": "/docs/components/avatar-group",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Avatar group",
    "href": "/docs/components/avatar-group",
    "id": "default",
    "title": "Mặc định"
  },
  {
    "page": "Avatar group",
    "href": "/docs/components/avatar-group",
    "id": "size",
    "title": "Size"
  },
  {
    "page": "Avatar group",
    "href": "/docs/components/avatar-group",
    "id": "compact",
    "title": "Compact"
  },
  {
    "page": "Avatar group",
    "href": "/docs/components/avatar-group",
    "id": "add-disabled",
    "title": "Nút thêm bị khoá"
  },
  {
    "page": "Badge",
    "href": "/docs/components/badge",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Badge",
    "href": "/docs/components/badge",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Badge",
    "href": "/docs/components/badge",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Badge",
    "href": "/docs/components/badge",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Badge",
    "href": "/docs/components/badge",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Badge",
    "href": "/docs/components/badge",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Badge",
    "href": "/docs/components/badge",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Badge",
    "href": "/docs/components/badge",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Badge",
    "href": "/docs/components/badge",
    "id": "types",
    "title": "Type và color"
  },
  {
    "page": "Badge",
    "href": "/docs/components/badge",
    "id": "content",
    "title": "Nội dung phụ"
  },
  {
    "page": "Badge",
    "href": "/docs/components/badge",
    "id": "size",
    "title": "Size"
  },
  {
    "page": "Badge",
    "href": "/docs/components/badge",
    "id": "remove",
    "title": "Nút xoá"
  },
  {
    "page": "Badge duo",
    "href": "/docs/components/badge-duo",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Badge duo",
    "href": "/docs/components/badge-duo",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Badge duo",
    "href": "/docs/components/badge-duo",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Badge duo",
    "href": "/docs/components/badge-duo",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Badge duo",
    "href": "/docs/components/badge-duo",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Badge duo",
    "href": "/docs/components/badge-duo",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Badge duo",
    "href": "/docs/components/badge-duo",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Badge duo",
    "href": "/docs/components/badge-duo",
    "id": "color",
    "title": "Color"
  },
  {
    "page": "Badge duo",
    "href": "/docs/components/badge-duo",
    "id": "examples-list",
    "title": "Ví dụ"
  },
  {
    "page": "Badge group",
    "href": "/docs/components/badge-group",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Badge group",
    "href": "/docs/components/badge-group",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Badge group",
    "href": "/docs/components/badge-group",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Badge group",
    "href": "/docs/components/badge-group",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Badge group",
    "href": "/docs/components/badge-group",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Badge group",
    "href": "/docs/components/badge-group",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Badge group",
    "href": "/docs/components/badge-group",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Badge group",
    "href": "/docs/components/badge-group",
    "id": "pill-color",
    "title": "Pill color"
  },
  {
    "page": "Badge group",
    "href": "/docs/components/badge-group",
    "id": "badge-modern",
    "title": "Badge modern"
  },
  {
    "page": "Badge group",
    "href": "/docs/components/badge-group",
    "id": "size",
    "title": "Size và mũi tên"
  },
  {
    "page": "Bar chart",
    "href": "/docs/components/bar-chart",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Bar chart",
    "href": "/docs/components/bar-chart",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Bar chart",
    "href": "/docs/components/bar-chart",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Bar chart",
    "href": "/docs/components/bar-chart",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Bar chart",
    "href": "/docs/components/bar-chart",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Bar chart",
    "href": "/docs/components/bar-chart",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Bar chart",
    "href": "/docs/components/bar-chart",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Bar chart",
    "href": "/docs/components/bar-chart",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Bar chart",
    "href": "/docs/components/bar-chart",
    "id": "type",
    "title": "Cạnh nhau"
  },
  {
    "page": "Bar chart",
    "href": "/docs/components/bar-chart",
    "id": "stacked",
    "title": "Chồng, có sọc và nhãn"
  },
  {
    "page": "Bar chart",
    "href": "/docs/components/bar-chart",
    "id": "percent",
    "title": "Tỉ lệ 100%"
  },
  {
    "page": "Bar chart",
    "href": "/docs/components/bar-chart",
    "id": "highlight",
    "title": "Làm nổi một chuỗi"
  },
  {
    "page": "Bar chart",
    "href": "/docs/components/bar-chart",
    "id": "horizontal",
    "title": "Nằm ngang"
  },
  {
    "page": "Bar list",
    "href": "/docs/components/bar-list",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Bar list",
    "href": "/docs/components/bar-list",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Bar list",
    "href": "/docs/components/bar-list",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Bar list",
    "href": "/docs/components/bar-list",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Bar list",
    "href": "/docs/components/bar-list",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Bar list",
    "href": "/docs/components/bar-list",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Bar list",
    "href": "/docs/components/bar-list",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Bar list",
    "href": "/docs/components/bar-list",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Bar list",
    "href": "/docs/components/bar-list",
    "id": "basic",
    "title": "Cơ bản"
  },
  {
    "page": "Bar list",
    "href": "/docs/components/bar-list",
    "id": "link",
    "title": "Icon và link"
  },
  {
    "page": "Bar list",
    "href": "/docs/components/bar-list",
    "id": "select",
    "title": "Bấm để lọc"
  },
  {
    "page": "Box plot",
    "href": "/docs/components/box-plot",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Box plot",
    "href": "/docs/components/box-plot",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Box plot",
    "href": "/docs/components/box-plot",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Box plot",
    "href": "/docs/components/box-plot",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Box plot",
    "href": "/docs/components/box-plot",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Box plot",
    "href": "/docs/components/box-plot",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Box plot",
    "href": "/docs/components/box-plot",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Box plot",
    "href": "/docs/components/box-plot",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Box plot",
    "href": "/docs/components/box-plot",
    "id": "summary",
    "title": "Tính sẵn ở máy chủ"
  },
  {
    "page": "Box plot",
    "href": "/docs/components/box-plot",
    "id": "raw",
    "title": "Số thô, hai chuỗi"
  },
  {
    "page": "Breadcrumb",
    "href": "/docs/components/breadcrumb",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Breadcrumb",
    "href": "/docs/components/breadcrumb",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Breadcrumb",
    "href": "/docs/components/breadcrumb",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Breadcrumb",
    "href": "/docs/components/breadcrumb",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Breadcrumb",
    "href": "/docs/components/breadcrumb",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Breadcrumb",
    "href": "/docs/components/breadcrumb",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Breadcrumb",
    "href": "/docs/components/breadcrumb",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Breadcrumb",
    "href": "/docs/components/breadcrumb",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Breadcrumb",
    "href": "/docs/components/breadcrumb",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Breadcrumb",
    "href": "/docs/components/breadcrumb",
    "id": "basic",
    "title": "Cơ bản"
  },
  {
    "page": "Breadcrumb",
    "href": "/docs/components/breadcrumb",
    "id": "separator",
    "title": "Gạch chéo"
  },
  {
    "page": "Breadcrumb",
    "href": "/docs/components/breadcrumb",
    "id": "type",
    "title": "Kiểu"
  },
  {
    "page": "Breadcrumb",
    "href": "/docs/components/breadcrumb",
    "id": "ellipsis",
    "title": "Đường dẫn dài"
  },
  {
    "page": "Breadcrumb",
    "href": "/docs/components/breadcrumb",
    "id": "dropdown",
    "title": "Chọn tại chỗ"
  },
  {
    "page": "Breadcrumb",
    "href": "/docs/components/breadcrumb",
    "id": "mobile",
    "title": "Mobile"
  },
  {
    "page": "Bubble",
    "href": "/docs/components/bubble",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Bubble",
    "href": "/docs/components/bubble",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Bubble",
    "href": "/docs/components/bubble",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Bubble",
    "href": "/docs/components/bubble",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Bubble",
    "href": "/docs/components/bubble",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Bubble",
    "href": "/docs/components/bubble",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Bubble",
    "href": "/docs/components/bubble",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Bubble",
    "href": "/docs/components/bubble",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Bubble",
    "href": "/docs/components/bubble",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Bubble",
    "href": "/docs/components/bubble",
    "id": "conversation",
    "title": "Hội thoại"
  },
  {
    "page": "Bubble",
    "href": "/docs/components/bubble",
    "id": "media",
    "title": "Media"
  },
  {
    "page": "Bubble",
    "href": "/docs/components/bubble",
    "id": "reaction",
    "title": "Reaction"
  },
  {
    "page": "Bubble",
    "href": "/docs/components/bubble",
    "id": "reaction-picker",
    "title": "Reaction picker"
  },
  {
    "page": "Bullet chart",
    "href": "/docs/components/bullet-chart",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Bullet chart",
    "href": "/docs/components/bullet-chart",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Bullet chart",
    "href": "/docs/components/bullet-chart",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Bullet chart",
    "href": "/docs/components/bullet-chart",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Bullet chart",
    "href": "/docs/components/bullet-chart",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Bullet chart",
    "href": "/docs/components/bullet-chart",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Bullet chart",
    "href": "/docs/components/bullet-chart",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Bullet chart",
    "href": "/docs/components/bullet-chart",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Bullet chart",
    "href": "/docs/components/bullet-chart",
    "id": "size",
    "title": "Size"
  },
  {
    "page": "Bullet chart",
    "href": "/docs/components/bullet-chart",
    "id": "list",
    "title": "Nhiều chỉ số"
  },
  {
    "page": "Button",
    "href": "/docs/components/button",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Button",
    "href": "/docs/components/button",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Button",
    "href": "/docs/components/button",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Button",
    "href": "/docs/components/button",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Button",
    "href": "/docs/components/button",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Button",
    "href": "/docs/components/button",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Button",
    "href": "/docs/components/button",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Button",
    "href": "/docs/components/button",
    "id": "hierarchy",
    "title": "Hierarchy"
  },
  {
    "page": "Button",
    "href": "/docs/components/button",
    "id": "on-media",
    "title": "Trên ảnh, video, nội dung cuộn"
  },
  {
    "page": "Button",
    "href": "/docs/components/button",
    "id": "tone",
    "title": "Tone danger"
  },
  {
    "page": "Button",
    "href": "/docs/components/button",
    "id": "tactile",
    "title": "Tactile"
  },
  {
    "page": "Button",
    "href": "/docs/components/button",
    "id": "size",
    "title": "Size"
  },
  {
    "page": "Button",
    "href": "/docs/components/button",
    "id": "state",
    "title": "Disabled, loading"
  },
  {
    "page": "Button",
    "href": "/docs/components/button",
    "id": "radius-mode",
    "title": "Mode ultra-rounded"
  },
  {
    "page": "Button",
    "href": "/docs/components/button",
    "id": "link",
    "title": "Link có hình nút"
  },
  {
    "page": "Button group",
    "href": "/docs/components/button-group",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Button group",
    "href": "/docs/components/button-group",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Button group",
    "href": "/docs/components/button-group",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Button group",
    "href": "/docs/components/button-group",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Button group",
    "href": "/docs/components/button-group",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Button group",
    "href": "/docs/components/button-group",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Button group",
    "href": "/docs/components/button-group",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Button group",
    "href": "/docs/components/button-group",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Button group",
    "href": "/docs/components/button-group",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Button group",
    "href": "/docs/components/button-group",
    "id": "basic",
    "title": "Cơ bản"
  },
  {
    "page": "Button group",
    "href": "/docs/components/button-group",
    "id": "size",
    "title": "Size"
  },
  {
    "page": "Button group",
    "href": "/docs/components/button-group",
    "id": "leading",
    "title": "Icon trước chữ"
  },
  {
    "page": "Button group",
    "href": "/docs/components/button-group",
    "id": "icon-only",
    "title": "Chỉ icon"
  },
  {
    "page": "Button group",
    "href": "/docs/components/button-group",
    "id": "stepper",
    "title": "Tăng giảm"
  },
  {
    "page": "Button group",
    "href": "/docs/components/button-group",
    "id": "split",
    "title": "Nút tách có menu"
  },
  {
    "page": "Button group",
    "href": "/docs/components/button-group",
    "id": "pressed",
    "title": "Nút bật tắt"
  },
  {
    "page": "Button group",
    "href": "/docs/components/button-group",
    "id": "vertical",
    "title": "Dọc"
  },
  {
    "page": "Button utility",
    "href": "/docs/components/button-utility",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Button utility",
    "href": "/docs/components/button-utility",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Button utility",
    "href": "/docs/components/button-utility",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Button utility",
    "href": "/docs/components/button-utility",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Button utility",
    "href": "/docs/components/button-utility",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Button utility",
    "href": "/docs/components/button-utility",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Button utility",
    "href": "/docs/components/button-utility",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Button utility",
    "href": "/docs/components/button-utility",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Button utility",
    "href": "/docs/components/button-utility",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Button utility",
    "href": "/docs/components/button-utility",
    "id": "size",
    "title": "Size"
  },
  {
    "page": "Button utility",
    "href": "/docs/components/button-utility",
    "id": "hierarchy",
    "title": "Hierarchy"
  },
  {
    "page": "Button utility",
    "href": "/docs/components/button-utility",
    "id": "toolbar",
    "title": "Thanh công cụ"
  },
  {
    "page": "Button utility",
    "href": "/docs/components/button-utility",
    "id": "row",
    "title": "Trong hàng bảng"
  },
  {
    "page": "Button utility",
    "href": "/docs/components/button-utility",
    "id": "elevated",
    "title": "Trên canvas"
  },
  {
    "page": "Button utility",
    "href": "/docs/components/button-utility",
    "id": "disabled",
    "title": "Khoá"
  },
  {
    "page": "Calendar",
    "href": "/docs/components/calendar",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Calendar",
    "href": "/docs/components/calendar",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Calendar",
    "href": "/docs/components/calendar",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Calendar",
    "href": "/docs/components/calendar",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Calendar",
    "href": "/docs/components/calendar",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Calendar",
    "href": "/docs/components/calendar",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Calendar",
    "href": "/docs/components/calendar",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Calendar",
    "href": "/docs/components/calendar",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Calendar",
    "href": "/docs/components/calendar",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Calendar",
    "href": "/docs/components/calendar",
    "id": "single",
    "title": "Một ngày"
  },
  {
    "page": "Calendar",
    "href": "/docs/components/calendar",
    "id": "multiple",
    "title": "Nhiều ngày"
  },
  {
    "page": "Calendar",
    "href": "/docs/components/calendar",
    "id": "range",
    "title": "Khoảng ngày, hai tháng"
  },
  {
    "page": "Calendar",
    "href": "/docs/components/calendar",
    "id": "small",
    "title": "Cỡ sm, ngày khoá"
  },
  {
    "page": "Calendar",
    "href": "/docs/components/calendar",
    "id": "day-content",
    "title": "Nội dung trong ô ngày"
  },
  {
    "page": "Calendar",
    "href": "/docs/components/calendar",
    "id": "week-numbers",
    "title": "Số tuần"
  },
  {
    "page": "Calendar",
    "href": "/docs/components/calendar",
    "id": "events",
    "title": "Ngày có sự kiện, header tĩnh"
  },
  {
    "page": "Candlestick chart",
    "href": "/docs/components/candlestick-chart",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Candlestick chart",
    "href": "/docs/components/candlestick-chart",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Candlestick chart",
    "href": "/docs/components/candlestick-chart",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Candlestick chart",
    "href": "/docs/components/candlestick-chart",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Candlestick chart",
    "href": "/docs/components/candlestick-chart",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Candlestick chart",
    "href": "/docs/components/candlestick-chart",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Candlestick chart",
    "href": "/docs/components/candlestick-chart",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Candlestick chart",
    "href": "/docs/components/candlestick-chart",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Candlestick chart",
    "href": "/docs/components/candlestick-chart",
    "id": "basic",
    "title": "Cơ bản"
  },
  {
    "page": "Candlestick chart",
    "href": "/docs/components/candlestick-chart",
    "id": "volume",
    "title": "Khối lượng giao dịch"
  },
  {
    "page": "Candlestick chart",
    "href": "/docs/components/candlestick-chart",
    "id": "marks",
    "title": "Giá mục tiêu và mốc"
  },
  {
    "page": "Candlestick chart",
    "href": "/docs/components/candlestick-chart",
    "id": "market",
    "title": "Màu theo thị trường"
  },
  {
    "page": "Card",
    "href": "/docs/components/card",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Card",
    "href": "/docs/components/card",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Card",
    "href": "/docs/components/card",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Card",
    "href": "/docs/components/card",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Card",
    "href": "/docs/components/card",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Card",
    "href": "/docs/components/card",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Card",
    "href": "/docs/components/card",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Card",
    "href": "/docs/components/card",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Card",
    "href": "/docs/components/card",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Card",
    "href": "/docs/components/card",
    "id": "variant",
    "title": "Variant"
  },
  {
    "page": "Card",
    "href": "/docs/components/card",
    "id": "size",
    "title": "Size"
  },
  {
    "page": "Card",
    "href": "/docs/components/card",
    "id": "header-footer",
    "title": "Header có hành động và footer"
  },
  {
    "page": "Card",
    "href": "/docs/components/card",
    "id": "header-mobile",
    "title": "Header có avatar, nút, menu"
  },
  {
    "page": "Card",
    "href": "/docs/components/card",
    "id": "corner-action",
    "title": "Menu góc thẻ không header"
  },
  {
    "page": "Card",
    "href": "/docs/components/card",
    "id": "brand",
    "title": "Trên nền brand"
  },
  {
    "page": "Card",
    "href": "/docs/components/card",
    "id": "interactive",
    "title": "Bấm được và đang chọn"
  },
  {
    "page": "Carousel",
    "href": "/docs/components/carousel",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Carousel",
    "href": "/docs/components/carousel",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Carousel",
    "href": "/docs/components/carousel",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Carousel",
    "href": "/docs/components/carousel",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Carousel",
    "href": "/docs/components/carousel",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Carousel",
    "href": "/docs/components/carousel",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Carousel",
    "href": "/docs/components/carousel",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Carousel",
    "href": "/docs/components/carousel",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Carousel",
    "href": "/docs/components/carousel",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Carousel",
    "href": "/docs/components/carousel",
    "id": "both",
    "title": "Nút và chấm"
  },
  {
    "page": "Carousel",
    "href": "/docs/components/carousel",
    "id": "framed",
    "title": "Chấm trên ảnh, cỡ lg"
  },
  {
    "page": "Carousel",
    "href": "/docs/components/carousel",
    "id": "multiple",
    "title": "Nhiều slide cùng lúc"
  },
  {
    "page": "Carousel",
    "href": "/docs/components/carousel",
    "id": "on-brand",
    "title": "Trên nền brand"
  },
  {
    "page": "Carousel",
    "href": "/docs/components/carousel",
    "id": "vertical",
    "title": "Dọc"
  },
  {
    "page": "Carousel",
    "href": "/docs/components/carousel",
    "id": "autoplay",
    "title": "Tự chạy"
  },
  {
    "page": "Category bar",
    "href": "/docs/components/category-bar",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Category bar",
    "href": "/docs/components/category-bar",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Category bar",
    "href": "/docs/components/category-bar",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Category bar",
    "href": "/docs/components/category-bar",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Category bar",
    "href": "/docs/components/category-bar",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Category bar",
    "href": "/docs/components/category-bar",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Category bar",
    "href": "/docs/components/category-bar",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Category bar",
    "href": "/docs/components/category-bar",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Category bar",
    "href": "/docs/components/category-bar",
    "id": "parts",
    "title": "Tỉ trọng"
  },
  {
    "page": "Category bar",
    "href": "/docs/components/category-bar",
    "id": "marker",
    "title": "Thang điểm"
  },
  {
    "page": "Chain of thought",
    "href": "/docs/components/chain-of-thought",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Chain of thought",
    "href": "/docs/components/chain-of-thought",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Chain of thought",
    "href": "/docs/components/chain-of-thought",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Chain of thought",
    "href": "/docs/components/chain-of-thought",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Chain of thought",
    "href": "/docs/components/chain-of-thought",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Chain of thought",
    "href": "/docs/components/chain-of-thought",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Chain of thought",
    "href": "/docs/components/chain-of-thought",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Chain of thought",
    "href": "/docs/components/chain-of-thought",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Chain of thought",
    "href": "/docs/components/chain-of-thought",
    "id": "demo",
    "title": "Demo"
  },
  {
    "page": "Chart",
    "href": "/docs/components/chart",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Chart",
    "href": "/docs/components/chart",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Chart",
    "href": "/docs/components/chart",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Chart",
    "href": "/docs/components/chart",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Chart",
    "href": "/docs/components/chart",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Chart",
    "href": "/docs/components/chart",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Chart",
    "href": "/docs/components/chart",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Chart",
    "href": "/docs/components/chart",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Chart",
    "href": "/docs/components/chart",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Chart",
    "href": "/docs/components/chart",
    "id": "compose",
    "title": "Tự ghép với Recharts"
  },
  {
    "page": "Chart",
    "href": "/docs/components/chart",
    "id": "color",
    "title": "Màu"
  },
  {
    "page": "Chart",
    "href": "/docs/components/chart",
    "id": "legend",
    "title": "Nhiều chuỗi"
  },
  {
    "page": "Chart",
    "href": "/docs/components/chart",
    "id": "locale",
    "title": "Ngôn ngữ"
  },
  {
    "page": "Chart card",
    "href": "/docs/components/chart-card",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Chart card",
    "href": "/docs/components/chart-card",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Chart card",
    "href": "/docs/components/chart-card",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Chart card",
    "href": "/docs/components/chart-card",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Chart card",
    "href": "/docs/components/chart-card",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Chart card",
    "href": "/docs/components/chart-card",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Chart card",
    "href": "/docs/components/chart-card",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Chart card",
    "href": "/docs/components/chart-card",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Chart card",
    "href": "/docs/components/chart-card",
    "id": "default",
    "title": "Cơ bản"
  },
  {
    "page": "Chart card",
    "href": "/docs/components/chart-card",
    "id": "states",
    "title": "Trạng thái"
  },
  {
    "page": "Chat",
    "href": "/docs/components/chat",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Chat",
    "href": "/docs/components/chat",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Chat",
    "href": "/docs/components/chat",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Chat",
    "href": "/docs/components/chat",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Chat",
    "href": "/docs/components/chat",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Chat",
    "href": "/docs/components/chat",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Chat",
    "href": "/docs/components/chat",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Chat",
    "href": "/docs/components/chat",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Chat",
    "href": "/docs/components/chat",
    "id": "demo",
    "title": "Demo"
  },
  {
    "page": "Checkbox",
    "href": "/docs/components/checkbox",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Checkbox",
    "href": "/docs/components/checkbox",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Checkbox",
    "href": "/docs/components/checkbox",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Checkbox",
    "href": "/docs/components/checkbox",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Checkbox",
    "href": "/docs/components/checkbox",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Checkbox",
    "href": "/docs/components/checkbox",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Checkbox",
    "href": "/docs/components/checkbox",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Checkbox",
    "href": "/docs/components/checkbox",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Checkbox",
    "href": "/docs/components/checkbox",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Checkbox",
    "href": "/docs/components/checkbox",
    "id": "states",
    "title": "Trạng thái"
  },
  {
    "page": "Checkbox",
    "href": "/docs/components/checkbox",
    "id": "size",
    "title": "Size"
  },
  {
    "page": "Checkbox",
    "href": "/docs/components/checkbox",
    "id": "description",
    "title": "Có mô tả"
  },
  {
    "page": "Checkbox",
    "href": "/docs/components/checkbox",
    "id": "trailing",
    "title": "Dòng cài đặt"
  },
  {
    "page": "Checkbox",
    "href": "/docs/components/checkbox",
    "id": "disabled-invalid",
    "title": "Khoá và lỗi"
  },
  {
    "page": "Checkbox",
    "href": "/docs/components/checkbox",
    "id": "group",
    "title": "Nhóm"
  },
  {
    "page": "Checkbox",
    "href": "/docs/components/checkbox",
    "id": "select-all",
    "title": "Chọn tất cả"
  },
  {
    "page": "Checkbox group",
    "href": "/docs/components/checkbox-group",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Checkbox group",
    "href": "/docs/components/checkbox-group",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Checkbox group",
    "href": "/docs/components/checkbox-group",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Checkbox group",
    "href": "/docs/components/checkbox-group",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Checkbox group",
    "href": "/docs/components/checkbox-group",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Checkbox group",
    "href": "/docs/components/checkbox-group",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Checkbox group",
    "href": "/docs/components/checkbox-group",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Checkbox group",
    "href": "/docs/components/checkbox-group",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Checkbox group",
    "href": "/docs/components/checkbox-group",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Checkbox group",
    "href": "/docs/components/checkbox-group",
    "id": "vertical",
    "title": "Dọc"
  },
  {
    "page": "Checkbox group",
    "href": "/docs/components/checkbox-group",
    "id": "horizontal",
    "title": "Ngang"
  },
  {
    "page": "Checkbox group",
    "href": "/docs/components/checkbox-group",
    "id": "responsive",
    "title": "Responsive"
  },
  {
    "page": "Checkbox group",
    "href": "/docs/components/checkbox-group",
    "id": "size",
    "title": "Size"
  },
  {
    "page": "Checkbox group",
    "href": "/docs/components/checkbox-group",
    "id": "description",
    "title": "Có mô tả từng mục"
  },
  {
    "page": "Checkbox group",
    "href": "/docs/components/checkbox-group",
    "id": "invalid",
    "title": "Lỗi"
  },
  {
    "page": "Checkbox group",
    "href": "/docs/components/checkbox-group",
    "id": "disabled",
    "title": "Khoá"
  },
  {
    "page": "Checkbox group",
    "href": "/docs/components/checkbox-group",
    "id": "select-all",
    "title": "Chọn tất cả"
  },
  {
    "page": "Checkbox group",
    "href": "/docs/components/checkbox-group",
    "id": "form",
    "title": "Trong form"
  },
  {
    "page": "Checkpoint",
    "href": "/docs/components/checkpoint",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Checkpoint",
    "href": "/docs/components/checkpoint",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Checkpoint",
    "href": "/docs/components/checkpoint",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Checkpoint",
    "href": "/docs/components/checkpoint",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Checkpoint",
    "href": "/docs/components/checkpoint",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Checkpoint",
    "href": "/docs/components/checkpoint",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Checkpoint",
    "href": "/docs/components/checkpoint",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Checkpoint",
    "href": "/docs/components/checkpoint",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Checkpoint",
    "href": "/docs/components/checkpoint",
    "id": "demo",
    "title": "Demo"
  },
  {
    "page": "Chip",
    "href": "/docs/components/chip",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Chip",
    "href": "/docs/components/chip",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Chip",
    "href": "/docs/components/chip",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Chip",
    "href": "/docs/components/chip",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Chip",
    "href": "/docs/components/chip",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Chip",
    "href": "/docs/components/chip",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Chip",
    "href": "/docs/components/chip",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Chip",
    "href": "/docs/components/chip",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Chip",
    "href": "/docs/components/chip",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Chip",
    "href": "/docs/components/chip",
    "id": "group",
    "title": "Nhóm chọn nhiều"
  },
  {
    "page": "Chip",
    "href": "/docs/components/chip",
    "id": "single",
    "title": "Chọn một"
  },
  {
    "page": "Chip",
    "href": "/docs/components/chip",
    "id": "type",
    "title": "Type"
  },
  {
    "page": "Chip",
    "href": "/docs/components/chip",
    "id": "overlay",
    "title": "Trên ảnh, video"
  },
  {
    "page": "Chip",
    "href": "/docs/components/chip",
    "id": "size",
    "title": "Size"
  },
  {
    "page": "Chip",
    "href": "/docs/components/chip",
    "id": "avatar",
    "title": "Avatar"
  },
  {
    "page": "Chip",
    "href": "/docs/components/chip",
    "id": "scroll",
    "title": "Cuộn ngang"
  },
  {
    "page": "Chip",
    "href": "/docs/components/chip",
    "id": "suggestion",
    "title": "Suggestion chip"
  },
  {
    "page": "Chip",
    "href": "/docs/components/chip",
    "id": "dropdown",
    "title": "Dropdown chip"
  },
  {
    "page": "Choice card",
    "href": "/docs/components/choice-card",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Choice card",
    "href": "/docs/components/choice-card",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Choice card",
    "href": "/docs/components/choice-card",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Choice card",
    "href": "/docs/components/choice-card",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Choice card",
    "href": "/docs/components/choice-card",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Choice card",
    "href": "/docs/components/choice-card",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Choice card",
    "href": "/docs/components/choice-card",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Choice card",
    "href": "/docs/components/choice-card",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Choice card",
    "href": "/docs/components/choice-card",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Choice card",
    "href": "/docs/components/choice-card",
    "id": "radio",
    "title": "Chọn một"
  },
  {
    "page": "Choice card",
    "href": "/docs/components/choice-card",
    "id": "checkbox",
    "title": "Chọn nhiều"
  },
  {
    "page": "Choice card",
    "href": "/docs/components/choice-card",
    "id": "switch",
    "title": "Bật tắt ngay"
  },
  {
    "page": "Choice card",
    "href": "/docs/components/choice-card",
    "id": "media",
    "title": "Có hình minh hoạ"
  },
  {
    "page": "Choice card",
    "href": "/docs/components/choice-card",
    "id": "stacked",
    "title": "Thẻ gói giá (stacked)"
  },
  {
    "page": "Choice card",
    "href": "/docs/components/choice-card",
    "id": "size",
    "title": "Size"
  },
  {
    "page": "Close button",
    "href": "/docs/components/close-button",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Close button",
    "href": "/docs/components/close-button",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Close button",
    "href": "/docs/components/close-button",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Close button",
    "href": "/docs/components/close-button",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Close button",
    "href": "/docs/components/close-button",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Close button",
    "href": "/docs/components/close-button",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Close button",
    "href": "/docs/components/close-button",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Close button",
    "href": "/docs/components/close-button",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Close button",
    "href": "/docs/components/close-button",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Close button",
    "href": "/docs/components/close-button",
    "id": "size",
    "title": "Size"
  },
  {
    "page": "Close button",
    "href": "/docs/components/close-button",
    "id": "variant",
    "title": "Variant"
  },
  {
    "page": "Close button",
    "href": "/docs/components/close-button",
    "id": "disabled",
    "title": "Khoá"
  },
  {
    "page": "Code block",
    "href": "/docs/components/code-block",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Code block",
    "href": "/docs/components/code-block",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Code block",
    "href": "/docs/components/code-block",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Code block",
    "href": "/docs/components/code-block",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Code block",
    "href": "/docs/components/code-block",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Code block",
    "href": "/docs/components/code-block",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Code block",
    "href": "/docs/components/code-block",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Code block",
    "href": "/docs/components/code-block",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Code block",
    "href": "/docs/components/code-block",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Code block",
    "href": "/docs/components/code-block",
    "id": "horizontal",
    "title": "Horizontal"
  },
  {
    "page": "Code block",
    "href": "/docs/components/code-block",
    "id": "vertical",
    "title": "Vertical"
  },
  {
    "page": "Code block",
    "href": "/docs/components/code-block",
    "id": "tabs",
    "title": "Có tab"
  },
  {
    "page": "Code block",
    "href": "/docs/components/code-block",
    "id": "title",
    "title": "Tiêu đề"
  },
  {
    "page": "Code block",
    "href": "/docs/components/code-block",
    "id": "diff",
    "title": "Dòng thêm, dòng bớt"
  },
  {
    "page": "Code block",
    "href": "/docs/components/code-block",
    "id": "highlight",
    "title": "Dòng nổi bật, số dòng đầu"
  },
  {
    "page": "Code block",
    "href": "/docs/components/code-block",
    "id": "collapsible",
    "title": "Thu gọn"
  },
  {
    "page": "Code block",
    "href": "/docs/components/code-block",
    "id": "plain",
    "title": "Chữ trơn"
  },
  {
    "page": "Collapsible",
    "href": "/docs/components/collapsible",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Collapsible",
    "href": "/docs/components/collapsible",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Collapsible",
    "href": "/docs/components/collapsible",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Collapsible",
    "href": "/docs/components/collapsible",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Collapsible",
    "href": "/docs/components/collapsible",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Collapsible",
    "href": "/docs/components/collapsible",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Collapsible",
    "href": "/docs/components/collapsible",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Collapsible",
    "href": "/docs/components/collapsible",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Collapsible",
    "href": "/docs/components/collapsible",
    "id": "basic",
    "title": "Cơ bản"
  },
  {
    "page": "Collapsible",
    "href": "/docs/components/collapsible",
    "id": "default-open",
    "title": "Mở sẵn"
  },
  {
    "page": "Collapsible",
    "href": "/docs/components/collapsible",
    "id": "disabled",
    "title": "Disabled"
  },
  {
    "page": "Color picker",
    "href": "/docs/components/color-picker",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Color picker",
    "href": "/docs/components/color-picker",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Color picker",
    "href": "/docs/components/color-picker",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Color picker",
    "href": "/docs/components/color-picker",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Color picker",
    "href": "/docs/components/color-picker",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Color picker",
    "href": "/docs/components/color-picker",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Color picker",
    "href": "/docs/components/color-picker",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Color picker",
    "href": "/docs/components/color-picker",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Color picker",
    "href": "/docs/components/color-picker",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Color picker",
    "href": "/docs/components/color-picker",
    "id": "solid",
    "title": "Đầy đủ"
  },
  {
    "page": "Color picker",
    "href": "/docs/components/color-picker",
    "id": "dropdown",
    "title": "Dropdown"
  },
  {
    "page": "Color picker",
    "href": "/docs/components/color-picker",
    "id": "no-alpha",
    "title": "Không độ trong"
  },
  {
    "page": "Color picker",
    "href": "/docs/components/color-picker",
    "id": "palette",
    "title": "Bảng màu"
  },
  {
    "page": "Color picker",
    "href": "/docs/components/color-picker",
    "id": "modal",
    "title": "Hộp thoại"
  },
  {
    "page": "Color picker",
    "href": "/docs/components/color-picker",
    "id": "minimal",
    "title": "Minimal"
  },
  {
    "page": "Color picker",
    "href": "/docs/components/color-picker",
    "id": "fill",
    "title": "Màu, gradient hoặc ảnh"
  },
  {
    "page": "Color picker",
    "href": "/docs/components/color-picker",
    "id": "fill-dropdown",
    "title": "Dropdown có tab"
  },
  {
    "page": "Color picker",
    "href": "/docs/components/color-picker",
    "id": "gradient",
    "title": "Gradient"
  },
  {
    "page": "Color picker",
    "href": "/docs/components/color-picker",
    "id": "image",
    "title": "Ảnh"
  },
  {
    "page": "Color picker",
    "href": "/docs/components/color-picker",
    "id": "compact",
    "title": "Kiểu nhỏ"
  },
  {
    "page": "Color picker",
    "href": "/docs/components/color-picker",
    "id": "swatch-sets",
    "title": "Bộ màu chủ đề"
  },
  {
    "page": "Color swatch group",
    "href": "/docs/components/color-swatch-group",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Color swatch group",
    "href": "/docs/components/color-swatch-group",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Color swatch group",
    "href": "/docs/components/color-swatch-group",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Color swatch group",
    "href": "/docs/components/color-swatch-group",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Color swatch group",
    "href": "/docs/components/color-swatch-group",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Color swatch group",
    "href": "/docs/components/color-swatch-group",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Color swatch group",
    "href": "/docs/components/color-swatch-group",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Color swatch group",
    "href": "/docs/components/color-swatch-group",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Color swatch group",
    "href": "/docs/components/color-swatch-group",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Color swatch group",
    "href": "/docs/components/color-swatch-group",
    "id": "label-color",
    "title": "Màu nhãn"
  },
  {
    "page": "Color swatch group",
    "href": "/docs/components/color-swatch-group",
    "id": "sizes",
    "title": "Size"
  },
  {
    "page": "Color swatch group",
    "href": "/docs/components/color-swatch-group",
    "id": "invalid",
    "title": "Lỗi"
  },
  {
    "page": "Color swatch group",
    "href": "/docs/components/color-swatch-group",
    "id": "swatch",
    "title": "Ô màu đứng riêng"
  },
  {
    "page": "Combo chart",
    "href": "/docs/components/combo-chart",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Combo chart",
    "href": "/docs/components/combo-chart",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Combo chart",
    "href": "/docs/components/combo-chart",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Combo chart",
    "href": "/docs/components/combo-chart",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Combo chart",
    "href": "/docs/components/combo-chart",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Combo chart",
    "href": "/docs/components/combo-chart",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Combo chart",
    "href": "/docs/components/combo-chart",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Combo chart",
    "href": "/docs/components/combo-chart",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Combo chart",
    "href": "/docs/components/combo-chart",
    "id": "single",
    "title": "Một trục"
  },
  {
    "page": "Combo chart",
    "href": "/docs/components/combo-chart",
    "id": "dual",
    "title": "Hai trục"
  },
  {
    "page": "Combobox",
    "href": "/docs/components/combobox",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Combobox",
    "href": "/docs/components/combobox",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Combobox",
    "href": "/docs/components/combobox",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Combobox",
    "href": "/docs/components/combobox",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Combobox",
    "href": "/docs/components/combobox",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Combobox",
    "href": "/docs/components/combobox",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Combobox",
    "href": "/docs/components/combobox",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Combobox",
    "href": "/docs/components/combobox",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Combobox",
    "href": "/docs/components/combobox",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Combobox",
    "href": "/docs/components/combobox",
    "id": "basic",
    "title": "Cơ bản"
  },
  {
    "page": "Combobox",
    "href": "/docs/components/combobox",
    "id": "sizes",
    "title": "Cỡ"
  },
  {
    "page": "Combobox",
    "href": "/docs/components/combobox",
    "id": "shortcut",
    "title": "Phím tắt, chữ phụ, nút xoá"
  },
  {
    "page": "Combobox",
    "href": "/docs/components/combobox",
    "id": "multiple",
    "title": "Chọn nhiều"
  },
  {
    "page": "Combobox",
    "href": "/docs/components/combobox",
    "id": "trigger",
    "title": "Ô bấm, ô tìm trong bảng"
  },
  {
    "page": "Combobox",
    "href": "/docs/components/combobox",
    "id": "trigger-render",
    "title": "Mở từ nút"
  },
  {
    "page": "Combobox",
    "href": "/docs/components/combobox",
    "id": "dialog",
    "title": "Trong hộp thoại"
  },
  {
    "page": "Combobox",
    "href": "/docs/components/combobox",
    "id": "groups",
    "title": "Nhóm, nút mũi tên"
  },
  {
    "page": "Combobox",
    "href": "/docs/components/combobox",
    "id": "create",
    "title": "Tạo giá trị mới"
  },
  {
    "page": "Combobox",
    "href": "/docs/components/combobox",
    "id": "states",
    "title": "Lỗi, khoá"
  },
  {
    "page": "Command menu",
    "href": "/docs/components/command-menu",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Command menu",
    "href": "/docs/components/command-menu",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Command menu",
    "href": "/docs/components/command-menu",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Command menu",
    "href": "/docs/components/command-menu",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Command menu",
    "href": "/docs/components/command-menu",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Command menu",
    "href": "/docs/components/command-menu",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Command menu",
    "href": "/docs/components/command-menu",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Command menu",
    "href": "/docs/components/command-menu",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Command menu",
    "href": "/docs/components/command-menu",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Command menu",
    "href": "/docs/components/command-menu",
    "id": "dialog",
    "title": "Trong hộp thoại"
  },
  {
    "page": "Command menu",
    "href": "/docs/components/command-menu",
    "id": "inline",
    "title": "Đặt trên trang"
  },
  {
    "page": "Command menu",
    "href": "/docs/components/command-menu",
    "id": "stacked",
    "title": "Chữ phụ dưới nhãn"
  },
  {
    "page": "Confirmation",
    "href": "/docs/components/confirmation",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Confirmation",
    "href": "/docs/components/confirmation",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Confirmation",
    "href": "/docs/components/confirmation",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Confirmation",
    "href": "/docs/components/confirmation",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Confirmation",
    "href": "/docs/components/confirmation",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Confirmation",
    "href": "/docs/components/confirmation",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Confirmation",
    "href": "/docs/components/confirmation",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Confirmation",
    "href": "/docs/components/confirmation",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Confirmation",
    "href": "/docs/components/confirmation",
    "id": "demo",
    "title": "Demo"
  },
  {
    "page": "Content label",
    "href": "/docs/components/content-label",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Content label",
    "href": "/docs/components/content-label",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Content label",
    "href": "/docs/components/content-label",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Content label",
    "href": "/docs/components/content-label",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Content label",
    "href": "/docs/components/content-label",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Content label",
    "href": "/docs/components/content-label",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Content label",
    "href": "/docs/components/content-label",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Content label",
    "href": "/docs/components/content-label",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Content label",
    "href": "/docs/components/content-label",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Content label",
    "href": "/docs/components/content-label",
    "id": "settings",
    "title": "Danh sách cài đặt"
  },
  {
    "page": "Content label",
    "href": "/docs/components/content-label",
    "id": "removable",
    "title": "Thẻ có nút gỡ"
  },
  {
    "page": "Content label",
    "href": "/docs/components/content-label",
    "id": "size-container",
    "title": "Size và container"
  },
  {
    "page": "Context",
    "href": "/docs/components/context",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Context",
    "href": "/docs/components/context",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Context",
    "href": "/docs/components/context",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Context",
    "href": "/docs/components/context",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Context",
    "href": "/docs/components/context",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Context",
    "href": "/docs/components/context",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Context",
    "href": "/docs/components/context",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Context",
    "href": "/docs/components/context",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Context",
    "href": "/docs/components/context",
    "id": "demo",
    "title": "Demo"
  },
  {
    "page": "Context menu",
    "href": "/docs/components/context-menu",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Context menu",
    "href": "/docs/components/context-menu",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Context menu",
    "href": "/docs/components/context-menu",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Context menu",
    "href": "/docs/components/context-menu",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Context menu",
    "href": "/docs/components/context-menu",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Context menu",
    "href": "/docs/components/context-menu",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Context menu",
    "href": "/docs/components/context-menu",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Context menu",
    "href": "/docs/components/context-menu",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Context menu",
    "href": "/docs/components/context-menu",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Context menu",
    "href": "/docs/components/context-menu",
    "id": "basic",
    "title": "Cơ bản"
  },
  {
    "page": "Context menu",
    "href": "/docs/components/context-menu",
    "id": "checkbox-radio",
    "title": "Bật tắt, chọn một"
  },
  {
    "page": "Context menu",
    "href": "/docs/components/context-menu",
    "id": "mobile",
    "title": "Mobile (iOS)"
  },
  {
    "page": "Context menu",
    "href": "/docs/components/context-menu",
    "id": "preview",
    "title": "Thẻ xem trước"
  },
  {
    "page": "Count badge",
    "href": "/docs/components/count-badge",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Count badge",
    "href": "/docs/components/count-badge",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Count badge",
    "href": "/docs/components/count-badge",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Count badge",
    "href": "/docs/components/count-badge",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Count badge",
    "href": "/docs/components/count-badge",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Count badge",
    "href": "/docs/components/count-badge",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Count badge",
    "href": "/docs/components/count-badge",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Count badge",
    "href": "/docs/components/count-badge",
    "id": "type",
    "title": "Type và color"
  },
  {
    "page": "Count badge",
    "href": "/docs/components/count-badge",
    "id": "size",
    "title": "Size"
  },
  {
    "page": "Count badge",
    "href": "/docs/components/count-badge",
    "id": "ring",
    "title": "Trên icon"
  },
  {
    "page": "Date input",
    "href": "/docs/components/date-input",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Date input",
    "href": "/docs/components/date-input",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Date input",
    "href": "/docs/components/date-input",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Date input",
    "href": "/docs/components/date-input",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Date input",
    "href": "/docs/components/date-input",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Date input",
    "href": "/docs/components/date-input",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Date input",
    "href": "/docs/components/date-input",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Date input",
    "href": "/docs/components/date-input",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Date input",
    "href": "/docs/components/date-input",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Date input",
    "href": "/docs/components/date-input",
    "id": "field",
    "title": "Trong Field"
  },
  {
    "page": "Date input",
    "href": "/docs/components/date-input",
    "id": "range",
    "title": "Khoảng ngày"
  },
  {
    "page": "Date input",
    "href": "/docs/components/date-input",
    "id": "time",
    "title": "Kèm giờ, nút trợ giúp"
  },
  {
    "page": "Date input",
    "href": "/docs/components/date-input",
    "id": "sizes",
    "title": "Cỡ"
  },
  {
    "page": "Date input",
    "href": "/docs/components/date-input",
    "id": "states",
    "title": "Trạng thái"
  },
  {
    "page": "Date picker",
    "href": "/docs/components/date-picker",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Date picker",
    "href": "/docs/components/date-picker",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Date picker",
    "href": "/docs/components/date-picker",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Date picker",
    "href": "/docs/components/date-picker",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Date picker",
    "href": "/docs/components/date-picker",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Date picker",
    "href": "/docs/components/date-picker",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Date picker",
    "href": "/docs/components/date-picker",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Date picker",
    "href": "/docs/components/date-picker",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Date picker",
    "href": "/docs/components/date-picker",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Date picker",
    "href": "/docs/components/date-picker",
    "id": "single",
    "title": "Một ngày"
  },
  {
    "page": "Date picker",
    "href": "/docs/components/date-picker",
    "id": "range",
    "title": "Khoảng ngày"
  },
  {
    "page": "Date picker",
    "href": "/docs/components/date-picker",
    "id": "presets",
    "title": "Khoảng định sẵn"
  },
  {
    "page": "Date picker",
    "href": "/docs/components/date-picker",
    "id": "times",
    "title": "Ngày và giờ"
  },
  {
    "page": "Date picker",
    "href": "/docs/components/date-picker",
    "id": "modal",
    "title": "Modal"
  },
  {
    "page": "Date picker",
    "href": "/docs/components/date-picker",
    "id": "sheet",
    "title": "Sheet"
  },
  {
    "page": "Date picker",
    "href": "/docs/components/date-picker",
    "id": "auto",
    "title": "Theo cỡ màn hình"
  },
  {
    "page": "Date picker",
    "href": "/docs/components/date-picker",
    "id": "sizes",
    "title": "Cỡ"
  },
  {
    "page": "Date picker",
    "href": "/docs/components/date-picker",
    "id": "disabled-days",
    "title": "Ngày khoá"
  },
  {
    "page": "Day planner",
    "href": "/docs/components/day-planner",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Day planner",
    "href": "/docs/components/day-planner",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Day planner",
    "href": "/docs/components/day-planner",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Day planner",
    "href": "/docs/components/day-planner",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Day planner",
    "href": "/docs/components/day-planner",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Day planner",
    "href": "/docs/components/day-planner",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Day planner",
    "href": "/docs/components/day-planner",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Day planner",
    "href": "/docs/components/day-planner",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Day planner",
    "href": "/docs/components/day-planner",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Day planner",
    "href": "/docs/components/day-planner",
    "id": "default",
    "title": "Mặc định"
  },
  {
    "page": "Day planner",
    "href": "/docs/components/day-planner",
    "id": "close-events",
    "title": "Sự kiện gần giờ nhau"
  },
  {
    "page": "Delta bar",
    "href": "/docs/components/delta-bar",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Delta bar",
    "href": "/docs/components/delta-bar",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Delta bar",
    "href": "/docs/components/delta-bar",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Delta bar",
    "href": "/docs/components/delta-bar",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Delta bar",
    "href": "/docs/components/delta-bar",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Delta bar",
    "href": "/docs/components/delta-bar",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Delta bar",
    "href": "/docs/components/delta-bar",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Delta bar",
    "href": "/docs/components/delta-bar",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Delta bar",
    "href": "/docs/components/delta-bar",
    "id": "basic",
    "title": "Trong danh sách"
  },
  {
    "page": "Delta bar",
    "href": "/docs/components/delta-bar",
    "id": "cost",
    "title": "Khi giảm là tốt"
  },
  {
    "page": "Description list",
    "href": "/docs/components/description-list",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Description list",
    "href": "/docs/components/description-list",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Description list",
    "href": "/docs/components/description-list",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Description list",
    "href": "/docs/components/description-list",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Description list",
    "href": "/docs/components/description-list",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Description list",
    "href": "/docs/components/description-list",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Description list",
    "href": "/docs/components/description-list",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Description list",
    "href": "/docs/components/description-list",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Description list",
    "href": "/docs/components/description-list",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Description list",
    "href": "/docs/components/description-list",
    "id": "horizontal",
    "title": "Horizontal"
  },
  {
    "page": "Description list",
    "href": "/docs/components/description-list",
    "id": "justified",
    "title": "Justified"
  },
  {
    "page": "Description list",
    "href": "/docs/components/description-list",
    "id": "vertical",
    "title": "Vertical"
  },
  {
    "page": "Description list",
    "href": "/docs/components/description-list",
    "id": "grid",
    "title": "Grid"
  },
  {
    "page": "Description list",
    "href": "/docs/components/description-list",
    "id": "size",
    "title": "Size"
  },
  {
    "page": "Description list",
    "href": "/docs/components/description-list",
    "id": "action",
    "title": "Nút hành động và giá trị trống"
  },
  {
    "page": "Dialog",
    "href": "/docs/components/dialog",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Dialog",
    "href": "/docs/components/dialog",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Dialog",
    "href": "/docs/components/dialog",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Dialog",
    "href": "/docs/components/dialog",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Dialog",
    "href": "/docs/components/dialog",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Dialog",
    "href": "/docs/components/dialog",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Dialog",
    "href": "/docs/components/dialog",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Dialog",
    "href": "/docs/components/dialog",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Dialog",
    "href": "/docs/components/dialog",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Dialog",
    "href": "/docs/components/dialog",
    "id": "basic",
    "title": "Cơ bản"
  },
  {
    "page": "Dialog",
    "href": "/docs/components/dialog",
    "id": "form",
    "title": "Form trong hộp thoại"
  },
  {
    "page": "Dialog",
    "href": "/docs/components/dialog",
    "id": "size",
    "title": "Size"
  },
  {
    "page": "Dialog",
    "href": "/docs/components/dialog",
    "id": "center",
    "title": "Căn giữa, có Avatar"
  },
  {
    "page": "Dialog",
    "href": "/docs/components/dialog",
    "id": "icon",
    "title": "Có Featured icon"
  },
  {
    "page": "Dialog",
    "href": "/docs/components/dialog",
    "id": "steps",
    "title": "Nhiều bước, header inline"
  },
  {
    "page": "Dialog",
    "href": "/docs/components/dialog",
    "id": "aside",
    "title": "Cột phụ"
  },
  {
    "page": "Dialog",
    "href": "/docs/components/dialog",
    "id": "footer-leading",
    "title": "Footer có phần trái"
  },
  {
    "page": "Dialog",
    "href": "/docs/components/dialog",
    "id": "scroll",
    "title": "Nội dung dài"
  },
  {
    "page": "Dialog",
    "href": "/docs/components/dialog",
    "id": "mobile-footer",
    "title": "Chân màn hình di động"
  },
  {
    "page": "Dialog",
    "href": "/docs/components/dialog",
    "id": "no-close",
    "title": "Không có nút X"
  },
  {
    "page": "Direction provider",
    "href": "/docs/components/direction-provider",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Direction provider",
    "href": "/docs/components/direction-provider",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Direction provider",
    "href": "/docs/components/direction-provider",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Direction provider",
    "href": "/docs/components/direction-provider",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Direction provider",
    "href": "/docs/components/direction-provider",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Direction provider",
    "href": "/docs/components/direction-provider",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Direction provider",
    "href": "/docs/components/direction-provider",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Direction provider",
    "href": "/docs/components/direction-provider",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Direction provider",
    "href": "/docs/components/direction-provider",
    "id": "rtl",
    "title": "Phải sang trái"
  },
  {
    "page": "Donut chart",
    "href": "/docs/components/donut-chart",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Donut chart",
    "href": "/docs/components/donut-chart",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Donut chart",
    "href": "/docs/components/donut-chart",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Donut chart",
    "href": "/docs/components/donut-chart",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Donut chart",
    "href": "/docs/components/donut-chart",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Donut chart",
    "href": "/docs/components/donut-chart",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Donut chart",
    "href": "/docs/components/donut-chart",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Donut chart",
    "href": "/docs/components/donut-chart",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Donut chart",
    "href": "/docs/components/donut-chart",
    "id": "donut",
    "title": "Donut"
  },
  {
    "page": "Donut chart",
    "href": "/docs/components/donut-chart",
    "id": "pie",
    "title": "Pie"
  },
  {
    "page": "Donut chart",
    "href": "/docs/components/donut-chart",
    "id": "size",
    "title": "Size"
  },
  {
    "page": "Donut chart",
    "href": "/docs/components/donut-chart",
    "id": "highlight",
    "title": "Làm nổi một phần"
  },
  {
    "page": "Dot",
    "href": "/docs/components/dot",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Dot",
    "href": "/docs/components/dot",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Dot",
    "href": "/docs/components/dot",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Dot",
    "href": "/docs/components/dot",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Dot",
    "href": "/docs/components/dot",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Dot",
    "href": "/docs/components/dot",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Dot",
    "href": "/docs/components/dot",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Dot",
    "href": "/docs/components/dot",
    "id": "variant",
    "title": "Variant và size"
  },
  {
    "page": "Dot",
    "href": "/docs/components/dot",
    "id": "color",
    "title": "Color"
  },
  {
    "page": "Dot",
    "href": "/docs/components/dot",
    "id": "ring",
    "title": "Chấm báo trên icon"
  },
  {
    "page": "Drawer",
    "href": "/docs/components/drawer",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Drawer",
    "href": "/docs/components/drawer",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Drawer",
    "href": "/docs/components/drawer",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Drawer",
    "href": "/docs/components/drawer",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Drawer",
    "href": "/docs/components/drawer",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Drawer",
    "href": "/docs/components/drawer",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Drawer",
    "href": "/docs/components/drawer",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Drawer",
    "href": "/docs/components/drawer",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Drawer",
    "href": "/docs/components/drawer",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Drawer",
    "href": "/docs/components/drawer",
    "id": "basic",
    "title": "Cơ bản"
  },
  {
    "page": "Drawer",
    "href": "/docs/components/drawer",
    "id": "size",
    "title": "Size"
  },
  {
    "page": "Drawer",
    "href": "/docs/components/drawer",
    "id": "floating",
    "title": "Floating"
  },
  {
    "page": "Drawer",
    "href": "/docs/components/drawer",
    "id": "steps",
    "title": "Nhiều bước"
  },
  {
    "page": "Drawer",
    "href": "/docs/components/drawer",
    "id": "header-extras",
    "title": "Icon, số đếm, hành động"
  },
  {
    "page": "Drawer",
    "href": "/docs/components/drawer",
    "id": "inline",
    "title": "Inline"
  },
  {
    "page": "Drawer",
    "href": "/docs/components/drawer",
    "id": "sheet",
    "title": "Bottom sheet"
  },
  {
    "page": "Drawer",
    "href": "/docs/components/drawer",
    "id": "sheet-header",
    "title": "Kiểu phần đầu của sheet"
  },
  {
    "page": "Drawer",
    "href": "/docs/components/drawer",
    "id": "sheet-list",
    "title": "Sheet danh sách"
  },
  {
    "page": "Drawer",
    "href": "/docs/components/drawer",
    "id": "snap-points",
    "title": "Nhiều nấc cao"
  },
  {
    "page": "Drawer",
    "href": "/docs/components/drawer",
    "id": "non-modal",
    "title": "Không chặn trang"
  },
  {
    "page": "Drawer",
    "href": "/docs/components/drawer",
    "id": "action-sheet",
    "title": "Action sheet"
  },
  {
    "page": "Drawer",
    "href": "/docs/components/drawer",
    "id": "side",
    "title": "Cạnh"
  },
  {
    "page": "Editable heading",
    "href": "/docs/components/editable-heading",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Editable heading",
    "href": "/docs/components/editable-heading",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Editable heading",
    "href": "/docs/components/editable-heading",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Editable heading",
    "href": "/docs/components/editable-heading",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Editable heading",
    "href": "/docs/components/editable-heading",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Editable heading",
    "href": "/docs/components/editable-heading",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Editable heading",
    "href": "/docs/components/editable-heading",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Editable heading",
    "href": "/docs/components/editable-heading",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Editable heading",
    "href": "/docs/components/editable-heading",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Editable heading",
    "href": "/docs/components/editable-heading",
    "id": "task",
    "title": "Tên task"
  },
  {
    "page": "Editable heading",
    "href": "/docs/components/editable-heading",
    "id": "sizes",
    "title": "Size"
  },
  {
    "page": "Editable heading",
    "href": "/docs/components/editable-heading",
    "id": "placeholder",
    "title": "Trống"
  },
  {
    "page": "Empty state",
    "href": "/docs/components/empty-state",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Empty state",
    "href": "/docs/components/empty-state",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Empty state",
    "href": "/docs/components/empty-state",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Empty state",
    "href": "/docs/components/empty-state",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Empty state",
    "href": "/docs/components/empty-state",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Empty state",
    "href": "/docs/components/empty-state",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Empty state",
    "href": "/docs/components/empty-state",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Empty state",
    "href": "/docs/components/empty-state",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Empty state",
    "href": "/docs/components/empty-state",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Empty state",
    "href": "/docs/components/empty-state",
    "id": "basic",
    "title": "Lần đầu dùng"
  },
  {
    "page": "Empty state",
    "href": "/docs/components/empty-state",
    "id": "size",
    "title": "Cỡ"
  },
  {
    "page": "Empty state",
    "href": "/docs/components/empty-state",
    "id": "pattern",
    "title": "Nền hoa văn"
  },
  {
    "page": "Empty state",
    "href": "/docs/components/empty-state",
    "id": "media",
    "title": "Hình đầu khác"
  },
  {
    "page": "Empty state",
    "href": "/docs/components/empty-state",
    "id": "xs",
    "title": "Trong menu, popover"
  },
  {
    "page": "Empty state",
    "href": "/docs/components/empty-state",
    "id": "no-results",
    "title": "Không có kết quả"
  },
  {
    "page": "Empty state",
    "href": "/docs/components/empty-state",
    "id": "error",
    "title": "Lỗi tải, không có quyền"
  },
  {
    "page": "Empty state",
    "href": "/docs/components/empty-state",
    "id": "left",
    "title": "Canh trái trong thẻ"
  },
  {
    "page": "Event calendar",
    "href": "/docs/components/event-calendar",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Event calendar",
    "href": "/docs/components/event-calendar",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Event calendar",
    "href": "/docs/components/event-calendar",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Event calendar",
    "href": "/docs/components/event-calendar",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Event calendar",
    "href": "/docs/components/event-calendar",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Event calendar",
    "href": "/docs/components/event-calendar",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Event calendar",
    "href": "/docs/components/event-calendar",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Event calendar",
    "href": "/docs/components/event-calendar",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Event calendar",
    "href": "/docs/components/event-calendar",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Event calendar",
    "href": "/docs/components/event-calendar",
    "id": "month",
    "title": "Month"
  },
  {
    "page": "Event calendar",
    "href": "/docs/components/event-calendar",
    "id": "week",
    "title": "Week"
  },
  {
    "page": "Event calendar",
    "href": "/docs/components/event-calendar",
    "id": "day",
    "title": "Day"
  },
  {
    "page": "Event calendar",
    "href": "/docs/components/event-calendar",
    "id": "agenda",
    "title": "Agenda"
  },
  {
    "page": "Event calendar",
    "href": "/docs/components/event-calendar",
    "id": "week-start",
    "title": "Tuần bắt đầu Chủ nhật"
  },
  {
    "page": "FAB",
    "href": "/docs/components/fab",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "FAB",
    "href": "/docs/components/fab",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "FAB",
    "href": "/docs/components/fab",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "FAB",
    "href": "/docs/components/fab",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "FAB",
    "href": "/docs/components/fab",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "FAB",
    "href": "/docs/components/fab",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "FAB",
    "href": "/docs/components/fab",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "FAB",
    "href": "/docs/components/fab",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "FAB",
    "href": "/docs/components/fab",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "FAB",
    "href": "/docs/components/fab",
    "id": "variants",
    "title": "Size và kind"
  },
  {
    "page": "FAB",
    "href": "/docs/components/fab",
    "id": "disabled",
    "title": "Disabled"
  },
  {
    "page": "FAB",
    "href": "/docs/components/fab",
    "id": "placement",
    "title": "Vị trí"
  },
  {
    "page": "Featured icon",
    "href": "/docs/components/featured-icon",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Featured icon",
    "href": "/docs/components/featured-icon",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Featured icon",
    "href": "/docs/components/featured-icon",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Featured icon",
    "href": "/docs/components/featured-icon",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Featured icon",
    "href": "/docs/components/featured-icon",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Featured icon",
    "href": "/docs/components/featured-icon",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Featured icon",
    "href": "/docs/components/featured-icon",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Featured icon",
    "href": "/docs/components/featured-icon",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Featured icon",
    "href": "/docs/components/featured-icon",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Featured icon",
    "href": "/docs/components/featured-icon",
    "id": "type",
    "title": "Type"
  },
  {
    "page": "Featured icon",
    "href": "/docs/components/featured-icon",
    "id": "size",
    "title": "Size"
  },
  {
    "page": "Featured icon",
    "href": "/docs/components/featured-icon",
    "id": "color",
    "title": "Color"
  },
  {
    "page": "Featured icon",
    "href": "/docs/components/featured-icon",
    "id": "status",
    "title": "Trạng thái"
  },
  {
    "page": "Field",
    "href": "/docs/components/field",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Field",
    "href": "/docs/components/field",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Field",
    "href": "/docs/components/field",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Field",
    "href": "/docs/components/field",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Field",
    "href": "/docs/components/field",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Field",
    "href": "/docs/components/field",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Field",
    "href": "/docs/components/field",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Field",
    "href": "/docs/components/field",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Field",
    "href": "/docs/components/field",
    "id": "basic",
    "title": "Cơ bản"
  },
  {
    "page": "Field",
    "href": "/docs/components/field",
    "id": "invalid",
    "title": "Lỗi"
  },
  {
    "page": "Field",
    "href": "/docs/components/field",
    "id": "validation",
    "title": "Kiểm tra khi rời ô"
  },
  {
    "page": "Field",
    "href": "/docs/components/field",
    "id": "own-rule",
    "title": "Luật của bạn"
  },
  {
    "page": "Field",
    "href": "/docs/components/field",
    "id": "errors",
    "title": "Nhiều lỗi một lúc"
  },
  {
    "page": "Field",
    "href": "/docs/components/field",
    "id": "size",
    "title": "Size"
  },
  {
    "page": "Field",
    "href": "/docs/components/field",
    "id": "tone",
    "title": "Tone"
  },
  {
    "page": "Field",
    "href": "/docs/components/field",
    "id": "on-brand",
    "title": "Trên nền brand"
  },
  {
    "page": "Field",
    "href": "/docs/components/field",
    "id": "horizontal",
    "title": "Ngang và nhóm"
  },
  {
    "page": "Field",
    "href": "/docs/components/field",
    "id": "responsive",
    "title": "Tự xếp ngang"
  },
  {
    "page": "Field",
    "href": "/docs/components/field",
    "id": "in-form",
    "title": "Trong form"
  },
  {
    "page": "Field",
    "href": "/docs/components/field",
    "id": "disabled",
    "title": "Khoá"
  },
  {
    "page": "File tree",
    "href": "/docs/components/file-tree",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "File tree",
    "href": "/docs/components/file-tree",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "File tree",
    "href": "/docs/components/file-tree",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "File tree",
    "href": "/docs/components/file-tree",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "File tree",
    "href": "/docs/components/file-tree",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "File tree",
    "href": "/docs/components/file-tree",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "File tree",
    "href": "/docs/components/file-tree",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "File tree",
    "href": "/docs/components/file-tree",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "File tree",
    "href": "/docs/components/file-tree",
    "id": "demo",
    "title": "Demo"
  },
  {
    "page": "File type icon",
    "href": "/docs/components/file-type-icon",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "File type icon",
    "href": "/docs/components/file-type-icon",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "File type icon",
    "href": "/docs/components/file-type-icon",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "File type icon",
    "href": "/docs/components/file-type-icon",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "File type icon",
    "href": "/docs/components/file-type-icon",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "File type icon",
    "href": "/docs/components/file-type-icon",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "File type icon",
    "href": "/docs/components/file-type-icon",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "File type icon",
    "href": "/docs/components/file-type-icon",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "File type icon",
    "href": "/docs/components/file-type-icon",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "File type icon",
    "href": "/docs/components/file-type-icon",
    "id": "formats",
    "title": "Theo đuôi tệp"
  },
  {
    "page": "File type icon",
    "href": "/docs/components/file-type-icon",
    "id": "variants",
    "title": "Kiểu và cỡ"
  },
  {
    "page": "File type icon",
    "href": "/docs/components/file-type-icon",
    "id": "glyph",
    "title": "Hình thay nhãn"
  },
  {
    "page": "File type icon",
    "href": "/docs/components/file-type-icon",
    "id": "list",
    "title": "Trong danh sách"
  },
  {
    "page": "File upload",
    "href": "/docs/components/file-upload",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "File upload",
    "href": "/docs/components/file-upload",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "File upload",
    "href": "/docs/components/file-upload",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "File upload",
    "href": "/docs/components/file-upload",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "File upload",
    "href": "/docs/components/file-upload",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "File upload",
    "href": "/docs/components/file-upload",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "File upload",
    "href": "/docs/components/file-upload",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "File upload",
    "href": "/docs/components/file-upload",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "File upload",
    "href": "/docs/components/file-upload",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "File upload",
    "href": "/docs/components/file-upload",
    "id": "queue",
    "title": "Nhiều tệp, có tiến độ"
  },
  {
    "page": "File upload",
    "href": "/docs/components/file-upload",
    "id": "fill",
    "title": "Nền tô theo tiến độ"
  },
  {
    "page": "File upload",
    "href": "/docs/components/file-upload",
    "id": "replace",
    "title": "Chỉ một tệp"
  },
  {
    "page": "File upload",
    "href": "/docs/components/file-upload",
    "id": "size",
    "title": "Size"
  },
  {
    "page": "File upload",
    "href": "/docs/components/file-upload",
    "id": "states",
    "title": "Lỗi và khoá"
  },
  {
    "page": "File upload",
    "href": "/docs/components/file-upload",
    "id": "status",
    "title": "Trạng thái dòng tệp"
  },
  {
    "page": "File upload",
    "href": "/docs/components/file-upload",
    "id": "file-type",
    "title": "Icon loại tệp"
  },
  {
    "page": "Funnel chart",
    "href": "/docs/components/funnel-chart",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Funnel chart",
    "href": "/docs/components/funnel-chart",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Funnel chart",
    "href": "/docs/components/funnel-chart",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Funnel chart",
    "href": "/docs/components/funnel-chart",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Funnel chart",
    "href": "/docs/components/funnel-chart",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Funnel chart",
    "href": "/docs/components/funnel-chart",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Funnel chart",
    "href": "/docs/components/funnel-chart",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Funnel chart",
    "href": "/docs/components/funnel-chart",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Funnel chart",
    "href": "/docs/components/funnel-chart",
    "id": "vertical",
    "title": "Dọc"
  },
  {
    "page": "Funnel chart",
    "href": "/docs/components/funnel-chart",
    "id": "horizontal",
    "title": "Ngang"
  },
  {
    "page": "Funnel chart",
    "href": "/docs/components/funnel-chart",
    "id": "problem",
    "title": "Chỉ ra bước có vấn đề"
  },
  {
    "page": "Gantt chart",
    "href": "/docs/components/gantt-chart",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Gantt chart",
    "href": "/docs/components/gantt-chart",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Gantt chart",
    "href": "/docs/components/gantt-chart",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Gantt chart",
    "href": "/docs/components/gantt-chart",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Gantt chart",
    "href": "/docs/components/gantt-chart",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Gantt chart",
    "href": "/docs/components/gantt-chart",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Gantt chart",
    "href": "/docs/components/gantt-chart",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Gantt chart",
    "href": "/docs/components/gantt-chart",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Gantt chart",
    "href": "/docs/components/gantt-chart",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Gantt chart",
    "href": "/docs/components/gantt-chart",
    "id": "default",
    "title": "Mặc định"
  },
  {
    "page": "Gantt chart",
    "href": "/docs/components/gantt-chart",
    "id": "controlled",
    "title": "Điều khiển nhóm mở"
  },
  {
    "page": "Heatmap",
    "href": "/docs/components/heatmap",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Heatmap",
    "href": "/docs/components/heatmap",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Heatmap",
    "href": "/docs/components/heatmap",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Heatmap",
    "href": "/docs/components/heatmap",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Heatmap",
    "href": "/docs/components/heatmap",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Heatmap",
    "href": "/docs/components/heatmap",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Heatmap",
    "href": "/docs/components/heatmap",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Heatmap",
    "href": "/docs/components/heatmap",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Heatmap",
    "href": "/docs/components/heatmap",
    "id": "matrix",
    "title": "Hàng × cột"
  },
  {
    "page": "Heatmap",
    "href": "/docs/components/heatmap",
    "id": "diverging",
    "title": "Chênh lệch quanh 0"
  },
  {
    "page": "Heatmap",
    "href": "/docs/components/heatmap",
    "id": "calendar",
    "title": "Lịch từng ngày"
  },
  {
    "page": "Heatmap",
    "href": "/docs/components/heatmap",
    "id": "locale",
    "title": "Tiếng Việt, tuần từ thứ Hai"
  },
  {
    "page": "Histogram",
    "href": "/docs/components/histogram",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Histogram",
    "href": "/docs/components/histogram",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Histogram",
    "href": "/docs/components/histogram",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Histogram",
    "href": "/docs/components/histogram",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Histogram",
    "href": "/docs/components/histogram",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Histogram",
    "href": "/docs/components/histogram",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Histogram",
    "href": "/docs/components/histogram",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Histogram",
    "href": "/docs/components/histogram",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Histogram",
    "href": "/docs/components/histogram",
    "id": "raw",
    "title": "Số đo thô"
  },
  {
    "page": "Histogram",
    "href": "/docs/components/histogram",
    "id": "bins",
    "title": "Số khoảng"
  },
  {
    "page": "Histogram",
    "href": "/docs/components/histogram",
    "id": "counted",
    "title": "Đếm sẵn ở máy chủ"
  },
  {
    "page": "Hover card",
    "href": "/docs/components/hover-card",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Hover card",
    "href": "/docs/components/hover-card",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Hover card",
    "href": "/docs/components/hover-card",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Hover card",
    "href": "/docs/components/hover-card",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Hover card",
    "href": "/docs/components/hover-card",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Hover card",
    "href": "/docs/components/hover-card",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Hover card",
    "href": "/docs/components/hover-card",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Hover card",
    "href": "/docs/components/hover-card",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Hover card",
    "href": "/docs/components/hover-card",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Hover card",
    "href": "/docs/components/hover-card",
    "id": "profile",
    "title": "Hồ sơ"
  },
  {
    "page": "Hover card",
    "href": "/docs/components/hover-card",
    "id": "side",
    "title": "Cạnh"
  },
  {
    "page": "Icon button",
    "href": "/docs/components/icon-button",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Icon button",
    "href": "/docs/components/icon-button",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Icon button",
    "href": "/docs/components/icon-button",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Icon button",
    "href": "/docs/components/icon-button",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Icon button",
    "href": "/docs/components/icon-button",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Icon button",
    "href": "/docs/components/icon-button",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Icon button",
    "href": "/docs/components/icon-button",
    "id": "hierarchy",
    "title": "Hierarchy"
  },
  {
    "page": "Icon button",
    "href": "/docs/components/icon-button",
    "id": "on-media",
    "title": "Trên ảnh, video, nội dung cuộn"
  },
  {
    "page": "Icon button",
    "href": "/docs/components/icon-button",
    "id": "tone",
    "title": "Tone danger"
  },
  {
    "page": "Icon button",
    "href": "/docs/components/icon-button",
    "id": "tactile",
    "title": "Tactile"
  },
  {
    "page": "Icon button",
    "href": "/docs/components/icon-button",
    "id": "size",
    "title": "Size"
  },
  {
    "page": "Icon button",
    "href": "/docs/components/icon-button",
    "id": "indicator",
    "title": "Chấm và số đếm"
  },
  {
    "page": "Icon button",
    "href": "/docs/components/icon-button",
    "id": "state",
    "title": "Disabled, loading"
  },
  {
    "page": "Icon button group",
    "href": "/docs/components/icon-button-group",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Icon button group",
    "href": "/docs/components/icon-button-group",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Icon button group",
    "href": "/docs/components/icon-button-group",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Icon button group",
    "href": "/docs/components/icon-button-group",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Icon button group",
    "href": "/docs/components/icon-button-group",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Icon button group",
    "href": "/docs/components/icon-button-group",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Icon button group",
    "href": "/docs/components/icon-button-group",
    "id": "hierarchy",
    "title": "Hierarchy"
  },
  {
    "page": "Icon button group",
    "href": "/docs/components/icon-button-group",
    "id": "on-media",
    "title": "Trên ảnh, video, bản đồ"
  },
  {
    "page": "Icon button group",
    "href": "/docs/components/icon-button-group",
    "id": "orientation",
    "title": "Orientation"
  },
  {
    "page": "Image upload",
    "href": "/docs/components/image-upload",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Image upload",
    "href": "/docs/components/image-upload",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Image upload",
    "href": "/docs/components/image-upload",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Image upload",
    "href": "/docs/components/image-upload",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Image upload",
    "href": "/docs/components/image-upload",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Image upload",
    "href": "/docs/components/image-upload",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Image upload",
    "href": "/docs/components/image-upload",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Image upload",
    "href": "/docs/components/image-upload",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Image upload",
    "href": "/docs/components/image-upload",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Image upload",
    "href": "/docs/components/image-upload",
    "id": "profile-photo",
    "title": "Ảnh đại diện"
  },
  {
    "page": "Image upload",
    "href": "/docs/components/image-upload",
    "id": "company-logo",
    "title": "Logo công ty"
  },
  {
    "page": "Image upload",
    "href": "/docs/components/image-upload",
    "id": "status",
    "title": "Trạng thái"
  },
  {
    "page": "Inline citation",
    "href": "/docs/components/inline-citation",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Inline citation",
    "href": "/docs/components/inline-citation",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Inline citation",
    "href": "/docs/components/inline-citation",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Inline citation",
    "href": "/docs/components/inline-citation",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Inline citation",
    "href": "/docs/components/inline-citation",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Inline citation",
    "href": "/docs/components/inline-citation",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Inline citation",
    "href": "/docs/components/inline-citation",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Inline citation",
    "href": "/docs/components/inline-citation",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Inline citation",
    "href": "/docs/components/inline-citation",
    "id": "demo",
    "title": "Demo"
  },
  {
    "page": "Inline field",
    "href": "/docs/components/inline-field",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Inline field",
    "href": "/docs/components/inline-field",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Inline field",
    "href": "/docs/components/inline-field",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Inline field",
    "href": "/docs/components/inline-field",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Inline field",
    "href": "/docs/components/inline-field",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Inline field",
    "href": "/docs/components/inline-field",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Inline field",
    "href": "/docs/components/inline-field",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Inline field",
    "href": "/docs/components/inline-field",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Inline field",
    "href": "/docs/components/inline-field",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Inline field",
    "href": "/docs/components/inline-field",
    "id": "inspector",
    "title": "Panel thuộc tính"
  },
  {
    "page": "Inline field",
    "href": "/docs/components/inline-field",
    "id": "sizes",
    "title": "Size"
  },
  {
    "page": "Inline field",
    "href": "/docs/components/inline-field",
    "id": "disabled",
    "title": "Disabled"
  },
  {
    "page": "Input",
    "href": "/docs/components/input",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Input",
    "href": "/docs/components/input",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Input",
    "href": "/docs/components/input",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Input",
    "href": "/docs/components/input",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Input",
    "href": "/docs/components/input",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Input",
    "href": "/docs/components/input",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Input",
    "href": "/docs/components/input",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Input",
    "href": "/docs/components/input",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Input",
    "href": "/docs/components/input",
    "id": "size",
    "title": "Size"
  },
  {
    "page": "Input",
    "href": "/docs/components/input",
    "id": "states",
    "title": "Trạng thái"
  },
  {
    "page": "Input",
    "href": "/docs/components/input",
    "id": "hint",
    "title": "Có nhãn và chữ gợi ý"
  },
  {
    "page": "Input",
    "href": "/docs/components/input",
    "id": "types",
    "title": "Kiểu dữ liệu"
  },
  {
    "page": "Input group",
    "href": "/docs/components/input-group",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Input group",
    "href": "/docs/components/input-group",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Input group",
    "href": "/docs/components/input-group",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Input group",
    "href": "/docs/components/input-group",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Input group",
    "href": "/docs/components/input-group",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Input group",
    "href": "/docs/components/input-group",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Input group",
    "href": "/docs/components/input-group",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Input group",
    "href": "/docs/components/input-group",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Input group",
    "href": "/docs/components/input-group",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Input group",
    "href": "/docs/components/input-group",
    "id": "icon",
    "title": "Icon"
  },
  {
    "page": "Input group",
    "href": "/docs/components/input-group",
    "id": "text",
    "title": "Chữ đầu, cuối"
  },
  {
    "page": "Input group",
    "href": "/docs/components/input-group",
    "id": "button",
    "title": "Nút"
  },
  {
    "page": "Input group",
    "href": "/docs/components/input-group",
    "id": "dropdown",
    "title": "Dropdown"
  },
  {
    "page": "Input group",
    "href": "/docs/components/input-group",
    "id": "help",
    "title": "Help icon"
  },
  {
    "page": "Input group",
    "href": "/docs/components/input-group",
    "id": "password",
    "title": "Mật khẩu"
  },
  {
    "page": "Input group",
    "href": "/docs/components/input-group",
    "id": "search",
    "title": "Tìm kiếm"
  },
  {
    "page": "Input group",
    "href": "/docs/components/input-group",
    "id": "size",
    "title": "Size"
  },
  {
    "page": "Input group",
    "href": "/docs/components/input-group",
    "id": "states",
    "title": "Trạng thái"
  },
  {
    "page": "Input group",
    "href": "/docs/components/input-group",
    "id": "field",
    "title": "Trong Field"
  },
  {
    "page": "Input group",
    "href": "/docs/components/input-group",
    "id": "counter",
    "title": "Bộ đếm ký tự"
  },
  {
    "page": "Input group",
    "href": "/docs/components/input-group",
    "id": "color-input",
    "title": "Color input"
  },
  {
    "page": "Input group",
    "href": "/docs/components/input-group",
    "id": "textarea",
    "title": "Nhiều dòng"
  },
  {
    "page": "Input OTP",
    "href": "/docs/components/input-otp",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Input OTP",
    "href": "/docs/components/input-otp",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Input OTP",
    "href": "/docs/components/input-otp",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Input OTP",
    "href": "/docs/components/input-otp",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Input OTP",
    "href": "/docs/components/input-otp",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Input OTP",
    "href": "/docs/components/input-otp",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Input OTP",
    "href": "/docs/components/input-otp",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Input OTP",
    "href": "/docs/components/input-otp",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Input OTP",
    "href": "/docs/components/input-otp",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Input OTP",
    "href": "/docs/components/input-otp",
    "id": "basic",
    "title": "6 ô"
  },
  {
    "page": "Input OTP",
    "href": "/docs/components/input-otp",
    "id": "four",
    "title": "4 ô"
  },
  {
    "page": "Input OTP",
    "href": "/docs/components/input-otp",
    "id": "size",
    "title": "Size"
  },
  {
    "page": "Input OTP",
    "href": "/docs/components/input-otp",
    "id": "invalid",
    "title": "Invalid và disabled"
  },
  {
    "page": "Input OTP",
    "href": "/docs/components/input-otp",
    "id": "custom",
    "title": "Tự ghép"
  },
  {
    "page": "Kbd",
    "href": "/docs/components/kbd",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Kbd",
    "href": "/docs/components/kbd",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Kbd",
    "href": "/docs/components/kbd",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Kbd",
    "href": "/docs/components/kbd",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Kbd",
    "href": "/docs/components/kbd",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Kbd",
    "href": "/docs/components/kbd",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Kbd",
    "href": "/docs/components/kbd",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Kbd",
    "href": "/docs/components/kbd",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Kbd",
    "href": "/docs/components/kbd",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Kbd",
    "href": "/docs/components/kbd",
    "id": "basic",
    "title": "Phím"
  },
  {
    "page": "Kbd",
    "href": "/docs/components/kbd",
    "id": "size",
    "title": "Size"
  },
  {
    "page": "Kbd",
    "href": "/docs/components/kbd",
    "id": "group",
    "title": "Tổ hợp phím"
  },
  {
    "page": "Kbd",
    "href": "/docs/components/kbd",
    "id": "mod",
    "title": "Theo hệ điều hành"
  },
  {
    "page": "Kbd",
    "href": "/docs/components/kbd",
    "id": "button",
    "title": "Trong nút"
  },
  {
    "page": "Kbd",
    "href": "/docs/components/kbd",
    "id": "input-group",
    "title": "Trong Input group"
  },
  {
    "page": "Label",
    "href": "/docs/components/label",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Label",
    "href": "/docs/components/label",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Label",
    "href": "/docs/components/label",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Label",
    "href": "/docs/components/label",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Label",
    "href": "/docs/components/label",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Label",
    "href": "/docs/components/label",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Label",
    "href": "/docs/components/label",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Label",
    "href": "/docs/components/label",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Label",
    "href": "/docs/components/label",
    "id": "size",
    "title": "Size"
  },
  {
    "page": "Label",
    "href": "/docs/components/label",
    "id": "required",
    "title": "Bắt buộc và chữ phụ"
  },
  {
    "page": "Label",
    "href": "/docs/components/label",
    "id": "badge",
    "title": "Có Badge"
  },
  {
    "page": "Label",
    "href": "/docs/components/label",
    "id": "option",
    "title": "Nhãn của lựa chọn"
  },
  {
    "page": "Label",
    "href": "/docs/components/label",
    "id": "invalid",
    "title": "Trong trường đang lỗi"
  },
  {
    "page": "Label",
    "href": "/docs/components/label",
    "id": "on-brand",
    "title": "Trên nền brand"
  },
  {
    "page": "Line chart",
    "href": "/docs/components/line-chart",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Line chart",
    "href": "/docs/components/line-chart",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Line chart",
    "href": "/docs/components/line-chart",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Line chart",
    "href": "/docs/components/line-chart",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Line chart",
    "href": "/docs/components/line-chart",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Line chart",
    "href": "/docs/components/line-chart",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Line chart",
    "href": "/docs/components/line-chart",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Line chart",
    "href": "/docs/components/line-chart",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Line chart",
    "href": "/docs/components/line-chart",
    "id": "interactive",
    "title": "Chú thích bấm được"
  },
  {
    "page": "Line chart",
    "href": "/docs/components/line-chart",
    "id": "labels",
    "title": "Tên ở cuối đường"
  },
  {
    "page": "Line chart",
    "href": "/docs/components/line-chart",
    "id": "marks",
    "title": "Mục tiêu, mốc, dự báo"
  },
  {
    "page": "Line chart",
    "href": "/docs/components/line-chart",
    "id": "curve",
    "title": "Bậc thang"
  },
  {
    "page": "Link",
    "href": "/docs/components/link",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Link",
    "href": "/docs/components/link",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Link",
    "href": "/docs/components/link",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Link",
    "href": "/docs/components/link",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Link",
    "href": "/docs/components/link",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Link",
    "href": "/docs/components/link",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Link",
    "href": "/docs/components/link",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Link",
    "href": "/docs/components/link",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Link",
    "href": "/docs/components/link",
    "id": "hierarchy",
    "title": "Hierarchy"
  },
  {
    "page": "Link",
    "href": "/docs/components/link",
    "id": "size",
    "title": "Size"
  },
  {
    "page": "Link",
    "href": "/docs/components/link",
    "id": "icon",
    "title": "Có icon"
  },
  {
    "page": "Link",
    "href": "/docs/components/link",
    "id": "inline",
    "title": "Trong câu"
  },
  {
    "page": "Link",
    "href": "/docs/components/link",
    "id": "button",
    "title": "Hành động trong khung chật"
  },
  {
    "page": "Link",
    "href": "/docs/components/link",
    "id": "disabled",
    "title": "Khoá"
  },
  {
    "page": "Link",
    "href": "/docs/components/link",
    "id": "next-link",
    "title": "Với Next Link"
  },
  {
    "page": "List",
    "href": "/docs/components/list",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "List",
    "href": "/docs/components/list",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "List",
    "href": "/docs/components/list",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "List",
    "href": "/docs/components/list",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "List",
    "href": "/docs/components/list",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "List",
    "href": "/docs/components/list",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "List",
    "href": "/docs/components/list",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "List",
    "href": "/docs/components/list",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "List",
    "href": "/docs/components/list",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "List",
    "href": "/docs/components/list",
    "id": "basic",
    "title": "Danh sách cài đặt"
  },
  {
    "page": "List",
    "href": "/docs/components/list",
    "id": "size",
    "title": "Size và hai dòng"
  },
  {
    "page": "List",
    "href": "/docs/components/list",
    "id": "actions",
    "title": "Hành động"
  },
  {
    "page": "List",
    "href": "/docs/components/list",
    "id": "cell",
    "title": "Cell (iOS)"
  },
  {
    "page": "List",
    "href": "/docs/components/list",
    "id": "swipe",
    "title": "Vuốt dòng (swipe actions)"
  },
  {
    "page": "Map chart",
    "href": "/docs/components/map-chart",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Map chart",
    "href": "/docs/components/map-chart",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Map chart",
    "href": "/docs/components/map-chart",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Map chart",
    "href": "/docs/components/map-chart",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Map chart",
    "href": "/docs/components/map-chart",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Map chart",
    "href": "/docs/components/map-chart",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Map chart",
    "href": "/docs/components/map-chart",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Map chart",
    "href": "/docs/components/map-chart",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Map chart",
    "href": "/docs/components/map-chart",
    "id": "world",
    "title": "Thế giới"
  },
  {
    "page": "Map chart",
    "href": "/docs/components/map-chart",
    "id": "diverging",
    "title": "Chênh lệch, tiếng Việt"
  },
  {
    "page": "Map chart",
    "href": "/docs/components/map-chart",
    "id": "provinces",
    "title": "Việt Nam, 34 tỉnh, thành"
  },
  {
    "page": "Map chart",
    "href": "/docs/components/map-chart",
    "id": "vietnam",
    "title": "Việt Nam, theo địa điểm"
  },
  {
    "page": "Marker",
    "href": "/docs/components/marker",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Marker",
    "href": "/docs/components/marker",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Marker",
    "href": "/docs/components/marker",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Marker",
    "href": "/docs/components/marker",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Marker",
    "href": "/docs/components/marker",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Marker",
    "href": "/docs/components/marker",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Marker",
    "href": "/docs/components/marker",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Marker",
    "href": "/docs/components/marker",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Marker",
    "href": "/docs/components/marker",
    "id": "variants",
    "title": "Biến thể"
  },
  {
    "page": "Marker",
    "href": "/docs/components/marker",
    "id": "status",
    "title": "Trạng thái đang chạy"
  },
  {
    "page": "Marker",
    "href": "/docs/components/marker",
    "id": "link-button",
    "title": "Link và nút"
  },
  {
    "page": "Menu",
    "href": "/docs/components/menu",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Menu",
    "href": "/docs/components/menu",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Menu",
    "href": "/docs/components/menu",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Menu",
    "href": "/docs/components/menu",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Menu",
    "href": "/docs/components/menu",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Menu",
    "href": "/docs/components/menu",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Menu",
    "href": "/docs/components/menu",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Menu",
    "href": "/docs/components/menu",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Menu",
    "href": "/docs/components/menu",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Menu",
    "href": "/docs/components/menu",
    "id": "basic",
    "title": "Cơ bản"
  },
  {
    "page": "Menu",
    "href": "/docs/components/menu",
    "id": "icon-trigger",
    "title": "Nút ba chấm"
  },
  {
    "page": "Menu",
    "href": "/docs/components/menu",
    "id": "groups",
    "title": "Nhóm, chữ phụ, dòng khoá"
  },
  {
    "page": "Menu",
    "href": "/docs/components/menu",
    "id": "header",
    "title": "Phần đầu tài khoản"
  },
  {
    "page": "Menu",
    "href": "/docs/components/menu",
    "id": "account",
    "title": "Chọn tài khoản"
  },
  {
    "page": "Menu",
    "href": "/docs/components/menu",
    "id": "checkbox-radio",
    "title": "Bật tắt, chọn một"
  },
  {
    "page": "Menu",
    "href": "/docs/components/menu",
    "id": "switch",
    "title": "Dòng có công tắc"
  },
  {
    "page": "Menu",
    "href": "/docs/components/menu",
    "id": "submenu",
    "title": "Menu con"
  },
  {
    "page": "Menu",
    "href": "/docs/components/menu",
    "id": "sizes",
    "title": "Cỡ"
  },
  {
    "page": "Menubar",
    "href": "/docs/components/menubar",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Menubar",
    "href": "/docs/components/menubar",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Menubar",
    "href": "/docs/components/menubar",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Menubar",
    "href": "/docs/components/menubar",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Menubar",
    "href": "/docs/components/menubar",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Menubar",
    "href": "/docs/components/menubar",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Menubar",
    "href": "/docs/components/menubar",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Menubar",
    "href": "/docs/components/menubar",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Menubar",
    "href": "/docs/components/menubar",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Menubar",
    "href": "/docs/components/menubar",
    "id": "default",
    "title": "Mặc định"
  },
  {
    "page": "Menubar",
    "href": "/docs/components/menubar",
    "id": "md",
    "title": "Size md"
  },
  {
    "page": "Message",
    "href": "/docs/components/message",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Message",
    "href": "/docs/components/message",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Message",
    "href": "/docs/components/message",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Message",
    "href": "/docs/components/message",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Message",
    "href": "/docs/components/message",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Message",
    "href": "/docs/components/message",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Message",
    "href": "/docs/components/message",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Message",
    "href": "/docs/components/message",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Message",
    "href": "/docs/components/message",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Message",
    "href": "/docs/components/message",
    "id": "thread",
    "title": "Luồng tin"
  },
  {
    "page": "Message",
    "href": "/docs/components/message",
    "id": "status",
    "title": "Trạng thái gửi"
  },
  {
    "page": "Message",
    "href": "/docs/components/message",
    "id": "attachments",
    "title": "Tệp, thoại, ảnh, video"
  },
  {
    "page": "Message",
    "href": "/docs/components/message",
    "id": "links",
    "title": "Liên kết"
  },
  {
    "page": "Message scroller",
    "href": "/docs/components/message-scroller",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Message scroller",
    "href": "/docs/components/message-scroller",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Message scroller",
    "href": "/docs/components/message-scroller",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Message scroller",
    "href": "/docs/components/message-scroller",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Message scroller",
    "href": "/docs/components/message-scroller",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Message scroller",
    "href": "/docs/components/message-scroller",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Message scroller",
    "href": "/docs/components/message-scroller",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Message scroller",
    "href": "/docs/components/message-scroller",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Message scroller",
    "href": "/docs/components/message-scroller",
    "id": "streaming",
    "title": "Stream câu trả lời"
  },
  {
    "page": "Message scroller",
    "href": "/docs/components/message-scroller",
    "id": "questions",
    "title": "Nhảy giữa các câu hỏi"
  },
  {
    "page": "Message scroller",
    "href": "/docs/components/message-scroller",
    "id": "unread",
    "title": "Tin chưa đọc và tin cũ hơn"
  },
  {
    "page": "Message scroller",
    "href": "/docs/components/message-scroller",
    "id": "long",
    "title": "Hội thoại dài"
  },
  {
    "page": "Message scroller",
    "href": "/docs/components/message-scroller",
    "id": "virtual",
    "title": "Hàng chục nghìn tin: danh sách ảo"
  },
  {
    "page": "Meter",
    "href": "/docs/components/meter",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Meter",
    "href": "/docs/components/meter",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Meter",
    "href": "/docs/components/meter",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Meter",
    "href": "/docs/components/meter",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Meter",
    "href": "/docs/components/meter",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Meter",
    "href": "/docs/components/meter",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Meter",
    "href": "/docs/components/meter",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Meter",
    "href": "/docs/components/meter",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Meter",
    "href": "/docs/components/meter",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Meter",
    "href": "/docs/components/meter",
    "id": "zones",
    "title": "Vùng ngưỡng"
  },
  {
    "page": "Meter",
    "href": "/docs/components/meter",
    "id": "size",
    "title": "Size"
  },
  {
    "page": "Meter",
    "href": "/docs/components/meter",
    "id": "single",
    "title": "Single và mục tiêu"
  },
  {
    "page": "Meter",
    "href": "/docs/components/meter",
    "id": "bar",
    "title": "Thanh ngang"
  },
  {
    "page": "Meter",
    "href": "/docs/components/meter",
    "id": "custom",
    "title": "Thang và vùng riêng"
  },
  {
    "page": "Metric",
    "href": "/docs/components/metric",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Metric",
    "href": "/docs/components/metric",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Metric",
    "href": "/docs/components/metric",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Metric",
    "href": "/docs/components/metric",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Metric",
    "href": "/docs/components/metric",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Metric",
    "href": "/docs/components/metric",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Metric",
    "href": "/docs/components/metric",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Metric",
    "href": "/docs/components/metric",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Metric",
    "href": "/docs/components/metric",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Metric",
    "href": "/docs/components/metric",
    "id": "default",
    "title": "Metric"
  },
  {
    "page": "Metric",
    "href": "/docs/components/metric",
    "id": "size",
    "title": "Size"
  },
  {
    "page": "Metric",
    "href": "/docs/components/metric",
    "id": "placement",
    "title": "Vị trí icon"
  },
  {
    "page": "Metric",
    "href": "/docs/components/metric",
    "id": "parts",
    "title": "Phần phụ"
  },
  {
    "page": "Metric",
    "href": "/docs/components/metric",
    "id": "trend",
    "title": "MetricTrend"
  },
  {
    "page": "Metric",
    "href": "/docs/components/metric",
    "id": "direction",
    "title": "Giảm là tốt"
  },
  {
    "page": "Metric",
    "href": "/docs/components/metric",
    "id": "on-brand",
    "title": "Trên nền brand"
  },
  {
    "page": "Model selector",
    "href": "/docs/components/model-selector",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Model selector",
    "href": "/docs/components/model-selector",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Model selector",
    "href": "/docs/components/model-selector",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Model selector",
    "href": "/docs/components/model-selector",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Model selector",
    "href": "/docs/components/model-selector",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Model selector",
    "href": "/docs/components/model-selector",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Model selector",
    "href": "/docs/components/model-selector",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Model selector",
    "href": "/docs/components/model-selector",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Model selector",
    "href": "/docs/components/model-selector",
    "id": "demo",
    "title": "Demo"
  },
  {
    "page": "Native select",
    "href": "/docs/components/native-select",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Native select",
    "href": "/docs/components/native-select",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Native select",
    "href": "/docs/components/native-select",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Native select",
    "href": "/docs/components/native-select",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Native select",
    "href": "/docs/components/native-select",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Native select",
    "href": "/docs/components/native-select",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Native select",
    "href": "/docs/components/native-select",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Native select",
    "href": "/docs/components/native-select",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Native select",
    "href": "/docs/components/native-select",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Native select",
    "href": "/docs/components/native-select",
    "id": "basic",
    "title": "Cơ bản"
  },
  {
    "page": "Native select",
    "href": "/docs/components/native-select",
    "id": "group",
    "title": "Nhóm"
  },
  {
    "page": "Native select",
    "href": "/docs/components/native-select",
    "id": "size",
    "title": "Size"
  },
  {
    "page": "Native select",
    "href": "/docs/components/native-select",
    "id": "invalid",
    "title": "Invalid và disabled"
  },
  {
    "page": "Navigation menu",
    "href": "/docs/components/navigation-menu",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Navigation menu",
    "href": "/docs/components/navigation-menu",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Navigation menu",
    "href": "/docs/components/navigation-menu",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Navigation menu",
    "href": "/docs/components/navigation-menu",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Navigation menu",
    "href": "/docs/components/navigation-menu",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Navigation menu",
    "href": "/docs/components/navigation-menu",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Navigation menu",
    "href": "/docs/components/navigation-menu",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Navigation menu",
    "href": "/docs/components/navigation-menu",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Navigation menu",
    "href": "/docs/components/navigation-menu",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Navigation menu",
    "href": "/docs/components/navigation-menu",
    "id": "app",
    "title": "App"
  },
  {
    "page": "Navigation menu",
    "href": "/docs/components/navigation-menu",
    "id": "website",
    "title": "Website"
  },
  {
    "page": "Navigation menu",
    "href": "/docs/components/navigation-menu",
    "id": "line",
    "title": "Trông như tab"
  },
  {
    "page": "Navigation menu",
    "href": "/docs/components/navigation-menu",
    "id": "icon",
    "title": "Có icon"
  },
  {
    "page": "Number input",
    "href": "/docs/components/number-input",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Number input",
    "href": "/docs/components/number-input",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Number input",
    "href": "/docs/components/number-input",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Number input",
    "href": "/docs/components/number-input",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Number input",
    "href": "/docs/components/number-input",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Number input",
    "href": "/docs/components/number-input",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Number input",
    "href": "/docs/components/number-input",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Number input",
    "href": "/docs/components/number-input",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Number input",
    "href": "/docs/components/number-input",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Number input",
    "href": "/docs/components/number-input",
    "id": "horizontal",
    "title": "Controls horizontal"
  },
  {
    "page": "Number input",
    "href": "/docs/components/number-input",
    "id": "vertical",
    "title": "Controls vertical"
  },
  {
    "page": "Number input",
    "href": "/docs/components/number-input",
    "id": "size",
    "title": "Size"
  },
  {
    "page": "Number input",
    "href": "/docs/components/number-input",
    "id": "format",
    "title": "Định dạng"
  },
  {
    "page": "Number input",
    "href": "/docs/components/number-input",
    "id": "state",
    "title": "Invalid, disabled, read-only"
  },
  {
    "page": "Page header",
    "href": "/docs/components/page-header",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Page header",
    "href": "/docs/components/page-header",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Page header",
    "href": "/docs/components/page-header",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Page header",
    "href": "/docs/components/page-header",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Page header",
    "href": "/docs/components/page-header",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Page header",
    "href": "/docs/components/page-header",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Page header",
    "href": "/docs/components/page-header",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Page header",
    "href": "/docs/components/page-header",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Page header",
    "href": "/docs/components/page-header",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Page header",
    "href": "/docs/components/page-header",
    "id": "page",
    "title": "Page header"
  },
  {
    "page": "Page header",
    "href": "/docs/components/page-header",
    "id": "cover",
    "title": "Ảnh bìa"
  },
  {
    "page": "Page header",
    "href": "/docs/components/page-header",
    "id": "section",
    "title": "Section header"
  },
  {
    "page": "Pagination",
    "href": "/docs/components/pagination",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Pagination",
    "href": "/docs/components/pagination",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Pagination",
    "href": "/docs/components/pagination",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Pagination",
    "href": "/docs/components/pagination",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Pagination",
    "href": "/docs/components/pagination",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Pagination",
    "href": "/docs/components/pagination",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Pagination",
    "href": "/docs/components/pagination",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Pagination",
    "href": "/docs/components/pagination",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Pagination",
    "href": "/docs/components/pagination",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Pagination",
    "href": "/docs/components/pagination",
    "id": "page",
    "title": "Cuối trang"
  },
  {
    "page": "Pagination",
    "href": "/docs/components/pagination",
    "id": "style",
    "title": "Màu và hình ô hiện tại"
  },
  {
    "page": "Pagination",
    "href": "/docs/components/pagination",
    "id": "card",
    "title": "Chân thẻ, bảng"
  },
  {
    "page": "Pagination",
    "href": "/docs/components/pagination",
    "id": "minimal",
    "title": "Tối giản"
  },
  {
    "page": "Pagination",
    "href": "/docs/components/pagination",
    "id": "advanced",
    "title": "Nâng cao"
  },
  {
    "page": "Pagination",
    "href": "/docs/components/pagination",
    "id": "group",
    "title": "Nhóm nút liền"
  },
  {
    "page": "Pagination",
    "href": "/docs/components/pagination",
    "id": "compact",
    "title": "Bản gọn"
  },
  {
    "page": "Password input",
    "href": "/docs/components/password-input",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Password input",
    "href": "/docs/components/password-input",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Password input",
    "href": "/docs/components/password-input",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Password input",
    "href": "/docs/components/password-input",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Password input",
    "href": "/docs/components/password-input",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Password input",
    "href": "/docs/components/password-input",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Password input",
    "href": "/docs/components/password-input",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Password input",
    "href": "/docs/components/password-input",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Password input",
    "href": "/docs/components/password-input",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Password input",
    "href": "/docs/components/password-input",
    "id": "new",
    "title": "Tạo mật khẩu mới"
  },
  {
    "page": "Password input",
    "href": "/docs/components/password-input",
    "id": "sign-in",
    "title": "Đăng nhập"
  },
  {
    "page": "Password input",
    "href": "/docs/components/password-input",
    "id": "strength",
    "title": "Các mức"
  },
  {
    "page": "Password input",
    "href": "/docs/components/password-input",
    "id": "size",
    "title": "Size"
  },
  {
    "page": "Payment method icon",
    "href": "/docs/components/payment-method-icon",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Payment method icon",
    "href": "/docs/components/payment-method-icon",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Payment method icon",
    "href": "/docs/components/payment-method-icon",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Payment method icon",
    "href": "/docs/components/payment-method-icon",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Payment method icon",
    "href": "/docs/components/payment-method-icon",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Payment method icon",
    "href": "/docs/components/payment-method-icon",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Payment method icon",
    "href": "/docs/components/payment-method-icon",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Payment method icon",
    "href": "/docs/components/payment-method-icon",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Payment method icon",
    "href": "/docs/components/payment-method-icon",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Payment method icon",
    "href": "/docs/components/payment-method-icon",
    "id": "methods",
    "title": "Hình có sẵn"
  },
  {
    "page": "Payment method icon",
    "href": "/docs/components/payment-method-icon",
    "id": "custom",
    "title": "Logo riêng"
  },
  {
    "page": "Payment method icon",
    "href": "/docs/components/payment-method-icon",
    "id": "choice",
    "title": "Trong form thanh toán"
  },
  {
    "page": "Plan",
    "href": "/docs/components/plan",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Plan",
    "href": "/docs/components/plan",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Plan",
    "href": "/docs/components/plan",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Plan",
    "href": "/docs/components/plan",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Plan",
    "href": "/docs/components/plan",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Plan",
    "href": "/docs/components/plan",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Plan",
    "href": "/docs/components/plan",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Plan",
    "href": "/docs/components/plan",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Plan",
    "href": "/docs/components/plan",
    "id": "demo",
    "title": "Demo"
  },
  {
    "page": "Plan",
    "href": "/docs/components/plan",
    "id": "running",
    "title": "Đang viết kế hoạch"
  },
  {
    "page": "Popover",
    "href": "/docs/components/popover",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Popover",
    "href": "/docs/components/popover",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Popover",
    "href": "/docs/components/popover",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Popover",
    "href": "/docs/components/popover",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Popover",
    "href": "/docs/components/popover",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Popover",
    "href": "/docs/components/popover",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Popover",
    "href": "/docs/components/popover",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Popover",
    "href": "/docs/components/popover",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Popover",
    "href": "/docs/components/popover",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Popover",
    "href": "/docs/components/popover",
    "id": "basic",
    "title": "Cơ bản"
  },
  {
    "page": "Popover",
    "href": "/docs/components/popover",
    "id": "form",
    "title": "Có ô nhập"
  },
  {
    "page": "Popover",
    "href": "/docs/components/popover",
    "id": "arrow",
    "title": "Mũi tên và cạnh"
  },
  {
    "page": "Popover",
    "href": "/docs/components/popover",
    "id": "info",
    "title": "Chỉ có thông tin"
  },
  {
    "page": "Popover",
    "href": "/docs/components/popover",
    "id": "hover",
    "title": "Rê chuột cũng mở"
  },
  {
    "page": "Progress",
    "href": "/docs/components/progress",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Progress",
    "href": "/docs/components/progress",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Progress",
    "href": "/docs/components/progress",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Progress",
    "href": "/docs/components/progress",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Progress",
    "href": "/docs/components/progress",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Progress",
    "href": "/docs/components/progress",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Progress",
    "href": "/docs/components/progress",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Progress",
    "href": "/docs/components/progress",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Progress",
    "href": "/docs/components/progress",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Progress",
    "href": "/docs/components/progress",
    "id": "tone",
    "title": "Tone"
  },
  {
    "page": "Progress",
    "href": "/docs/components/progress",
    "id": "size",
    "title": "Size"
  },
  {
    "page": "Progress",
    "href": "/docs/components/progress",
    "id": "label",
    "title": "Vị trí nhãn"
  },
  {
    "page": "Progress",
    "href": "/docs/components/progress",
    "id": "circle",
    "title": "Vòng"
  },
  {
    "page": "Progress",
    "href": "/docs/components/progress",
    "id": "half-circle",
    "title": "Nửa vòng"
  },
  {
    "page": "Prompt input",
    "href": "/docs/components/prompt-input",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Prompt input",
    "href": "/docs/components/prompt-input",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Prompt input",
    "href": "/docs/components/prompt-input",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Prompt input",
    "href": "/docs/components/prompt-input",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Prompt input",
    "href": "/docs/components/prompt-input",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Prompt input",
    "href": "/docs/components/prompt-input",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Prompt input",
    "href": "/docs/components/prompt-input",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Prompt input",
    "href": "/docs/components/prompt-input",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Prompt input",
    "href": "/docs/components/prompt-input",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Prompt input",
    "href": "/docs/components/prompt-input",
    "id": "chat",
    "title": "Gửi lời nhắc"
  },
  {
    "page": "Prompt input",
    "href": "/docs/components/prompt-input",
    "id": "variants",
    "title": "Style"
  },
  {
    "page": "Prompt input",
    "href": "/docs/components/prompt-input",
    "id": "layout",
    "title": "Layout và size"
  },
  {
    "page": "Prompt input",
    "href": "/docs/components/prompt-input",
    "id": "states",
    "title": "Trạng thái"
  },
  {
    "page": "Property field",
    "href": "/docs/components/property-field",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Property field",
    "href": "/docs/components/property-field",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Property field",
    "href": "/docs/components/property-field",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Property field",
    "href": "/docs/components/property-field",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Property field",
    "href": "/docs/components/property-field",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Property field",
    "href": "/docs/components/property-field",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Property field",
    "href": "/docs/components/property-field",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Property field",
    "href": "/docs/components/property-field",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Property field",
    "href": "/docs/components/property-field",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Property field",
    "href": "/docs/components/property-field",
    "id": "task",
    "title": "Thuộc tính task"
  },
  {
    "page": "Property field",
    "href": "/docs/components/property-field",
    "id": "empty",
    "title": "Trống"
  },
  {
    "page": "Questionnaire",
    "href": "/docs/components/questionnaire",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Questionnaire",
    "href": "/docs/components/questionnaire",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Questionnaire",
    "href": "/docs/components/questionnaire",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Questionnaire",
    "href": "/docs/components/questionnaire",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Questionnaire",
    "href": "/docs/components/questionnaire",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Questionnaire",
    "href": "/docs/components/questionnaire",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Questionnaire",
    "href": "/docs/components/questionnaire",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Questionnaire",
    "href": "/docs/components/questionnaire",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Questionnaire",
    "href": "/docs/components/questionnaire",
    "id": "demo",
    "title": "Demo"
  },
  {
    "page": "Questionnaire",
    "href": "/docs/components/questionnaire",
    "id": "shortcuts",
    "title": "Phím số"
  },
  {
    "page": "Queue",
    "href": "/docs/components/queue",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Queue",
    "href": "/docs/components/queue",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Queue",
    "href": "/docs/components/queue",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Queue",
    "href": "/docs/components/queue",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Queue",
    "href": "/docs/components/queue",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Queue",
    "href": "/docs/components/queue",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Queue",
    "href": "/docs/components/queue",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Queue",
    "href": "/docs/components/queue",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Queue",
    "href": "/docs/components/queue",
    "id": "demo",
    "title": "Demo"
  },
  {
    "page": "Radar chart",
    "href": "/docs/components/radar-chart",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Radar chart",
    "href": "/docs/components/radar-chart",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Radar chart",
    "href": "/docs/components/radar-chart",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Radar chart",
    "href": "/docs/components/radar-chart",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Radar chart",
    "href": "/docs/components/radar-chart",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Radar chart",
    "href": "/docs/components/radar-chart",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Radar chart",
    "href": "/docs/components/radar-chart",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Radar chart",
    "href": "/docs/components/radar-chart",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Radar chart",
    "href": "/docs/components/radar-chart",
    "id": "basic",
    "title": "Hai đối tượng"
  },
  {
    "page": "Radar chart",
    "href": "/docs/components/radar-chart",
    "id": "legend",
    "title": "Chú thích bên phải, số ở vòng"
  },
  {
    "page": "Radar chart",
    "href": "/docs/components/radar-chart",
    "id": "single",
    "title": "Một đối tượng"
  },
  {
    "page": "Radio group",
    "href": "/docs/components/radio-group",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Radio group",
    "href": "/docs/components/radio-group",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Radio group",
    "href": "/docs/components/radio-group",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Radio group",
    "href": "/docs/components/radio-group",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Radio group",
    "href": "/docs/components/radio-group",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Radio group",
    "href": "/docs/components/radio-group",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Radio group",
    "href": "/docs/components/radio-group",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Radio group",
    "href": "/docs/components/radio-group",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Radio group",
    "href": "/docs/components/radio-group",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Radio group",
    "href": "/docs/components/radio-group",
    "id": "vertical",
    "title": "Dọc"
  },
  {
    "page": "Radio group",
    "href": "/docs/components/radio-group",
    "id": "horizontal",
    "title": "Ngang"
  },
  {
    "page": "Radio group",
    "href": "/docs/components/radio-group",
    "id": "responsive",
    "title": "Responsive"
  },
  {
    "page": "Radio group",
    "href": "/docs/components/radio-group",
    "id": "size",
    "title": "Size"
  },
  {
    "page": "Radio group",
    "href": "/docs/components/radio-group",
    "id": "description",
    "title": "Có mô tả từng mục"
  },
  {
    "page": "Radio group",
    "href": "/docs/components/radio-group",
    "id": "invalid",
    "title": "Lỗi"
  },
  {
    "page": "Radio group",
    "href": "/docs/components/radio-group",
    "id": "disabled",
    "title": "Khoá"
  },
  {
    "page": "Radio group",
    "href": "/docs/components/radio-group",
    "id": "form",
    "title": "Trong form"
  },
  {
    "page": "Rating",
    "href": "/docs/components/rating",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Rating",
    "href": "/docs/components/rating",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Rating",
    "href": "/docs/components/rating",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Rating",
    "href": "/docs/components/rating",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Rating",
    "href": "/docs/components/rating",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Rating",
    "href": "/docs/components/rating",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Rating",
    "href": "/docs/components/rating",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Rating",
    "href": "/docs/components/rating",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Rating",
    "href": "/docs/components/rating",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Rating",
    "href": "/docs/components/rating",
    "id": "display",
    "title": "Rating"
  },
  {
    "page": "Rating",
    "href": "/docs/components/rating",
    "id": "compact",
    "title": "Compact và tone"
  },
  {
    "page": "Rating",
    "href": "/docs/components/rating",
    "id": "input",
    "title": "RatingInput"
  },
  {
    "page": "Rating",
    "href": "/docs/components/rating",
    "id": "scale",
    "title": "RatingScale"
  },
  {
    "page": "Rating",
    "href": "/docs/components/rating",
    "id": "field",
    "title": "Rating field"
  },
  {
    "page": "Reasoning",
    "href": "/docs/components/reasoning",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Reasoning",
    "href": "/docs/components/reasoning",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Reasoning",
    "href": "/docs/components/reasoning",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Reasoning",
    "href": "/docs/components/reasoning",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Reasoning",
    "href": "/docs/components/reasoning",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Reasoning",
    "href": "/docs/components/reasoning",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Reasoning",
    "href": "/docs/components/reasoning",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Reasoning",
    "href": "/docs/components/reasoning",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Reasoning",
    "href": "/docs/components/reasoning",
    "id": "demo",
    "title": "Demo"
  },
  {
    "page": "Requirement list",
    "href": "/docs/components/requirement-list",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Requirement list",
    "href": "/docs/components/requirement-list",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Requirement list",
    "href": "/docs/components/requirement-list",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Requirement list",
    "href": "/docs/components/requirement-list",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Requirement list",
    "href": "/docs/components/requirement-list",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Requirement list",
    "href": "/docs/components/requirement-list",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Requirement list",
    "href": "/docs/components/requirement-list",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Requirement list",
    "href": "/docs/components/requirement-list",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Requirement list",
    "href": "/docs/components/requirement-list",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Requirement list",
    "href": "/docs/components/requirement-list",
    "id": "password",
    "title": "Mật khẩu mới"
  },
  {
    "page": "Requirement list",
    "href": "/docs/components/requirement-list",
    "id": "sizes",
    "title": "Size và trạng thái"
  },
  {
    "page": "Resizable",
    "href": "/docs/components/resizable",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Resizable",
    "href": "/docs/components/resizable",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Resizable",
    "href": "/docs/components/resizable",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Resizable",
    "href": "/docs/components/resizable",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Resizable",
    "href": "/docs/components/resizable",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Resizable",
    "href": "/docs/components/resizable",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Resizable",
    "href": "/docs/components/resizable",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Resizable",
    "href": "/docs/components/resizable",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Resizable",
    "href": "/docs/components/resizable",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Resizable",
    "href": "/docs/components/resizable",
    "id": "horizontal",
    "title": "Ngang"
  },
  {
    "page": "Resizable",
    "href": "/docs/components/resizable",
    "id": "vertical",
    "title": "Dọc"
  },
  {
    "page": "Resizable",
    "href": "/docs/components/resizable",
    "id": "three",
    "title": "Ba vùng, không núm"
  },
  {
    "page": "Resizable",
    "href": "/docs/components/resizable",
    "id": "sidebar",
    "title": "Thanh bên theo px, có nút ẩn hiện"
  },
  {
    "page": "Resizable",
    "href": "/docs/components/resizable",
    "id": "saved",
    "title": "Nhớ bố cục, nhóm lồng nhau"
  },
  {
    "page": "Resource schedule",
    "href": "/docs/components/resource-schedule",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Resource schedule",
    "href": "/docs/components/resource-schedule",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Resource schedule",
    "href": "/docs/components/resource-schedule",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Resource schedule",
    "href": "/docs/components/resource-schedule",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Resource schedule",
    "href": "/docs/components/resource-schedule",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Resource schedule",
    "href": "/docs/components/resource-schedule",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Resource schedule",
    "href": "/docs/components/resource-schedule",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Resource schedule",
    "href": "/docs/components/resource-schedule",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Resource schedule",
    "href": "/docs/components/resource-schedule",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Resource schedule",
    "href": "/docs/components/resource-schedule",
    "id": "hours",
    "title": "Theo giờ"
  },
  {
    "page": "Resource schedule",
    "href": "/docs/components/resource-schedule",
    "id": "days",
    "title": "Theo ngày"
  },
  {
    "page": "Rich text editor",
    "href": "/docs/components/rich-text-editor",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Rich text editor",
    "href": "/docs/components/rich-text-editor",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Rich text editor",
    "href": "/docs/components/rich-text-editor",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Rich text editor",
    "href": "/docs/components/rich-text-editor",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Rich text editor",
    "href": "/docs/components/rich-text-editor",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Rich text editor",
    "href": "/docs/components/rich-text-editor",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Rich text editor",
    "href": "/docs/components/rich-text-editor",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Rich text editor",
    "href": "/docs/components/rich-text-editor",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Rich text editor",
    "href": "/docs/components/rich-text-editor",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Rich text editor",
    "href": "/docs/components/rich-text-editor",
    "id": "default",
    "title": "Cơ bản"
  },
  {
    "page": "Rich text editor",
    "href": "/docs/components/rich-text-editor",
    "id": "advanced",
    "title": "Đầy đủ công cụ"
  },
  {
    "page": "Rich text editor",
    "href": "/docs/components/rich-text-editor",
    "id": "floating",
    "title": "Thanh nổi"
  },
  {
    "page": "Rich text editor",
    "href": "/docs/components/rich-text-editor",
    "id": "form",
    "title": "Trong form"
  },
  {
    "page": "Rich text editor",
    "href": "/docs/components/rich-text-editor",
    "id": "states",
    "title": "Chỉ đọc, khoá"
  },
  {
    "page": "Sankey chart",
    "href": "/docs/components/sankey-chart",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Sankey chart",
    "href": "/docs/components/sankey-chart",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Sankey chart",
    "href": "/docs/components/sankey-chart",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Sankey chart",
    "href": "/docs/components/sankey-chart",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Sankey chart",
    "href": "/docs/components/sankey-chart",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Sankey chart",
    "href": "/docs/components/sankey-chart",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Sankey chart",
    "href": "/docs/components/sankey-chart",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Sankey chart",
    "href": "/docs/components/sankey-chart",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Sankey chart",
    "href": "/docs/components/sankey-chart",
    "id": "basic",
    "title": "Cơ bản"
  },
  {
    "page": "Sankey chart",
    "href": "/docs/components/sankey-chart",
    "id": "order",
    "title": "Giữ thứ tự"
  },
  {
    "page": "Scatter chart",
    "href": "/docs/components/scatter-chart",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Scatter chart",
    "href": "/docs/components/scatter-chart",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Scatter chart",
    "href": "/docs/components/scatter-chart",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Scatter chart",
    "href": "/docs/components/scatter-chart",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Scatter chart",
    "href": "/docs/components/scatter-chart",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Scatter chart",
    "href": "/docs/components/scatter-chart",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Scatter chart",
    "href": "/docs/components/scatter-chart",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Scatter chart",
    "href": "/docs/components/scatter-chart",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Scatter chart",
    "href": "/docs/components/scatter-chart",
    "id": "category",
    "title": "Theo nhóm"
  },
  {
    "page": "Scatter chart",
    "href": "/docs/components/scatter-chart",
    "id": "bubble",
    "title": "Bong bóng"
  },
  {
    "page": "Scatter chart",
    "href": "/docs/components/scatter-chart",
    "id": "highlight",
    "title": "Làm nổi một nhóm"
  },
  {
    "page": "Scroll area",
    "href": "/docs/components/scroll-area",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Scroll area",
    "href": "/docs/components/scroll-area",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Scroll area",
    "href": "/docs/components/scroll-area",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Scroll area",
    "href": "/docs/components/scroll-area",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Scroll area",
    "href": "/docs/components/scroll-area",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Scroll area",
    "href": "/docs/components/scroll-area",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Scroll area",
    "href": "/docs/components/scroll-area",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Scroll area",
    "href": "/docs/components/scroll-area",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Scroll area",
    "href": "/docs/components/scroll-area",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Scroll area",
    "href": "/docs/components/scroll-area",
    "id": "vertical",
    "title": "Cuộn dọc"
  },
  {
    "page": "Scroll area",
    "href": "/docs/components/scroll-area",
    "id": "horizontal",
    "title": "Cuộn ngang"
  },
  {
    "page": "Scroll area",
    "href": "/docs/components/scroll-area",
    "id": "size",
    "title": "Size và variant"
  },
  {
    "page": "Search bar",
    "href": "/docs/components/search-bar",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Search bar",
    "href": "/docs/components/search-bar",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Search bar",
    "href": "/docs/components/search-bar",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Search bar",
    "href": "/docs/components/search-bar",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Search bar",
    "href": "/docs/components/search-bar",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Search bar",
    "href": "/docs/components/search-bar",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Search bar",
    "href": "/docs/components/search-bar",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Search bar",
    "href": "/docs/components/search-bar",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Search bar",
    "href": "/docs/components/search-bar",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Search bar",
    "href": "/docs/components/search-bar",
    "id": "ios",
    "title": "iOS"
  },
  {
    "page": "Search bar",
    "href": "/docs/components/search-bar",
    "id": "android",
    "title": "Android"
  },
  {
    "page": "Search bar",
    "href": "/docs/components/search-bar",
    "id": "states",
    "title": "Trạng thái"
  },
  {
    "page": "Segmented control",
    "href": "/docs/components/segmented-control",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Segmented control",
    "href": "/docs/components/segmented-control",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Segmented control",
    "href": "/docs/components/segmented-control",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Segmented control",
    "href": "/docs/components/segmented-control",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Segmented control",
    "href": "/docs/components/segmented-control",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Segmented control",
    "href": "/docs/components/segmented-control",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Segmented control",
    "href": "/docs/components/segmented-control",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Segmented control",
    "href": "/docs/components/segmented-control",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Segmented control",
    "href": "/docs/components/segmented-control",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Segmented control",
    "href": "/docs/components/segmented-control",
    "id": "basic",
    "title": "Cơ bản"
  },
  {
    "page": "Segmented control",
    "href": "/docs/components/segmented-control",
    "id": "size",
    "title": "Size"
  },
  {
    "page": "Segmented control",
    "href": "/docs/components/segmented-control",
    "id": "icon",
    "title": "Icon và chỉ icon"
  },
  {
    "page": "Segmented control",
    "href": "/docs/components/segmented-control",
    "id": "badge",
    "title": "Count badge"
  },
  {
    "page": "Segmented control",
    "href": "/docs/components/segmented-control",
    "id": "fill",
    "title": "Chia đều bề ngang"
  },
  {
    "page": "Segmented control",
    "href": "/docs/components/segmented-control",
    "id": "overlay",
    "title": "Trên ảnh, video"
  },
  {
    "page": "Segmented control",
    "href": "/docs/components/segmented-control",
    "id": "disabled",
    "title": "Disabled"
  },
  {
    "page": "Select",
    "href": "/docs/components/select",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Select",
    "href": "/docs/components/select",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Select",
    "href": "/docs/components/select",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Select",
    "href": "/docs/components/select",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Select",
    "href": "/docs/components/select",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Select",
    "href": "/docs/components/select",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Select",
    "href": "/docs/components/select",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Select",
    "href": "/docs/components/select",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Select",
    "href": "/docs/components/select",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Select",
    "href": "/docs/components/select",
    "id": "basic",
    "title": "Cơ bản"
  },
  {
    "page": "Select",
    "href": "/docs/components/select",
    "id": "sizes",
    "title": "Cỡ"
  },
  {
    "page": "Select",
    "href": "/docs/components/select",
    "id": "description",
    "title": "Icon và chữ phụ"
  },
  {
    "page": "Select",
    "href": "/docs/components/select",
    "id": "dot",
    "title": "Chấm trạng thái"
  },
  {
    "page": "Select",
    "href": "/docs/components/select",
    "id": "avatar",
    "title": "Avatar"
  },
  {
    "page": "Select",
    "href": "/docs/components/select",
    "id": "groups",
    "title": "Nhóm, icon trong ô, dòng khoá"
  },
  {
    "page": "Select",
    "href": "/docs/components/select",
    "id": "inline",
    "title": "Inline select"
  },
  {
    "page": "Select",
    "href": "/docs/components/select",
    "id": "compact",
    "title": "Compact select"
  },
  {
    "page": "Select",
    "href": "/docs/components/select",
    "id": "states",
    "title": "Khoá, chỉ đọc, lỗi"
  },
  {
    "page": "Separator",
    "href": "/docs/components/separator",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Separator",
    "href": "/docs/components/separator",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Separator",
    "href": "/docs/components/separator",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Separator",
    "href": "/docs/components/separator",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Separator",
    "href": "/docs/components/separator",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Separator",
    "href": "/docs/components/separator",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Separator",
    "href": "/docs/components/separator",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Separator",
    "href": "/docs/components/separator",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Separator",
    "href": "/docs/components/separator",
    "id": "orientation",
    "title": "Orientation"
  },
  {
    "page": "Separator",
    "href": "/docs/components/separator",
    "id": "tone",
    "title": "Tone"
  },
  {
    "page": "Separator",
    "href": "/docs/components/separator",
    "id": "text",
    "title": "Có chữ"
  },
  {
    "page": "Separator",
    "href": "/docs/components/separator",
    "id": "action",
    "title": "Có nút"
  },
  {
    "page": "Separator",
    "href": "/docs/components/separator",
    "id": "band",
    "title": "Band"
  },
  {
    "page": "Sidebar",
    "href": "/docs/components/sidebar",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Sidebar",
    "href": "/docs/components/sidebar",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Sidebar",
    "href": "/docs/components/sidebar",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Sidebar",
    "href": "/docs/components/sidebar",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Sidebar",
    "href": "/docs/components/sidebar",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Sidebar",
    "href": "/docs/components/sidebar",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Sidebar",
    "href": "/docs/components/sidebar",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Sidebar",
    "href": "/docs/components/sidebar",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Sidebar",
    "href": "/docs/components/sidebar",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Sidebar",
    "href": "/docs/components/sidebar",
    "id": "default",
    "title": "Mặc định"
  },
  {
    "page": "Sidebar",
    "href": "/docs/components/sidebar",
    "id": "sections",
    "title": "Nhóm có tên, floating"
  },
  {
    "page": "Sidebar",
    "href": "/docs/components/sidebar",
    "id": "slim",
    "title": "Thu gọn"
  },
  {
    "page": "Sidebar",
    "href": "/docs/components/sidebar",
    "id": "surface",
    "title": "Nền xám"
  },
  {
    "page": "Sidebar",
    "href": "/docs/components/sidebar",
    "id": "dot",
    "title": "Chấm trạng thái"
  },
  {
    "page": "Sidebar",
    "href": "/docs/components/sidebar",
    "id": "rail",
    "title": "Rail dọc"
  },
  {
    "page": "Skeleton",
    "href": "/docs/components/skeleton",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Skeleton",
    "href": "/docs/components/skeleton",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Skeleton",
    "href": "/docs/components/skeleton",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Skeleton",
    "href": "/docs/components/skeleton",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Skeleton",
    "href": "/docs/components/skeleton",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Skeleton",
    "href": "/docs/components/skeleton",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Skeleton",
    "href": "/docs/components/skeleton",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Skeleton",
    "href": "/docs/components/skeleton",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Skeleton",
    "href": "/docs/components/skeleton",
    "id": "shape",
    "title": "Shape"
  },
  {
    "page": "Skeleton",
    "href": "/docs/components/skeleton",
    "id": "size",
    "title": "Size"
  },
  {
    "page": "Skeleton",
    "href": "/docs/components/skeleton",
    "id": "text",
    "title": "Skeleton text"
  },
  {
    "page": "Skeleton",
    "href": "/docs/components/skeleton",
    "id": "patterns",
    "title": "Mẫu ghép sẵn"
  },
  {
    "page": "Skeleton",
    "href": "/docs/components/skeleton",
    "id": "card",
    "title": "Ghép thành thẻ"
  },
  {
    "page": "Skip link",
    "href": "/docs/components/skip-link",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Skip link",
    "href": "/docs/components/skip-link",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Skip link",
    "href": "/docs/components/skip-link",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Skip link",
    "href": "/docs/components/skip-link",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Skip link",
    "href": "/docs/components/skip-link",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Skip link",
    "href": "/docs/components/skip-link",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Skip link",
    "href": "/docs/components/skip-link",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Skip link",
    "href": "/docs/components/skip-link",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Skip link",
    "href": "/docs/components/skip-link",
    "id": "demo",
    "title": "Thử"
  },
  {
    "page": "Slider",
    "href": "/docs/components/slider",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Slider",
    "href": "/docs/components/slider",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Slider",
    "href": "/docs/components/slider",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Slider",
    "href": "/docs/components/slider",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Slider",
    "href": "/docs/components/slider",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Slider",
    "href": "/docs/components/slider",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Slider",
    "href": "/docs/components/slider",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Slider",
    "href": "/docs/components/slider",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Slider",
    "href": "/docs/components/slider",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Slider",
    "href": "/docs/components/slider",
    "id": "field",
    "title": "Trong Field"
  },
  {
    "page": "Slider",
    "href": "/docs/components/slider",
    "id": "range",
    "title": "Khoảng (hai núm)"
  },
  {
    "page": "Slider",
    "href": "/docs/components/slider",
    "id": "size",
    "title": "Size"
  },
  {
    "page": "Slider",
    "href": "/docs/components/slider",
    "id": "thumb-style",
    "title": "Hình núm"
  },
  {
    "page": "Slider",
    "href": "/docs/components/slider",
    "id": "value-label",
    "title": "Nhãn giá trị"
  },
  {
    "page": "Slider",
    "href": "/docs/components/slider",
    "id": "vertical",
    "title": "Thanh dọc"
  },
  {
    "page": "Slider",
    "href": "/docs/components/slider",
    "id": "ticks",
    "title": "Vạch chia"
  },
  {
    "page": "Slider",
    "href": "/docs/components/slider",
    "id": "overlay",
    "title": "Overlay"
  },
  {
    "page": "Slider",
    "href": "/docs/components/slider",
    "id": "disabled",
    "title": "Disabled"
  },
  {
    "page": "Slider field",
    "href": "/docs/components/slider-field",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Slider field",
    "href": "/docs/components/slider-field",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Slider field",
    "href": "/docs/components/slider-field",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Slider field",
    "href": "/docs/components/slider-field",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Slider field",
    "href": "/docs/components/slider-field",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Slider field",
    "href": "/docs/components/slider-field",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Slider field",
    "href": "/docs/components/slider-field",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Slider field",
    "href": "/docs/components/slider-field",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Slider field",
    "href": "/docs/components/slider-field",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Slider field",
    "href": "/docs/components/slider-field",
    "id": "tone",
    "title": "Tone"
  },
  {
    "page": "Slider field",
    "href": "/docs/components/slider-field",
    "id": "size",
    "title": "Size"
  },
  {
    "page": "Slider field",
    "href": "/docs/components/slider-field",
    "id": "disabled",
    "title": "Disabled"
  },
  {
    "page": "Social button",
    "href": "/docs/components/social-button",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Social button",
    "href": "/docs/components/social-button",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Social button",
    "href": "/docs/components/social-button",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Social button",
    "href": "/docs/components/social-button",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Social button",
    "href": "/docs/components/social-button",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Social button",
    "href": "/docs/components/social-button",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Social button",
    "href": "/docs/components/social-button",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Social button",
    "href": "/docs/components/social-button",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Social button",
    "href": "/docs/components/social-button",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Social button",
    "href": "/docs/components/social-button",
    "id": "sign-in",
    "title": "Form đăng nhập"
  },
  {
    "page": "Social button",
    "href": "/docs/components/social-button",
    "id": "themes",
    "title": "Theme"
  },
  {
    "page": "Social button",
    "href": "/docs/components/social-button",
    "id": "sizes",
    "title": "Size"
  },
  {
    "page": "Sources",
    "href": "/docs/components/sources",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Sources",
    "href": "/docs/components/sources",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Sources",
    "href": "/docs/components/sources",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Sources",
    "href": "/docs/components/sources",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Sources",
    "href": "/docs/components/sources",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Sources",
    "href": "/docs/components/sources",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Sources",
    "href": "/docs/components/sources",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Sources",
    "href": "/docs/components/sources",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Sources",
    "href": "/docs/components/sources",
    "id": "demo",
    "title": "Demo"
  },
  {
    "page": "Spark chart",
    "href": "/docs/components/spark-chart",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Spark chart",
    "href": "/docs/components/spark-chart",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Spark chart",
    "href": "/docs/components/spark-chart",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Spark chart",
    "href": "/docs/components/spark-chart",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Spark chart",
    "href": "/docs/components/spark-chart",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Spark chart",
    "href": "/docs/components/spark-chart",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Spark chart",
    "href": "/docs/components/spark-chart",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Spark chart",
    "href": "/docs/components/spark-chart",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Spark chart",
    "href": "/docs/components/spark-chart",
    "id": "type",
    "title": "Type, trend, size"
  },
  {
    "page": "Spark chart",
    "href": "/docs/components/spark-chart",
    "id": "table",
    "title": "Trong bảng"
  },
  {
    "page": "Spinner",
    "href": "/docs/components/spinner",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Spinner",
    "href": "/docs/components/spinner",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Spinner",
    "href": "/docs/components/spinner",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Spinner",
    "href": "/docs/components/spinner",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Spinner",
    "href": "/docs/components/spinner",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Spinner",
    "href": "/docs/components/spinner",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Spinner",
    "href": "/docs/components/spinner",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Spinner",
    "href": "/docs/components/spinner",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Spinner",
    "href": "/docs/components/spinner",
    "id": "variant",
    "title": "Variant"
  },
  {
    "page": "Spinner",
    "href": "/docs/components/spinner",
    "id": "size",
    "title": "Size"
  },
  {
    "page": "Spinner",
    "href": "/docs/components/spinner",
    "id": "label",
    "title": "Có nhãn"
  },
  {
    "page": "Spinner",
    "href": "/docs/components/spinner",
    "id": "inline",
    "title": "Inline"
  },
  {
    "page": "Spinner",
    "href": "/docs/components/spinner",
    "id": "button",
    "title": "Trong Button"
  },
  {
    "page": "Spinner",
    "href": "/docs/components/spinner",
    "id": "busy",
    "title": "Vùng nội dung đang tải"
  },
  {
    "page": "Stack trace",
    "href": "/docs/components/stack-trace",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Stack trace",
    "href": "/docs/components/stack-trace",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Stack trace",
    "href": "/docs/components/stack-trace",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Stack trace",
    "href": "/docs/components/stack-trace",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Stack trace",
    "href": "/docs/components/stack-trace",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Stack trace",
    "href": "/docs/components/stack-trace",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Stack trace",
    "href": "/docs/components/stack-trace",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Stack trace",
    "href": "/docs/components/stack-trace",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Stack trace",
    "href": "/docs/components/stack-trace",
    "id": "demo",
    "title": "Demo"
  },
  {
    "page": "Status badge",
    "href": "/docs/components/status-badge",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Status badge",
    "href": "/docs/components/status-badge",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Status badge",
    "href": "/docs/components/status-badge",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Status badge",
    "href": "/docs/components/status-badge",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Status badge",
    "href": "/docs/components/status-badge",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Status badge",
    "href": "/docs/components/status-badge",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Status badge",
    "href": "/docs/components/status-badge",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Status badge",
    "href": "/docs/components/status-badge",
    "id": "status",
    "title": "Status"
  },
  {
    "page": "Status badge",
    "href": "/docs/components/status-badge",
    "id": "size",
    "title": "Size"
  },
  {
    "page": "Status badge",
    "href": "/docs/components/status-badge",
    "id": "label",
    "title": "Đổi chữ"
  },
  {
    "page": "Steps",
    "href": "/docs/components/steps",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Steps",
    "href": "/docs/components/steps",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Steps",
    "href": "/docs/components/steps",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Steps",
    "href": "/docs/components/steps",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Steps",
    "href": "/docs/components/steps",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Steps",
    "href": "/docs/components/steps",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Steps",
    "href": "/docs/components/steps",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Steps",
    "href": "/docs/components/steps",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Steps",
    "href": "/docs/components/steps",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Steps",
    "href": "/docs/components/steps",
    "id": "horizontal",
    "title": "Horizontal"
  },
  {
    "page": "Steps",
    "href": "/docs/components/steps",
    "id": "number",
    "title": "Số"
  },
  {
    "page": "Steps",
    "href": "/docs/components/steps",
    "id": "featured-icon",
    "title": "Featured icon"
  },
  {
    "page": "Steps",
    "href": "/docs/components/steps",
    "id": "vertical",
    "title": "Vertical"
  },
  {
    "page": "Steps",
    "href": "/docs/components/steps",
    "id": "line",
    "title": "Line"
  },
  {
    "page": "Steps",
    "href": "/docs/components/steps",
    "id": "inline",
    "title": "Inline và minimal"
  },
  {
    "page": "Steps",
    "href": "/docs/components/steps",
    "id": "error",
    "title": "Lỗi"
  },
  {
    "page": "Subagent",
    "href": "/docs/components/subagent",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Subagent",
    "href": "/docs/components/subagent",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Subagent",
    "href": "/docs/components/subagent",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Subagent",
    "href": "/docs/components/subagent",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Subagent",
    "href": "/docs/components/subagent",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Subagent",
    "href": "/docs/components/subagent",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Subagent",
    "href": "/docs/components/subagent",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Subagent",
    "href": "/docs/components/subagent",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Subagent",
    "href": "/docs/components/subagent",
    "id": "demo",
    "title": "Demo"
  },
  {
    "page": "Subagent",
    "href": "/docs/components/subagent",
    "id": "states",
    "title": "Nhiều tác tử song song"
  },
  {
    "page": "Switch",
    "href": "/docs/components/switch",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Switch",
    "href": "/docs/components/switch",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Switch",
    "href": "/docs/components/switch",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Switch",
    "href": "/docs/components/switch",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Switch",
    "href": "/docs/components/switch",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Switch",
    "href": "/docs/components/switch",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Switch",
    "href": "/docs/components/switch",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Switch",
    "href": "/docs/components/switch",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Switch",
    "href": "/docs/components/switch",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Switch",
    "href": "/docs/components/switch",
    "id": "states",
    "title": "Tắt, bật"
  },
  {
    "page": "Switch",
    "href": "/docs/components/switch",
    "id": "size",
    "title": "Size"
  },
  {
    "page": "Switch",
    "href": "/docs/components/switch",
    "id": "variant",
    "title": "Kiểu"
  },
  {
    "page": "Switch",
    "href": "/docs/components/switch",
    "id": "icon",
    "title": "Icon trong núm"
  },
  {
    "page": "Switch",
    "href": "/docs/components/switch",
    "id": "description",
    "title": "Có mô tả"
  },
  {
    "page": "Switch",
    "href": "/docs/components/switch",
    "id": "trailing",
    "title": "Dòng cài đặt"
  },
  {
    "page": "Switch",
    "href": "/docs/components/switch",
    "id": "disabled-invalid",
    "title": "Khoá và lỗi"
  },
  {
    "page": "Tab bar",
    "href": "/docs/components/tab-bar",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Tab bar",
    "href": "/docs/components/tab-bar",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Tab bar",
    "href": "/docs/components/tab-bar",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Tab bar",
    "href": "/docs/components/tab-bar",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Tab bar",
    "href": "/docs/components/tab-bar",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Tab bar",
    "href": "/docs/components/tab-bar",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Tab bar",
    "href": "/docs/components/tab-bar",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Tab bar",
    "href": "/docs/components/tab-bar",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Tab bar",
    "href": "/docs/components/tab-bar",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Tab bar",
    "href": "/docs/components/tab-bar",
    "id": "ios",
    "title": "iOS docked"
  },
  {
    "page": "Tab bar",
    "href": "/docs/components/tab-bar",
    "id": "android",
    "title": "Android"
  },
  {
    "page": "Tab bar",
    "href": "/docs/components/tab-bar",
    "id": "floating",
    "title": "Floating và action"
  },
  {
    "page": "Table",
    "href": "/docs/components/table",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Table",
    "href": "/docs/components/table",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Table",
    "href": "/docs/components/table",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Table",
    "href": "/docs/components/table",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Table",
    "href": "/docs/components/table",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Table",
    "href": "/docs/components/table",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Table",
    "href": "/docs/components/table",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Table",
    "href": "/docs/components/table",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Table",
    "href": "/docs/components/table",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Table",
    "href": "/docs/components/table",
    "id": "basic",
    "title": "Cơ bản"
  },
  {
    "page": "Table",
    "href": "/docs/components/table",
    "id": "selectable",
    "title": "Chọn hàng và sắp xếp"
  },
  {
    "page": "Table",
    "href": "/docs/components/table",
    "id": "lead-action",
    "title": "Radio, Switch trong ô"
  },
  {
    "page": "Table",
    "href": "/docs/components/table",
    "id": "striped",
    "title": "Striped"
  },
  {
    "page": "Table",
    "href": "/docs/components/table",
    "id": "size",
    "title": "Size"
  },
  {
    "page": "Table cell editor",
    "href": "/docs/components/table-cell-editor",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Table cell editor",
    "href": "/docs/components/table-cell-editor",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Table cell editor",
    "href": "/docs/components/table-cell-editor",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Table cell editor",
    "href": "/docs/components/table-cell-editor",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Table cell editor",
    "href": "/docs/components/table-cell-editor",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Table cell editor",
    "href": "/docs/components/table-cell-editor",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Table cell editor",
    "href": "/docs/components/table-cell-editor",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Table cell editor",
    "href": "/docs/components/table-cell-editor",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Table cell editor",
    "href": "/docs/components/table-cell-editor",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Table cell editor",
    "href": "/docs/components/table-cell-editor",
    "id": "grid",
    "title": "Bảng sửa đủ loại ô"
  },
  {
    "page": "Table cell editor",
    "href": "/docs/components/table-cell-editor",
    "id": "variant",
    "title": "Variant"
  },
  {
    "page": "Table cell editor",
    "href": "/docs/components/table-cell-editor",
    "id": "badge-duo",
    "title": "Sửa trong Popover"
  },
  {
    "page": "Table cell editor",
    "href": "/docs/components/table-cell-editor",
    "id": "table",
    "title": "Trong Table thường"
  },
  {
    "page": "Table cell editor",
    "href": "/docs/components/table-cell-editor",
    "id": "size",
    "title": "Size"
  },
  {
    "page": "Tabs",
    "href": "/docs/components/tabs",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Tabs",
    "href": "/docs/components/tabs",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Tabs",
    "href": "/docs/components/tabs",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Tabs",
    "href": "/docs/components/tabs",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Tabs",
    "href": "/docs/components/tabs",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Tabs",
    "href": "/docs/components/tabs",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Tabs",
    "href": "/docs/components/tabs",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Tabs",
    "href": "/docs/components/tabs",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Tabs",
    "href": "/docs/components/tabs",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Tabs",
    "href": "/docs/components/tabs",
    "id": "basic",
    "title": "Cơ bản"
  },
  {
    "page": "Tabs",
    "href": "/docs/components/tabs",
    "id": "type",
    "title": "Type"
  },
  {
    "page": "Tabs",
    "href": "/docs/components/tabs",
    "id": "size",
    "title": "Size"
  },
  {
    "page": "Tabs",
    "href": "/docs/components/tabs",
    "id": "icon-badge",
    "title": "Icon, số đếm, vạch ngăn"
  },
  {
    "page": "Tabs",
    "href": "/docs/components/tabs",
    "id": "icon-only",
    "title": "Chỉ icon"
  },
  {
    "page": "Tabs",
    "href": "/docs/components/tabs",
    "id": "full-width",
    "title": "Chia đều"
  },
  {
    "page": "Tabs",
    "href": "/docs/components/tabs",
    "id": "scroll",
    "title": "Cuộn ngang"
  },
  {
    "page": "Tabs",
    "href": "/docs/components/tabs",
    "id": "mobile",
    "title": "Mobile"
  },
  {
    "page": "Tabs",
    "href": "/docs/components/tabs",
    "id": "vertical",
    "title": "Dọc"
  },
  {
    "page": "Tabs",
    "href": "/docs/components/tabs",
    "id": "disabled",
    "title": "Disabled"
  },
  {
    "page": "Tag",
    "href": "/docs/components/tag",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Tag",
    "href": "/docs/components/tag",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Tag",
    "href": "/docs/components/tag",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Tag",
    "href": "/docs/components/tag",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Tag",
    "href": "/docs/components/tag",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Tag",
    "href": "/docs/components/tag",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Tag",
    "href": "/docs/components/tag",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Tag",
    "href": "/docs/components/tag",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Tag",
    "href": "/docs/components/tag",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Tag",
    "href": "/docs/components/tag",
    "id": "removable",
    "title": "Gỡ được"
  },
  {
    "page": "Tag",
    "href": "/docs/components/tag",
    "id": "size",
    "title": "Size"
  },
  {
    "page": "Tag",
    "href": "/docs/components/tag",
    "id": "leading",
    "title": "Phần đầu"
  },
  {
    "page": "Tag",
    "href": "/docs/components/tag",
    "id": "state",
    "title": "Invalid và disabled"
  },
  {
    "page": "Tag",
    "href": "/docs/components/tag",
    "id": "scroll",
    "title": "Một hàng cuộn"
  },
  {
    "page": "Tag input",
    "href": "/docs/components/tag-input",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Tag input",
    "href": "/docs/components/tag-input",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Tag input",
    "href": "/docs/components/tag-input",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Tag input",
    "href": "/docs/components/tag-input",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Tag input",
    "href": "/docs/components/tag-input",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Tag input",
    "href": "/docs/components/tag-input",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Tag input",
    "href": "/docs/components/tag-input",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Tag input",
    "href": "/docs/components/tag-input",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Tag input",
    "href": "/docs/components/tag-input",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Tag input",
    "href": "/docs/components/tag-input",
    "id": "inner",
    "title": "Inner"
  },
  {
    "page": "Tag input",
    "href": "/docs/components/tag-input",
    "id": "size",
    "title": "Size"
  },
  {
    "page": "Tag input",
    "href": "/docs/components/tag-input",
    "id": "outer",
    "title": "Outer"
  },
  {
    "page": "Tag input",
    "href": "/docs/components/tag-input",
    "id": "multi-line",
    "title": "Multi-line"
  },
  {
    "page": "Tag input",
    "href": "/docs/components/tag-input",
    "id": "invalid",
    "title": "Kiểm giá trị"
  },
  {
    "page": "Tag input",
    "href": "/docs/components/tag-input",
    "id": "disabled",
    "title": "Disabled"
  },
  {
    "page": "Task",
    "href": "/docs/components/task",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Task",
    "href": "/docs/components/task",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Task",
    "href": "/docs/components/task",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Task",
    "href": "/docs/components/task",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Task",
    "href": "/docs/components/task",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Task",
    "href": "/docs/components/task",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Task",
    "href": "/docs/components/task",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Task",
    "href": "/docs/components/task",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Task",
    "href": "/docs/components/task",
    "id": "demo",
    "title": "Demo"
  },
  {
    "page": "Terminal",
    "href": "/docs/components/terminal",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Terminal",
    "href": "/docs/components/terminal",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Terminal",
    "href": "/docs/components/terminal",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Terminal",
    "href": "/docs/components/terminal",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Terminal",
    "href": "/docs/components/terminal",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Terminal",
    "href": "/docs/components/terminal",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Terminal",
    "href": "/docs/components/terminal",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Terminal",
    "href": "/docs/components/terminal",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Terminal",
    "href": "/docs/components/terminal",
    "id": "demo",
    "title": "Demo"
  },
  {
    "page": "Terminal",
    "href": "/docs/components/terminal",
    "id": "error",
    "title": "Lệnh hỏng"
  },
  {
    "page": "Test results",
    "href": "/docs/components/test-results",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Test results",
    "href": "/docs/components/test-results",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Test results",
    "href": "/docs/components/test-results",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Test results",
    "href": "/docs/components/test-results",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Test results",
    "href": "/docs/components/test-results",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Test results",
    "href": "/docs/components/test-results",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Test results",
    "href": "/docs/components/test-results",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Test results",
    "href": "/docs/components/test-results",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Test results",
    "href": "/docs/components/test-results",
    "id": "demo",
    "title": "Demo"
  },
  {
    "page": "Textarea",
    "href": "/docs/components/textarea",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Textarea",
    "href": "/docs/components/textarea",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Textarea",
    "href": "/docs/components/textarea",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Textarea",
    "href": "/docs/components/textarea",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Textarea",
    "href": "/docs/components/textarea",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Textarea",
    "href": "/docs/components/textarea",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Textarea",
    "href": "/docs/components/textarea",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Textarea",
    "href": "/docs/components/textarea",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Textarea",
    "href": "/docs/components/textarea",
    "id": "size",
    "title": "Size"
  },
  {
    "page": "Textarea",
    "href": "/docs/components/textarea",
    "id": "field",
    "title": "Trong Field"
  },
  {
    "page": "Textarea",
    "href": "/docs/components/textarea",
    "id": "states",
    "title": "Trạng thái"
  },
  {
    "page": "Textarea",
    "href": "/docs/components/textarea",
    "id": "counter",
    "title": "Bộ đếm ký tự"
  },
  {
    "page": "Textarea",
    "href": "/docs/components/textarea",
    "id": "no-resize",
    "title": "Không kéo đổi cỡ"
  },
  {
    "page": "Textarea",
    "href": "/docs/components/textarea",
    "id": "send",
    "title": "Có nút gửi"
  },
  {
    "page": "Time picker",
    "href": "/docs/components/time-picker",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Time picker",
    "href": "/docs/components/time-picker",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Time picker",
    "href": "/docs/components/time-picker",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Time picker",
    "href": "/docs/components/time-picker",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Time picker",
    "href": "/docs/components/time-picker",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Time picker",
    "href": "/docs/components/time-picker",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Time picker",
    "href": "/docs/components/time-picker",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Time picker",
    "href": "/docs/components/time-picker",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Time picker",
    "href": "/docs/components/time-picker",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Time picker",
    "href": "/docs/components/time-picker",
    "id": "field",
    "title": "Trong Field"
  },
  {
    "page": "Time picker",
    "href": "/docs/components/time-picker",
    "id": "format",
    "title": "12h và 24h"
  },
  {
    "page": "Time picker",
    "href": "/docs/components/time-picker",
    "id": "size",
    "title": "Cỡ"
  },
  {
    "page": "Time picker",
    "href": "/docs/components/time-picker",
    "id": "states",
    "title": "Trạng thái"
  },
  {
    "page": "Time slot",
    "href": "/docs/components/time-slot",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Time slot",
    "href": "/docs/components/time-slot",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Time slot",
    "href": "/docs/components/time-slot",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Time slot",
    "href": "/docs/components/time-slot",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Time slot",
    "href": "/docs/components/time-slot",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Time slot",
    "href": "/docs/components/time-slot",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Time slot",
    "href": "/docs/components/time-slot",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Time slot",
    "href": "/docs/components/time-slot",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Time slot",
    "href": "/docs/components/time-slot",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Time slot",
    "href": "/docs/components/time-slot",
    "id": "week",
    "title": "Theo cột ngày"
  },
  {
    "page": "Time slot",
    "href": "/docs/components/time-slot",
    "id": "sessions",
    "title": "Theo buổi"
  },
  {
    "page": "Time slot",
    "href": "/docs/components/time-slot",
    "id": "sizes",
    "title": "Size và trạng thái"
  },
  {
    "page": "Time slot picker",
    "href": "/docs/components/time-slot-picker",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Time slot picker",
    "href": "/docs/components/time-slot-picker",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Time slot picker",
    "href": "/docs/components/time-slot-picker",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Time slot picker",
    "href": "/docs/components/time-slot-picker",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Time slot picker",
    "href": "/docs/components/time-slot-picker",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Time slot picker",
    "href": "/docs/components/time-slot-picker",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Time slot picker",
    "href": "/docs/components/time-slot-picker",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Time slot picker",
    "href": "/docs/components/time-slot-picker",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Time slot picker",
    "href": "/docs/components/time-slot-picker",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Time slot picker",
    "href": "/docs/components/time-slot-picker",
    "id": "default",
    "title": "Mặc định"
  },
  {
    "page": "Time slot picker",
    "href": "/docs/components/time-slot-picker",
    "id": "booking",
    "title": "Đặt hẹn"
  },
  {
    "page": "Timeline",
    "href": "/docs/components/timeline",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Timeline",
    "href": "/docs/components/timeline",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Timeline",
    "href": "/docs/components/timeline",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Timeline",
    "href": "/docs/components/timeline",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Timeline",
    "href": "/docs/components/timeline",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Timeline",
    "href": "/docs/components/timeline",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Timeline",
    "href": "/docs/components/timeline",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Timeline",
    "href": "/docs/components/timeline",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Timeline",
    "href": "/docs/components/timeline",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Timeline",
    "href": "/docs/components/timeline",
    "id": "status",
    "title": "Trạng thái"
  },
  {
    "page": "Timeline",
    "href": "/docs/components/timeline",
    "id": "size",
    "title": "Size md"
  },
  {
    "page": "Timeline",
    "href": "/docs/components/timeline",
    "id": "marker",
    "title": "Điểm đánh dấu"
  },
  {
    "page": "Timeline",
    "href": "/docs/components/timeline",
    "id": "schedule",
    "title": "Lịch trình"
  },
  {
    "page": "Timeline",
    "href": "/docs/components/timeline",
    "id": "horizontal",
    "title": "Ngang"
  },
  {
    "page": "Toast",
    "href": "/docs/components/toast",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Toast",
    "href": "/docs/components/toast",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Toast",
    "href": "/docs/components/toast",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Toast",
    "href": "/docs/components/toast",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Toast",
    "href": "/docs/components/toast",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Toast",
    "href": "/docs/components/toast",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Toast",
    "href": "/docs/components/toast",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Toast",
    "href": "/docs/components/toast",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Toast",
    "href": "/docs/components/toast",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Toast",
    "href": "/docs/components/toast",
    "id": "try",
    "title": "Thử"
  },
  {
    "page": "Toast",
    "href": "/docs/components/toast",
    "id": "intent",
    "title": "Intent"
  },
  {
    "page": "Toast",
    "href": "/docs/components/toast",
    "id": "variant",
    "title": "Variant"
  },
  {
    "page": "Toast",
    "href": "/docs/components/toast",
    "id": "size",
    "title": "Size"
  },
  {
    "page": "Toast",
    "href": "/docs/components/toast",
    "id": "promise",
    "title": "Việc đang chạy"
  },
  {
    "page": "Toast",
    "href": "/docs/components/toast",
    "id": "notification",
    "title": "Notification"
  },
  {
    "page": "Toast",
    "href": "/docs/components/toast",
    "id": "notification-image",
    "title": "Notification có ảnh"
  },
  {
    "page": "Toast",
    "href": "/docs/components/toast",
    "id": "snackbar",
    "title": "Snackbar"
  },
  {
    "page": "Toggle",
    "href": "/docs/components/toggle",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Toggle",
    "href": "/docs/components/toggle",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Toggle",
    "href": "/docs/components/toggle",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Toggle",
    "href": "/docs/components/toggle",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Toggle",
    "href": "/docs/components/toggle",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Toggle",
    "href": "/docs/components/toggle",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Toggle",
    "href": "/docs/components/toggle",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Toggle",
    "href": "/docs/components/toggle",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Toggle",
    "href": "/docs/components/toggle",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Toggle",
    "href": "/docs/components/toggle",
    "id": "states",
    "title": "Tắt, bật"
  },
  {
    "page": "Toggle",
    "href": "/docs/components/toggle",
    "id": "size",
    "title": "Size"
  },
  {
    "page": "Toggle",
    "href": "/docs/components/toggle",
    "id": "toolbar",
    "title": "Thanh định dạng"
  },
  {
    "page": "Toggle",
    "href": "/docs/components/toggle",
    "id": "icons",
    "title": "Icon trước, sau chữ"
  },
  {
    "page": "Toggle",
    "href": "/docs/components/toggle",
    "id": "disabled",
    "title": "Khoá"
  },
  {
    "page": "Toggle group",
    "href": "/docs/components/toggle-group",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Toggle group",
    "href": "/docs/components/toggle-group",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Toggle group",
    "href": "/docs/components/toggle-group",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Toggle group",
    "href": "/docs/components/toggle-group",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Toggle group",
    "href": "/docs/components/toggle-group",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Toggle group",
    "href": "/docs/components/toggle-group",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Toggle group",
    "href": "/docs/components/toggle-group",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Toggle group",
    "href": "/docs/components/toggle-group",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Toggle group",
    "href": "/docs/components/toggle-group",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Toggle group",
    "href": "/docs/components/toggle-group",
    "id": "single",
    "title": "Chọn một"
  },
  {
    "page": "Toggle group",
    "href": "/docs/components/toggle-group",
    "id": "multiple",
    "title": "Chọn nhiều"
  },
  {
    "page": "Toggle group",
    "href": "/docs/components/toggle-group",
    "id": "size",
    "title": "Size"
  },
  {
    "page": "Toggle group",
    "href": "/docs/components/toggle-group",
    "id": "text",
    "title": "Có chữ"
  },
  {
    "page": "Toggle group",
    "href": "/docs/components/toggle-group",
    "id": "vertical",
    "title": "Dọc và khoá"
  },
  {
    "page": "Tool",
    "href": "/docs/components/tool",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Tool",
    "href": "/docs/components/tool",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Tool",
    "href": "/docs/components/tool",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Tool",
    "href": "/docs/components/tool",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Tool",
    "href": "/docs/components/tool",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Tool",
    "href": "/docs/components/tool",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Tool",
    "href": "/docs/components/tool",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Tool",
    "href": "/docs/components/tool",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Tool",
    "href": "/docs/components/tool",
    "id": "demo",
    "title": "Demo"
  },
  {
    "page": "Tool",
    "href": "/docs/components/tool",
    "id": "states",
    "title": "Trạng thái"
  },
  {
    "page": "Toolbar",
    "href": "/docs/components/toolbar",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Toolbar",
    "href": "/docs/components/toolbar",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Toolbar",
    "href": "/docs/components/toolbar",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Toolbar",
    "href": "/docs/components/toolbar",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Toolbar",
    "href": "/docs/components/toolbar",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Toolbar",
    "href": "/docs/components/toolbar",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Toolbar",
    "href": "/docs/components/toolbar",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Toolbar",
    "href": "/docs/components/toolbar",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Toolbar",
    "href": "/docs/components/toolbar",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Toolbar",
    "href": "/docs/components/toolbar",
    "id": "plain",
    "title": "Thanh định dạng"
  },
  {
    "page": "Toolbar",
    "href": "/docs/components/toolbar",
    "id": "floating",
    "title": "Floating"
  },
  {
    "page": "Toolbar",
    "href": "/docs/components/toolbar",
    "id": "bulk",
    "title": "Thao tác hàng loạt"
  },
  {
    "page": "Toolbar",
    "href": "/docs/components/toolbar",
    "id": "vertical",
    "title": "Dọc"
  },
  {
    "page": "Tooltip",
    "href": "/docs/components/tooltip",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Tooltip",
    "href": "/docs/components/tooltip",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Tooltip",
    "href": "/docs/components/tooltip",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Tooltip",
    "href": "/docs/components/tooltip",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Tooltip",
    "href": "/docs/components/tooltip",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Tooltip",
    "href": "/docs/components/tooltip",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Tooltip",
    "href": "/docs/components/tooltip",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Tooltip",
    "href": "/docs/components/tooltip",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Tooltip",
    "href": "/docs/components/tooltip",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Tooltip",
    "href": "/docs/components/tooltip",
    "id": "basic",
    "title": "Cơ bản"
  },
  {
    "page": "Tooltip",
    "href": "/docs/components/tooltip",
    "id": "icon-button",
    "title": "Icon button"
  },
  {
    "page": "Tooltip",
    "href": "/docs/components/tooltip",
    "id": "help-icon",
    "title": "Help icon"
  },
  {
    "page": "Tooltip",
    "href": "/docs/components/tooltip",
    "id": "toggletip",
    "title": "Toggletip"
  },
  {
    "page": "Tooltip",
    "href": "/docs/components/tooltip",
    "id": "arrow",
    "title": "Mũi tên và cạnh"
  },
  {
    "page": "Tooltip",
    "href": "/docs/components/tooltip",
    "id": "description",
    "title": "Có mô tả"
  },
  {
    "page": "Tooltip",
    "href": "/docs/components/tooltip",
    "id": "shortcut",
    "title": "Phím tắt"
  },
  {
    "page": "Tooltip",
    "href": "/docs/components/tooltip",
    "id": "variants",
    "title": "Kiểu"
  },
  {
    "page": "Tour",
    "href": "/docs/components/tour",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Tour",
    "href": "/docs/components/tour",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Tour",
    "href": "/docs/components/tour",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Tour",
    "href": "/docs/components/tour",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Tour",
    "href": "/docs/components/tour",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Tour",
    "href": "/docs/components/tour",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Tour",
    "href": "/docs/components/tour",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Tour",
    "href": "/docs/components/tour",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Tour",
    "href": "/docs/components/tour",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Tour",
    "href": "/docs/components/tour",
    "id": "basic",
    "title": "Ba bước"
  },
  {
    "page": "Tour",
    "href": "/docs/components/tour",
    "id": "spotlight",
    "title": "Spotlight"
  },
  {
    "page": "Tour",
    "href": "/docs/components/tour",
    "id": "side",
    "title": "Cạnh"
  },
  {
    "page": "Trace",
    "href": "/docs/components/trace",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Trace",
    "href": "/docs/components/trace",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Trace",
    "href": "/docs/components/trace",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Trace",
    "href": "/docs/components/trace",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Trace",
    "href": "/docs/components/trace",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Trace",
    "href": "/docs/components/trace",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Trace",
    "href": "/docs/components/trace",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Trace",
    "href": "/docs/components/trace",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Trace",
    "href": "/docs/components/trace",
    "id": "demo",
    "title": "Demo"
  },
  {
    "page": "Trace",
    "href": "/docs/components/trace",
    "id": "states",
    "title": "Trạng thái"
  },
  {
    "page": "Trace",
    "href": "/docs/components/trace",
    "id": "nested",
    "title": "Lồng nhau"
  },
  {
    "page": "Tracker",
    "href": "/docs/components/tracker",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Tracker",
    "href": "/docs/components/tracker",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Tracker",
    "href": "/docs/components/tracker",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Tracker",
    "href": "/docs/components/tracker",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Tracker",
    "href": "/docs/components/tracker",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Tracker",
    "href": "/docs/components/tracker",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Tracker",
    "href": "/docs/components/tracker",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Tracker",
    "href": "/docs/components/tracker",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Tracker",
    "href": "/docs/components/tracker",
    "id": "uptime",
    "title": "Uptime"
  },
  {
    "page": "Tracker",
    "href": "/docs/components/tracker",
    "id": "runs",
    "title": "Từng lần chạy"
  },
  {
    "page": "Tree view",
    "href": "/docs/components/tree-view",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Tree view",
    "href": "/docs/components/tree-view",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Tree view",
    "href": "/docs/components/tree-view",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Tree view",
    "href": "/docs/components/tree-view",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Tree view",
    "href": "/docs/components/tree-view",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Tree view",
    "href": "/docs/components/tree-view",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Tree view",
    "href": "/docs/components/tree-view",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Tree view",
    "href": "/docs/components/tree-view",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Tree view",
    "href": "/docs/components/tree-view",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Tree view",
    "href": "/docs/components/tree-view",
    "id": "simple",
    "title": "Simple"
  },
  {
    "page": "Tree view",
    "href": "/docs/components/tree-view",
    "id": "size",
    "title": "Size md"
  },
  {
    "page": "Tree view",
    "href": "/docs/components/tree-view",
    "id": "multiple",
    "title": "Chọn nhiều"
  },
  {
    "page": "Tree view",
    "href": "/docs/components/tree-view",
    "id": "reorder",
    "title": "Chuyển chỗ"
  },
  {
    "page": "Treemap",
    "href": "/docs/components/treemap",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Treemap",
    "href": "/docs/components/treemap",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Treemap",
    "href": "/docs/components/treemap",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Treemap",
    "href": "/docs/components/treemap",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Treemap",
    "href": "/docs/components/treemap",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Treemap",
    "href": "/docs/components/treemap",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Treemap",
    "href": "/docs/components/treemap",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Treemap",
    "href": "/docs/components/treemap",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Treemap",
    "href": "/docs/components/treemap",
    "id": "categorical",
    "title": "Mỗi mục một màu"
  },
  {
    "page": "Treemap",
    "href": "/docs/components/treemap",
    "id": "sequential",
    "title": "Một màu theo độ lớn"
  },
  {
    "page": "Video player",
    "href": "/docs/components/video-player",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Video player",
    "href": "/docs/components/video-player",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Video player",
    "href": "/docs/components/video-player",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Video player",
    "href": "/docs/components/video-player",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Video player",
    "href": "/docs/components/video-player",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Video player",
    "href": "/docs/components/video-player",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Video player",
    "href": "/docs/components/video-player",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Video player",
    "href": "/docs/components/video-player",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Video player",
    "href": "/docs/components/video-player",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Video player",
    "href": "/docs/components/video-player",
    "id": "size",
    "title": "Size"
  },
  {
    "page": "Video player",
    "href": "/docs/components/video-player",
    "id": "thumbnails",
    "title": "Ảnh xem trước khi tua"
  },
  {
    "page": "Waterfall chart",
    "href": "/docs/components/waterfall-chart",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Waterfall chart",
    "href": "/docs/components/waterfall-chart",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Waterfall chart",
    "href": "/docs/components/waterfall-chart",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Waterfall chart",
    "href": "/docs/components/waterfall-chart",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Waterfall chart",
    "href": "/docs/components/waterfall-chart",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Waterfall chart",
    "href": "/docs/components/waterfall-chart",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Waterfall chart",
    "href": "/docs/components/waterfall-chart",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Waterfall chart",
    "href": "/docs/components/waterfall-chart",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Waterfall chart",
    "href": "/docs/components/waterfall-chart",
    "id": "basic",
    "title": "Cơ bản"
  },
  {
    "page": "Waterfall chart",
    "href": "/docs/components/waterfall-chart",
    "id": "subtotal",
    "title": "Tổng giữa chừng"
  },
  {
    "page": "Waterfall chart",
    "href": "/docs/components/waterfall-chart",
    "id": "cost",
    "title": "Khi tăng là xấu"
  },
  {
    "page": "Wheel picker",
    "href": "/docs/components/wheel-picker",
    "id": "installation",
    "title": "Installation"
  },
  {
    "page": "Wheel picker",
    "href": "/docs/components/wheel-picker",
    "id": "usage",
    "title": "Usage"
  },
  {
    "page": "Wheel picker",
    "href": "/docs/components/wheel-picker",
    "id": "composition",
    "title": "Composition"
  },
  {
    "page": "Wheel picker",
    "href": "/docs/components/wheel-picker",
    "id": "accessibility",
    "title": "Accessibility"
  },
  {
    "page": "Wheel picker",
    "href": "/docs/components/wheel-picker",
    "id": "comparison",
    "title": "So sánh"
  },
  {
    "page": "Wheel picker",
    "href": "/docs/components/wheel-picker",
    "id": "examples",
    "title": "Examples"
  },
  {
    "page": "Wheel picker",
    "href": "/docs/components/wheel-picker",
    "id": "api-reference",
    "title": "API Reference"
  },
  {
    "page": "Wheel picker",
    "href": "/docs/components/wheel-picker",
    "id": "shadcn-diff",
    "title": "Khác shadcn"
  },
  {
    "page": "Wheel picker",
    "href": "/docs/components/wheel-picker",
    "id": "figma-diff",
    "title": "Khác Figma"
  },
  {
    "page": "Wheel picker",
    "href": "/docs/components/wheel-picker",
    "id": "time",
    "title": "Giờ 12h"
  },
  {
    "page": "Wheel picker",
    "href": "/docs/components/wheel-picker",
    "id": "date",
    "title": "Ngày"
  },
  {
    "page": "Wheel picker",
    "href": "/docs/components/wheel-picker",
    "id": "duration",
    "title": "Khoảng thời gian"
  },
  {
    "page": "Changelog",
    "href": "/docs/changelog",
    "id": "blocks-like-figma",
    "title": "Block khớp bản thiết kế, có bố cục máy tính bảng"
  },
  {
    "page": "Changelog",
    "href": "/docs/changelog",
    "id": "icon-color",
    "title": "Icon đúng màu, đúng cỡ như trong Figma"
  },
  {
    "page": "Changelog",
    "href": "/docs/changelog",
    "id": "figma",
    "title": "Từ bản thiết kế Figma sang mã"
  },
  {
    "page": "Changelog",
    "href": "/docs/changelog",
    "id": "skill",
    "title": "Skill cho trợ lý AI"
  },
  {
    "page": "Changelog",
    "href": "/docs/changelog",
    "id": "monorepo",
    "title": "Cài vào monorepo và dự án JavaScript"
  },
  {
    "page": "Changelog",
    "href": "/docs/changelog",
    "id": "forms",
    "title": "Dùng được với thư viện form"
  },
  {
    "page": "Changelog",
    "href": "/docs/changelog",
    "id": "print",
    "title": "In ra giấy, lưu PDF"
  },
  {
    "page": "Changelog",
    "href": "/docs/changelog",
    "id": "paragraphs",
    "title": "Đoạn văn, link trong component"
  },
  {
    "page": "Changelog",
    "href": "/docs/changelog",
    "id": "csp",
    "title": "Chính sách bảo mật nội dung chặt (CSP)"
  },
  {
    "page": "Changelog",
    "href": "/docs/changelog",
    "id": "browsers",
    "title": "Chạy thử trên Firefox và WebKit"
  },
  {
    "page": "Changelog",
    "href": "/docs/changelog",
    "id": "long-text",
    "title": "Chữ dài, bản dịch dài"
  },
  {
    "page": "Changelog",
    "href": "/docs/changelog",
    "id": "unit-tests",
    "title": "Test đơn vị, React Compiler"
  },
  {
    "page": "Changelog",
    "href": "/docs/changelog",
    "id": "rtl",
    "title": "Viết từ phải sang trái"
  },
  {
    "page": "Changelog",
    "href": "/docs/changelog",
    "id": "long-chats",
    "title": "Hội thoại hàng nghìn tin"
  },
  {
    "page": "Changelog",
    "href": "/docs/changelog",
    "id": "lighter",
    "title": "Cài về gọn hơn"
  },
  {
    "page": "Changelog",
    "href": "/docs/changelog",
    "id": "one-command",
    "title": "Cài bằng một lệnh"
  },
  {
    "page": "Changelog",
    "href": "/docs/changelog",
    "id": "ai-docs",
    "title": "Docs cho trợ lý AI"
  },
  {
    "page": "Changelog",
    "href": "/docs/changelog",
    "id": "app-shell",
    "title": "Thanh bên, thanh đầu ứng dụng"
  },
  {
    "page": "Changelog",
    "href": "/docs/changelog",
    "id": "drawer-toast-slider",
    "title": "Drawer nhiều nấc, toast.promise, Slider dọc"
  },
  {
    "page": "Changelog",
    "href": "/docs/changelog",
    "id": "touch-keyboard",
    "title": "Màn cảm ứng, bàn phím"
  },
  {
    "page": "Changelog",
    "href": "/docs/changelog",
    "id": "color-tree-video",
    "title": "Color picker, Tree view, Video player"
  },
  {
    "page": "Changelog",
    "href": "/docs/changelog",
    "id": "data-tables",
    "title": "Bảng dữ liệu, sửa ngay tại ô"
  },
  {
    "page": "Changelog",
    "href": "/docs/changelog",
    "id": "high-contrast",
    "title": "Chế độ tương phản cao của Windows"
  },
  {
    "page": "Changelog",
    "href": "/docs/changelog",
    "id": "language",
    "title": "Đổi ngôn ngữ ở một nơi"
  },
  {
    "page": "Changelog",
    "href": "/docs/changelog",
    "id": "chat-blocks",
    "title": "Block trò chuyện, trợ lý AI"
  },
  {
    "page": "Changelog",
    "href": "/docs/changelog",
    "id": "application-blocks",
    "title": "Block cho ứng dụng"
  },
  {
    "page": "Changelog",
    "href": "/docs/changelog",
    "id": "more-charts",
    "title": "18 loại biểu đồ mới"
  },
  {
    "page": "Changelog",
    "href": "/docs/changelog",
    "id": "ai-elements",
    "title": "AI Elements"
  },
  {
    "page": "Changelog",
    "href": "/docs/changelog",
    "id": "chart-editor-audio",
    "title": "Chart, Rich text editor, Audio player"
  },
  {
    "page": "Changelog",
    "href": "/docs/changelog",
    "id": "typeset-create",
    "title": "Typeset, Create"
  },
  {
    "page": "Changelog",
    "href": "/docs/changelog",
    "id": "scheduling",
    "title": "Chọn ngày, đặt hẹn, lập lịch"
  },
  {
    "page": "Changelog",
    "href": "/docs/changelog",
    "id": "marketing-blocks",
    "title": "Block cho website giới thiệu"
  },
  {
    "page": "Changelog",
    "href": "/docs/changelog",
    "id": "first-components",
    "title": "Những component đầu tiên"
  }
]
