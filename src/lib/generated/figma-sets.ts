// File sinh ra bởi scripts/mapping-build.ts từ docs/figma-doc-links.json. Không sửa tay.

export type FigmaSet = {
  /** Tên set đúng như trong file Figma. Dấu chấm ở đầu: phần dựng sẵn bên trong, không có trong Assets. */
  name: string
  href: string
  /** Tên trang component, hoặc tên nhóm block. */
  page: string
  block?: true
}

/** Các set có tên khác tên trang của nó. */
export const FIGMA_SETS: readonly FigmaSet[] = [
  {
    "name": "Accordion item",
    "href": "/docs/components/accordion",
    "page": "Accordion"
  },
  {
    "name": "System banner",
    "href": "/docs/components/alert#banner",
    "page": "Alert"
  },
  {
    "name": "Mobile dialog",
    "href": "/docs/components/alert-dialog",
    "page": "Alert dialog"
  },
  {
    "name": "Leading actions",
    "href": "/docs/components/app-bar",
    "page": "App bar"
  },
  {
    "name": "Navigation bar",
    "href": "/docs/components/app-bar",
    "page": "App bar"
  },
  {
    "name": "Top app bar",
    "href": "/docs/components/app-bar",
    "page": "App bar"
  },
  {
    "name": ".Message branch",
    "href": "/docs/components/assistant-message",
    "page": "Assistant message"
  },
  {
    "name": "Prompt attachment",
    "href": "/docs/components/attachment",
    "page": "Attachment"
  },
  {
    "name": "Audio waveform",
    "href": "/docs/components/audio-player",
    "page": "Audio player"
  },
  {
    "name": "Avatar empty icon",
    "href": "/docs/components/avatar#content",
    "page": "Avatar"
  },
  {
    "name": "Avatar label group",
    "href": "/docs/components/avatar",
    "page": "Avatar"
  },
  {
    "name": "Avatar profile photo",
    "href": "/docs/components/avatar#profile",
    "page": "Avatar"
  },
  {
    "name": "Avatar status bottom",
    "href": "/docs/components/avatar#status",
    "page": "Avatar"
  },
  {
    "name": "Avatar status icon",
    "href": "/docs/components/avatar#status",
    "page": "Avatar"
  },
  {
    "name": "Avatar status top",
    "href": "/docs/components/avatar#badge-icon",
    "page": "Avatar"
  },
  {
    "name": "Compact avatar group",
    "href": "/docs/components/avatar-group",
    "page": "Avatar group"
  },
  {
    "name": "Bar list row",
    "href": "/docs/components/bar-list",
    "page": "Bar list"
  },
  {
    "name": "Breadcrumb item",
    "href": "/docs/components/breadcrumb",
    "page": "Breadcrumb"
  },
  {
    "name": "Message group",
    "href": "/docs/components/bubble#conversation",
    "page": "Bubble"
  },
  {
    "name": "Reaction button",
    "href": "/docs/components/bubble#reaction",
    "page": "Bubble"
  },
  {
    "name": "Reaction picker",
    "href": "/docs/components/bubble#reaction-picker",
    "page": "Bubble"
  },
  {
    "name": "Tactile button",
    "href": "/docs/components/button#tactile",
    "page": "Button"
  },
  {
    "name": "Button group item",
    "href": "/docs/components/button-group",
    "page": "Button group"
  },
  {
    "name": ".Date picker calendar",
    "href": "/docs/components/calendar",
    "page": "Calendar"
  },
  {
    "name": ".Date picker cell",
    "href": "/docs/components/calendar",
    "page": "Calendar"
  },
  {
    "name": "Month year selector",
    "href": "/docs/components/calendar",
    "page": "Calendar"
  },
  {
    "name": "Month year selector button",
    "href": "/docs/components/calendar",
    "page": "Calendar"
  },
  {
    "name": "Card header",
    "href": "/docs/components/card",
    "page": "Card"
  },
  {
    "name": "Pagination dot group",
    "href": "/docs/components/carousel",
    "page": "Carousel"
  },
  {
    "name": "Pagination dot indicator",
    "href": "/docs/components/carousel",
    "page": "Carousel"
  },
  {
    "name": "Chart legend",
    "href": "/docs/components/chart",
    "page": "Chart"
  },
  {
    "name": "Chart marker",
    "href": "/docs/components/chart",
    "page": "Chart"
  },
  {
    "name": "Legend item",
    "href": "/docs/components/chart",
    "page": "Chart"
  },
  {
    "name": "Chip group",
    "href": "/docs/components/chip",
    "page": "Chip"
  },
  {
    "name": "Dropdown chip",
    "href": "/docs/components/chip",
    "page": "Chip"
  },
  {
    "name": "Filter chip",
    "href": "/docs/components/chip",
    "page": "Chip"
  },
  {
    "name": "Suggestion chip",
    "href": "/docs/components/chip",
    "page": "Chip"
  },
  {
    "name": "Checkbox card",
    "href": "/docs/components/choice-card",
    "page": "Choice card"
  },
  {
    "name": "Checkbox card group",
    "href": "/docs/components/choice-card",
    "page": "Choice card"
  },
  {
    "name": "Radio card",
    "href": "/docs/components/choice-card",
    "page": "Choice card"
  },
  {
    "name": "Radio card group",
    "href": "/docs/components/choice-card",
    "page": "Choice card"
  },
  {
    "name": "Switch card",
    "href": "/docs/components/choice-card",
    "page": "Choice card"
  },
  {
    "name": ".Code block line",
    "href": "/docs/components/code-block",
    "page": "Code block"
  },
  {
    "name": "Color picker dropdown",
    "href": "/docs/components/color-picker#dropdown",
    "page": "Color picker"
  },
  {
    "name": "Color picker modal",
    "href": "/docs/components/color-picker#modal",
    "page": "Color picker"
  },
  {
    "name": "Color swatch",
    "href": "/docs/components/color-picker",
    "page": "Color picker"
  },
  {
    "name": "Multi-select",
    "href": "/docs/components/combobox",
    "page": "Combobox"
  },
  {
    "name": "Mobile context menu",
    "href": "/docs/components/context-menu",
    "page": "Context menu"
  },
  {
    "name": "Date picker dropdown",
    "href": "/docs/components/date-picker",
    "page": "Date picker"
  },
  {
    "name": ".Date picker menu",
    "href": "/docs/components/date-picker",
    "page": "Date picker"
  },
  {
    "name": "Date picker modal",
    "href": "/docs/components/date-picker#modal",
    "page": "Date picker"
  },
  {
    "name": "Date picker sheet",
    "href": "/docs/components/date-picker#sheet",
    "page": "Date picker"
  },
  {
    "name": "Description list item",
    "href": "/docs/components/description-list",
    "page": "Description list"
  },
  {
    "name": "Action bar",
    "href": "/docs/components/dialog#mobile-footer",
    "page": "Dialog"
  },
  {
    "name": "Base dialog",
    "href": "/docs/components/dialog",
    "page": "Dialog"
  },
  {
    "name": "Dialog footer",
    "href": "/docs/components/dialog",
    "page": "Dialog"
  },
  {
    "name": "Dialog header",
    "href": "/docs/components/dialog",
    "page": "Dialog"
  },
  {
    "name": "Mobile footer",
    "href": "/docs/components/dialog",
    "page": "Dialog"
  },
  {
    "name": ".Dot",
    "href": "/docs/components/dot",
    "page": "Dot"
  },
  {
    "name": "Action sheet",
    "href": "/docs/components/drawer",
    "page": "Drawer"
  },
  {
    "name": "Bottom sheet",
    "href": "/docs/components/drawer",
    "page": "Drawer"
  },
  {
    "name": ".Bottom sheet header",
    "href": "/docs/components/drawer#sheet-header",
    "page": "Drawer"
  },
  {
    "name": "Bottom sheet with overlay",
    "href": "/docs/components/drawer",
    "page": "Drawer"
  },
  {
    "name": "Drawer footer",
    "href": "/docs/components/drawer",
    "page": "Drawer"
  },
  {
    "name": "Drawer header",
    "href": "/docs/components/drawer",
    "page": "Drawer"
  },
  {
    "name": "Mobile dropdown menu item",
    "href": "/docs/components/drawer#sheet-list",
    "page": "Drawer"
  },
  {
    "name": ".Empty state pattern",
    "href": "/docs/components/empty-state#pattern",
    "page": "Empty state"
  },
  {
    "name": ".Hint text",
    "href": "/docs/components/field",
    "page": "Field"
  },
  {
    "name": "File upload item",
    "href": "/docs/components/file-upload",
    "page": "File upload"
  },
  {
    "name": ".Header action",
    "href": "/docs/components/icon-button#indicator",
    "page": "Icon button"
  },
  {
    "name": "Tactile icon button",
    "href": "/docs/components/icon-button#tactile",
    "page": "Icon button"
  },
  {
    "name": "Color input",
    "href": "/docs/components/input-group#color-input",
    "page": "Input group"
  },
  {
    "name": "Input",
    "href": "/docs/components/input-group",
    "page": "Input group"
  },
  {
    "name": ".Label",
    "href": "/docs/components/label",
    "page": "Label"
  },
  {
    "name": "Cell",
    "href": "/docs/components/list",
    "page": "List"
  },
  {
    "name": "Cell group",
    "href": "/docs/components/list",
    "page": "List"
  },
  {
    "name": "Cell swipe actions",
    "href": "/docs/components/list#swipe",
    "page": "List"
  },
  {
    "name": "List item",
    "href": "/docs/components/list",
    "page": "List"
  },
  {
    "name": "Dropdown account list item",
    "href": "/docs/components/menu",
    "page": "Menu"
  },
  {
    "name": "Menu header",
    "href": "/docs/components/menu#header",
    "page": "Menu"
  },
  {
    "name": "Menu item",
    "href": "/docs/components/menu",
    "page": "Menu"
  },
  {
    "name": "Menu slot",
    "href": "/docs/components/menu",
    "page": "Menu"
  },
  {
    "name": "Mobile dropdown menu item",
    "href": "/docs/components/menu",
    "page": "Menu"
  },
  {
    "name": "Menubar item",
    "href": "/docs/components/menubar",
    "page": "Menubar"
  },
  {
    "name": "Progress",
    "href": "/docs/components/meter#bar",
    "page": "Meter"
  },
  {
    "name": "Metric trend",
    "href": "/docs/components/metric#trend",
    "page": "Metric"
  },
  {
    "name": "Dropdown header navigation button",
    "href": "/docs/components/navigation-menu",
    "page": "Navigation menu"
  },
  {
    "name": "Dropdown header navigation trigger",
    "href": "/docs/components/navigation-menu",
    "page": "Navigation menu"
  },
  {
    "name": "Header navigation",
    "href": "/docs/components/navigation-menu",
    "page": "Navigation menu"
  },
  {
    "name": "Nav button",
    "href": "/docs/components/navigation-menu",
    "page": "Navigation menu"
  },
  {
    "name": "Nav menu item",
    "href": "/docs/components/navigation-menu",
    "page": "Navigation menu"
  },
  {
    "name": "Dashboard header",
    "href": "/docs/components/page-header",
    "page": "Page header"
  },
  {
    "name": "Header row",
    "href": "/docs/components/page-header",
    "page": "Page header"
  },
  {
    "name": "Section header",
    "href": "/docs/components/page-header",
    "page": "Page header"
  },
  {
    "name": "Pagination compact",
    "href": "/docs/components/pagination",
    "page": "Pagination"
  },
  {
    "name": "Pagination item",
    "href": "/docs/components/pagination",
    "page": "Pagination"
  },
  {
    "name": "Password strength",
    "href": "/docs/components/password-input",
    "page": "Password input"
  },
  {
    "name": "Progress (circle)",
    "href": "/docs/components/progress",
    "page": "Progress"
  },
  {
    "name": "Radio",
    "href": "/docs/components/radio-group",
    "page": "Radio group"
  },
  {
    "name": "Rating field",
    "href": "/docs/components/rating#field",
    "page": "Rating"
  },
  {
    "name": "Rating input",
    "href": "/docs/components/rating#input",
    "page": "Rating"
  },
  {
    "name": "Rating scale",
    "href": "/docs/components/rating#scale",
    "page": "Rating"
  },
  {
    "name": ".Rating scale item",
    "href": "/docs/components/rating#scale",
    "page": "Rating"
  },
  {
    "name": "Resizable handle",
    "href": "/docs/components/resizable",
    "page": "Resizable"
  },
  {
    "name": "Rich text editor floating toolbar",
    "href": "/docs/components/rich-text-editor",
    "page": "Rich text editor"
  },
  {
    "name": "Rich text editor icon",
    "href": "/docs/components/rich-text-editor",
    "page": "Rich text editor"
  },
  {
    "name": "Rich text editor toolbar",
    "href": "/docs/components/rich-text-editor",
    "page": "Rich text editor"
  },
  {
    "name": "Scroll bar",
    "href": "/docs/components/scroll-area",
    "page": "Scroll area"
  },
  {
    "name": "Filter switch",
    "href": "/docs/components/segmented-control",
    "page": "Segmented control"
  },
  {
    "name": "Segmented control item",
    "href": "/docs/components/segmented-control",
    "page": "Segmented control"
  },
  {
    "name": "Compact select",
    "href": "/docs/components/select",
    "page": "Select"
  },
  {
    "name": "Inline select",
    "href": "/docs/components/select",
    "page": "Select"
  },
  {
    "name": "Select menu",
    "href": "/docs/components/select",
    "page": "Select"
  },
  {
    "name": "Divider",
    "href": "/docs/components/separator",
    "page": "Separator"
  },
  {
    "name": "Layout sidebar",
    "href": "/docs/components/sidebar",
    "page": "Sidebar"
  },
  {
    "name": "Nav item",
    "href": "/docs/components/sidebar",
    "page": "Sidebar"
  },
  {
    "name": "Nav item (vertical)",
    "href": "/docs/components/sidebar",
    "page": "Sidebar"
  },
  {
    "name": "Nav item dropdown",
    "href": "/docs/components/sidebar",
    "page": "Sidebar"
  },
  {
    "name": "Nav section header",
    "href": "/docs/components/sidebar",
    "page": "Sidebar"
  },
  {
    "name": "Nav sub item",
    "href": "/docs/components/sidebar",
    "page": "Sidebar"
  },
  {
    "name": "Skeleton pattern",
    "href": "/docs/components/skeleton",
    "page": "Skeleton"
  },
  {
    "name": "Skeleton text",
    "href": "/docs/components/skeleton",
    "page": "Skeleton"
  },
  {
    "name": "Slider (vertical)",
    "href": "/docs/components/slider",
    "page": "Slider"
  },
  {
    "name": "Slider",
    "href": "/docs/components/slider-field",
    "page": "Slider field"
  },
  {
    "name": "Social button group",
    "href": "/docs/components/social-button",
    "page": "Social button"
  },
  {
    "name": "Social icon",
    "href": "/docs/components/social-button",
    "page": "Social button"
  },
  {
    "name": "Step",
    "href": "/docs/components/steps",
    "page": "Steps"
  },
  {
    "name": "Step connector",
    "href": "/docs/components/steps",
    "page": "Steps"
  },
  {
    "name": "Step icon",
    "href": "/docs/components/steps",
    "page": "Steps"
  },
  {
    "name": ".Switch base",
    "href": "/docs/components/switch",
    "page": "Switch"
  },
  {
    "name": "Tab bar item",
    "href": "/docs/components/tab-bar",
    "page": "Tab bar"
  },
  {
    "name": "Table cell",
    "href": "/docs/components/table",
    "page": "Table"
  },
  {
    "name": "Table cell lead action",
    "href": "/docs/components/table",
    "page": "Table"
  },
  {
    "name": "Table header cell",
    "href": "/docs/components/table",
    "page": "Table"
  },
  {
    "name": "Tab",
    "href": "/docs/components/tabs",
    "page": "Tabs"
  },
  {
    "name": "Tab divider",
    "href": "/docs/components/tabs",
    "page": "Tabs"
  },
  {
    "name": "Tabs (vertical)",
    "href": "/docs/components/tabs",
    "page": "Tabs"
  },
  {
    "name": "Tag group",
    "href": "/docs/components/tag",
    "page": "Tag"
  },
  {
    "name": ".Time picker menu",
    "href": "/docs/components/time-picker",
    "page": "Time picker"
  },
  {
    "name": "Timeline item",
    "href": "/docs/components/timeline#status",
    "page": "Timeline"
  },
  {
    "name": ".Timeline marker",
    "href": "/docs/components/timeline#marker",
    "page": "Timeline"
  },
  {
    "name": "Notification",
    "href": "/docs/components/toast#notification",
    "page": "Toast"
  },
  {
    "name": "Snackbar",
    "href": "/docs/components/toast",
    "page": "Toast"
  },
  {
    "name": "Bulk action bar",
    "href": "/docs/components/toolbar",
    "page": "Toolbar"
  },
  {
    "name": "Rich text editor floating toolbar",
    "href": "/docs/components/toolbar",
    "page": "Toolbar"
  },
  {
    "name": "Rich text editor toolbar",
    "href": "/docs/components/toolbar",
    "page": "Toolbar"
  },
  {
    "name": "Help icon",
    "href": "/docs/components/tooltip#help-icon",
    "page": "Tooltip"
  },
  {
    "name": ".Tree view drag preview",
    "href": "/docs/components/tree-view",
    "page": "Tree view"
  },
  {
    "name": ".Tree view drop indicator",
    "href": "/docs/components/tree-view",
    "page": "Tree view"
  },
  {
    "name": ".Tree view item",
    "href": "/docs/components/tree-view",
    "page": "Tree view"
  },
  {
    "name": "Video action",
    "href": "/docs/components/video-player",
    "page": "Video player"
  },
  {
    "name": ".Video caption",
    "href": "/docs/components/video-player",
    "page": "Video player"
  },
  {
    "name": ".Video timestamp indicator",
    "href": "/docs/components/video-player#thumbnails",
    "page": "Video player"
  },
  {
    "name": "Wheel picker column",
    "href": "/docs/components/wheel-picker",
    "page": "Wheel picker"
  },
  {
    "name": "Email verification page",
    "href": "/blocks/email-verification#email-verification-01",
    "page": "Email verification",
    "block": true
  },
  {
    "name": "Forgot password page",
    "href": "/blocks/forgot-password",
    "page": "Forgot password",
    "block": true
  },
  {
    "name": "Log in page",
    "href": "/blocks/log-in#log-in-01",
    "page": "Log in",
    "block": true
  },
  {
    "name": "Sign up page",
    "href": "/blocks/sign-up#sign-up-01",
    "page": "Sign up",
    "block": true
  },
  {
    "name": "Header navigation",
    "href": "/blocks/app-header",
    "page": "App header",
    "block": true
  },
  {
    "name": "App header",
    "href": "/blocks/app-shell#app-shell-01",
    "page": "App shell",
    "block": true
  },
  {
    "name": "Desktop page",
    "href": "/blocks/app-shell#app-shell-01",
    "page": "App shell",
    "block": true
  },
  {
    "name": "Shell header",
    "href": "/blocks/app-shell#app-shell-01",
    "page": "App shell",
    "block": true
  },
  {
    "name": "Assistant welcome",
    "href": "/blocks/assistant",
    "page": "Assistant",
    "block": true
  },
  {
    "name": "Conversation item",
    "href": "/blocks/chat#chat-01",
    "page": "Chat",
    "block": true
  },
  {
    "name": "Message action",
    "href": "/blocks/chat",
    "page": "Chat",
    "block": true
  },
  {
    "name": "Message call",
    "href": "/blocks/chat#chat-01",
    "page": "Chat",
    "block": true
  },
  {
    "name": "Message media grid",
    "href": "/blocks/chat#chat-01",
    "page": "Chat",
    "block": true
  },
  {
    "name": "Dashboard page",
    "href": "/blocks/dashboard#dashboard-01",
    "page": "Dashboard",
    "block": true
  },
  {
    "name": "Table",
    "href": "/blocks/data-table#data-table-01",
    "page": "Data table",
    "block": true
  },
  {
    "name": "Table cell editor",
    "href": "/blocks/data-table#data-table-05",
    "page": "Data table",
    "block": true
  },
  {
    "name": "Filter drawer",
    "href": "/blocks/filter-bar#filter-bar-05",
    "page": "Filter bar",
    "block": true
  },
  {
    "name": "Filter dropdown menu",
    "href": "/blocks/filter-bar#filter-bar-01",
    "page": "Filter bar",
    "block": true
  },
  {
    "name": "Header row",
    "href": "/blocks/filter-bar",
    "page": "Filter bar",
    "block": true
  },
  {
    "name": "Section footer",
    "href": "/blocks/form-section#form-section-01",
    "page": "Form section",
    "block": true
  },
  {
    "name": "Section label",
    "href": "/blocks/form-section#form-section-01",
    "page": "Form section",
    "block": true
  },
  {
    "name": "Metric item",
    "href": "/blocks/metric-card#metric-card-01",
    "page": "Metric card",
    "block": true
  },
  {
    "name": "Settings page",
    "href": "/blocks/settings#settings-01",
    "page": "Settings",
    "block": true
  },
  {
    "name": ".Nav account card",
    "href": "/blocks/sidebar#sidebar-01",
    "page": "Sidebar",
    "block": true
  },
  {
    "name": ".Nav featured card",
    "href": "/blocks/sidebar#sidebar-01",
    "page": "Sidebar",
    "block": true
  },
  {
    "name": ".Nav featured card",
    "href": "/blocks/sidebar-card",
    "page": "Sidebar card",
    "block": true
  },
  {
    "name": "Sidebar",
    "href": "/blocks/sidebar-card",
    "page": "Sidebar card",
    "block": true
  },
  {
    "name": "Blog page header",
    "href": "/blocks/blog",
    "page": "Blog",
    "block": true
  },
  {
    "name": "Blog post card",
    "href": "/blocks/blog#blog-01",
    "page": "Blog",
    "block": true
  },
  {
    "name": "Blog section",
    "href": "/blocks/blog",
    "page": "Blog",
    "block": true
  },
  {
    "name": "Blog subscribe card",
    "href": "/blocks/blog#blog-02",
    "page": "Blog",
    "block": true
  },
  {
    "name": "Blog post page header",
    "href": "/blocks/blog-post",
    "page": "Blog post",
    "block": true
  },
  {
    "name": "Careers section",
    "href": "/blocks/careers",
    "page": "Careers",
    "block": true
  },
  {
    "name": "Job post",
    "href": "/blocks/careers#careers-01",
    "page": "Careers",
    "block": true
  },
  {
    "name": "Contact page header",
    "href": "/blocks/contact",
    "page": "Contact",
    "block": true
  },
  {
    "name": "Contact section",
    "href": "/blocks/contact#contact-01",
    "page": "Contact",
    "block": true
  },
  {
    "name": "Contact text",
    "href": "/blocks/contact#contact-01",
    "page": "Contact",
    "block": true
  },
  {
    "name": "Content item",
    "href": "/blocks/content#content-01",
    "page": "Content",
    "block": true
  },
  {
    "name": "Content section",
    "href": "/blocks/content#content-01",
    "page": "Content",
    "block": true
  },
  {
    "name": "CTA section",
    "href": "/blocks/cta",
    "page": "CTA",
    "block": true
  },
  {
    "name": "FAQ item",
    "href": "/blocks/faq#faq-01",
    "page": "FAQ",
    "block": true
  },
  {
    "name": "FAQ section",
    "href": "/blocks/faq",
    "page": "FAQ",
    "block": true
  },
  {
    "name": "Feature tab",
    "href": "/blocks/features#features-01",
    "page": "Features",
    "block": true
  },
  {
    "name": "Feature text",
    "href": "/blocks/features#features-01",
    "page": "Features",
    "block": true
  },
  {
    "name": "Features section",
    "href": "/blocks/features#features-01",
    "page": "Features",
    "block": true
  },
  {
    "name": "Footer link",
    "href": "/blocks/footer#footer-01",
    "page": "Footer",
    "block": true
  },
  {
    "name": "Footer links column",
    "href": "/blocks/footer#footer-01",
    "page": "Footer",
    "block": true
  },
  {
    "name": "Header section",
    "href": "/blocks/header#header-01",
    "page": "Header",
    "block": true
  },
  {
    "name": "Hero header section",
    "href": "/blocks/hero#hero-01",
    "page": "Hero",
    "block": true
  },
  {
    "name": "Metrics section",
    "href": "/blocks/metrics",
    "page": "Metrics",
    "block": true
  },
  {
    "name": "Metrics section item",
    "href": "/blocks/metrics#metrics-01",
    "page": "Metrics",
    "block": true
  },
  {
    "name": "Dropdown header navigation",
    "href": "/blocks/navbar#navbar-01",
    "page": "Navbar",
    "block": true
  },
  {
    "name": "Full-width header navigation",
    "href": "/blocks/navbar",
    "page": "Navbar",
    "block": true
  },
  {
    "name": "Nav menu item dropdown",
    "href": "/blocks/navbar#navbar-01",
    "page": "Navbar",
    "block": true
  },
  {
    "name": "Newsletter CTA section",
    "href": "/blocks/newsletter",
    "page": "Newsletter",
    "block": true
  },
  {
    "name": "Press mentions section",
    "href": "/blocks/press#press-01",
    "page": "Press",
    "block": true
  },
  {
    "name": "Pricing page header",
    "href": "/blocks/pricing",
    "page": "Pricing",
    "block": true
  },
  {
    "name": "Pricing section",
    "href": "/blocks/pricing",
    "page": "Pricing",
    "block": true
  },
  {
    "name": "Pricing table cell",
    "href": "/blocks/pricing#pricing-03",
    "page": "Pricing",
    "block": true
  },
  {
    "name": "Pricing table cell header",
    "href": "/blocks/pricing#pricing-03",
    "page": "Pricing",
    "block": true
  },
  {
    "name": "Pricing tier card",
    "href": "/blocks/pricing#pricing-01",
    "page": "Pricing",
    "block": true
  },
  {
    "name": "Social proof section",
    "href": "/blocks/social-proof",
    "page": "Social proof",
    "block": true
  },
  {
    "name": "Team member",
    "href": "/blocks/team#team-01",
    "page": "Team",
    "block": true
  },
  {
    "name": "Team section",
    "href": "/blocks/team",
    "page": "Team",
    "block": true
  },
  {
    "name": "Testimonial section",
    "href": "/blocks/testimonial",
    "page": "Testimonial",
    "block": true
  },
  {
    "name": "404 section",
    "href": "/blocks/not-found#not-found-01",
    "page": "404",
    "block": true
  }
]
