// File sinh ra bởi scripts/mapping-build.ts từ docs/mapping/component-mapping.md. Không sửa tay: sửa bảng rồi chạy pnpm mapping:build.

export type ComponentEntry = {
  name: string
  slug: string
  aliases: readonly string[]
  category: string
  group: "components" | "ai"
  /** Có trang docs (src/app/docs/components/<slug>). Không có thì sidebar ghi "Coming soon". */
  hasPage: boolean
}

export const COMPONENTS: readonly ComponentEntry[] = [
  {
    "name": "Accordion",
    "slug": "accordion",
    "aliases": [],
    "category": "Layout",
    "group": "components",
    "hasPage": false
  },
  {
    "name": "Alert",
    "slug": "alert",
    "aliases": [
      "Callout",
      "Inline message"
    ],
    "category": "Feedback",
    "group": "components",
    "hasPage": false
  },
  {
    "name": "Alert dialog",
    "slug": "alert-dialog",
    "aliases": [
      "Confirm dialog",
      "Status modal",
      "Alert Dialog"
    ],
    "category": "Overlays",
    "group": "components",
    "hasPage": false
  },
  {
    "name": "Aspect ratio",
    "slug": "aspect-ratio",
    "aliases": [
      "Image ratio",
      "Aspect Ratio"
    ],
    "category": "Media",
    "group": "components",
    "hasPage": false
  },
  {
    "name": "Assistant message",
    "slug": "assistant-message",
    "aliases": [
      "AI message"
    ],
    "category": "AI Elements",
    "group": "ai",
    "hasPage": false
  },
  {
    "name": "Attachment",
    "slug": "attachment",
    "aliases": [
      "File chip"
    ],
    "category": "AI Elements",
    "group": "ai",
    "hasPage": false
  },
  {
    "name": "Audio player",
    "slug": "audio-player",
    "aliases": [],
    "category": "Media",
    "group": "components",
    "hasPage": false
  },
  {
    "name": "Avatar",
    "slug": "avatar",
    "aliases": [],
    "category": "Data display",
    "group": "components",
    "hasPage": false
  },
  {
    "name": "Badge",
    "slug": "badge",
    "aliases": [
      "Tag",
      "Label",
      "Pill"
    ],
    "category": "Data display",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Badge duo",
    "slug": "badge-duo",
    "aliases": [],
    "category": "Data display",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Badge group",
    "slug": "badge-group",
    "aliases": [],
    "category": "Data display",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Breadcrumb",
    "slug": "breadcrumb",
    "aliases": [
      "Breadcrumbs"
    ],
    "category": "Navigation",
    "group": "components",
    "hasPage": false
  },
  {
    "name": "Bubble",
    "slug": "bubble",
    "aliases": [
      "Message bubble"
    ],
    "category": "Data display",
    "group": "components",
    "hasPage": false
  },
  {
    "name": "Button",
    "slug": "button",
    "aliases": [],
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
    "category": "Actions",
    "group": "components",
    "hasPage": false
  },
  {
    "name": "Calendar",
    "slug": "calendar",
    "aliases": [
      "Date grid"
    ],
    "category": "Forms",
    "group": "components",
    "hasPage": false
  },
  {
    "name": "Card",
    "slug": "card",
    "aliases": [
      "Panel",
      "Tile"
    ],
    "category": "Layout",
    "group": "components",
    "hasPage": false
  },
  {
    "name": "Carousel",
    "slug": "carousel",
    "aliases": [
      "Slider (ảnh)"
    ],
    "category": "Media",
    "group": "components",
    "hasPage": false
  },
  {
    "name": "Chain of thought",
    "slug": "chain-of-thought",
    "aliases": [],
    "category": "AI Elements",
    "group": "ai",
    "hasPage": false
  },
  {
    "name": "Chart",
    "slug": "chart",
    "aliases": [],
    "category": "Data display",
    "group": "components",
    "hasPage": false
  },
  {
    "name": "Chat",
    "slug": "chat",
    "aliases": [],
    "category": "AI Elements",
    "group": "ai",
    "hasPage": false
  },
  {
    "name": "Checkbox",
    "slug": "checkbox",
    "aliases": [],
    "category": "Forms",
    "group": "components",
    "hasPage": false
  },
  {
    "name": "Checkbox group",
    "slug": "checkbox-group",
    "aliases": [],
    "category": "Forms",
    "group": "components",
    "hasPage": false
  },
  {
    "name": "Checkpoint",
    "slug": "checkpoint",
    "aliases": [],
    "category": "AI Elements",
    "group": "ai",
    "hasPage": false
  },
  {
    "name": "Chip",
    "slug": "chip",
    "aliases": [
      "Filter chip",
      "Choice chip"
    ],
    "category": "Forms",
    "group": "components",
    "hasPage": false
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
    "category": "Forms",
    "group": "components",
    "hasPage": false
  },
  {
    "name": "Code block",
    "slug": "code-block",
    "aliases": [
      "Code snippet",
      "Code Block"
    ],
    "category": "Data display",
    "group": "components",
    "hasPage": false
  },
  {
    "name": "Collapsible",
    "slug": "collapsible",
    "aliases": [
      "Disclosure"
    ],
    "category": "Layout",
    "group": "components",
    "hasPage": false
  },
  {
    "name": "Color picker",
    "slug": "color-picker",
    "aliases": [],
    "category": "Forms",
    "group": "components",
    "hasPage": false
  },
  {
    "name": "Combobox",
    "slug": "combobox",
    "aliases": [
      "Autocomplete"
    ],
    "category": "Forms",
    "group": "components",
    "hasPage": false
  },
  {
    "name": "Command menu",
    "slug": "command-menu",
    "aliases": [
      "Command palette",
      "Cmd+K",
      "Command"
    ],
    "category": "Overlays",
    "group": "components",
    "hasPage": false
  },
  {
    "name": "Confirmation",
    "slug": "confirmation",
    "aliases": [],
    "category": "AI Elements",
    "group": "ai",
    "hasPage": false
  },
  {
    "name": "Context",
    "slug": "context",
    "aliases": [],
    "category": "AI Elements",
    "group": "ai",
    "hasPage": false
  },
  {
    "name": "Context menu",
    "slug": "context-menu",
    "aliases": [
      "Right-click menu",
      "Context Menu"
    ],
    "category": "Overlays",
    "group": "components",
    "hasPage": false
  },
  {
    "name": "Count badge",
    "slug": "count-badge",
    "aliases": [],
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
    "category": "Forms",
    "group": "components",
    "hasPage": false
  },
  {
    "name": "Date picker",
    "slug": "date-picker",
    "aliases": [
      "Date Picker"
    ],
    "category": "Forms",
    "group": "components",
    "hasPage": false
  },
  {
    "name": "Description list",
    "slug": "description-list",
    "aliases": [
      "Key value list"
    ],
    "category": "Data display",
    "group": "components",
    "hasPage": false
  },
  {
    "name": "Dialog",
    "slug": "dialog",
    "aliases": [
      "Modal"
    ],
    "category": "Overlays",
    "group": "components",
    "hasPage": false
  },
  {
    "name": "Direction provider",
    "slug": "direction-provider",
    "aliases": [
      "RTL",
      "Direction"
    ],
    "category": "Foundations, utility",
    "group": "components",
    "hasPage": false
  },
  {
    "name": "Dot",
    "slug": "dot",
    "aliases": [],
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
    "category": "Overlays",
    "group": "components",
    "hasPage": false
  },
  {
    "name": "Empty state",
    "slug": "empty-state",
    "aliases": [
      "Empty",
      "Zero state"
    ],
    "category": "Feedback",
    "group": "components",
    "hasPage": false
  },
  {
    "name": "Event calendar",
    "slug": "event-calendar",
    "aliases": [
      "Scheduler",
      "Big calendar"
    ],
    "category": "Forms",
    "group": "components",
    "hasPage": false
  },
  {
    "name": "Featured icon",
    "slug": "featured-icon",
    "aliases": [
      "Icon tile"
    ],
    "category": "Foundations, utility",
    "group": "components",
    "hasPage": false
  },
  {
    "name": "Field",
    "slug": "field",
    "aliases": [
      "Form field",
      "Form item"
    ],
    "category": "Forms",
    "group": "components",
    "hasPage": false
  },
  {
    "name": "File tree",
    "slug": "file-tree",
    "aliases": [],
    "category": "AI Elements",
    "group": "ai",
    "hasPage": false
  },
  {
    "name": "File upload",
    "slug": "file-upload",
    "aliases": [
      "Dropzone",
      "File input"
    ],
    "category": "Forms",
    "group": "components",
    "hasPage": false
  },
  {
    "name": "Hover card",
    "slug": "hover-card",
    "aliases": [
      "Preview card",
      "Hover Card"
    ],
    "category": "Overlays",
    "group": "components",
    "hasPage": false
  },
  {
    "name": "Icon button",
    "slug": "icon-button",
    "aliases": [
      "Icon-only button"
    ],
    "category": "Actions",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Icon button group",
    "slug": "icon-button-group",
    "aliases": [],
    "category": "Actions",
    "group": "components",
    "hasPage": true
  },
  {
    "name": "Inline citation",
    "slug": "inline-citation",
    "aliases": [],
    "category": "AI Elements",
    "group": "ai",
    "hasPage": false
  },
  {
    "name": "Input",
    "slug": "input",
    "aliases": [
      "Text field",
      "Text input"
    ],
    "category": "Forms",
    "group": "components",
    "hasPage": false
  },
  {
    "name": "Input group",
    "slug": "input-group",
    "aliases": [
      "Input addon",
      "Input Group"
    ],
    "category": "Forms",
    "group": "components",
    "hasPage": false
  },
  {
    "name": "Input OTP",
    "slug": "input-otp",
    "aliases": [
      "Verification code input",
      "PIN input",
      "One-time code"
    ],
    "category": "Forms",
    "group": "components",
    "hasPage": false
  },
  {
    "name": "Kbd",
    "slug": "kbd",
    "aliases": [
      "Keyboard key",
      "Shortcut"
    ],
    "category": "Data display",
    "group": "components",
    "hasPage": false
  },
  {
    "name": "Label",
    "slug": "label",
    "aliases": [],
    "category": "Forms",
    "group": "components",
    "hasPage": false
  },
  {
    "name": "Link",
    "slug": "link",
    "aliases": [
      "Text link"
    ],
    "category": "Actions",
    "group": "components",
    "hasPage": false
  },
  {
    "name": "List",
    "slug": "list",
    "aliases": [
      "Item",
      "List item",
      "Row"
    ],
    "category": "Data display",
    "group": "components",
    "hasPage": false
  },
  {
    "name": "Marker",
    "slug": "marker",
    "aliases": [
      "System message"
    ],
    "category": "Data display",
    "group": "components",
    "hasPage": false
  },
  {
    "name": "Menu",
    "slug": "menu",
    "aliases": [
      "Dropdown menu",
      "Action menu",
      "Dropdown Menu"
    ],
    "category": "Overlays",
    "group": "components",
    "hasPage": false
  },
  {
    "name": "Menubar",
    "slug": "menubar",
    "aliases": [],
    "category": "Navigation",
    "group": "components",
    "hasPage": false
  },
  {
    "name": "Message",
    "slug": "message",
    "aliases": [],
    "category": "Data display",
    "group": "components",
    "hasPage": false
  },
  {
    "name": "Message scroller",
    "slug": "message-scroller",
    "aliases": [
      "Message Scroller"
    ],
    "category": "Data display",
    "group": "components",
    "hasPage": false
  },
  {
    "name": "Meter",
    "slug": "meter",
    "aliases": [
      "Gauge"
    ],
    "category": "Data display",
    "group": "components",
    "hasPage": false
  },
  {
    "name": "Metric",
    "slug": "metric",
    "aliases": [
      "Stat",
      "Statistic",
      "KPI"
    ],
    "category": "Data display",
    "group": "components",
    "hasPage": false
  },
  {
    "name": "Model selector",
    "slug": "model-selector",
    "aliases": [],
    "category": "AI Elements",
    "group": "ai",
    "hasPage": false
  },
  {
    "name": "Native select",
    "slug": "native-select",
    "aliases": [
      "Native Select"
    ],
    "category": "Forms",
    "group": "components",
    "hasPage": false
  },
  {
    "name": "Navigation menu",
    "slug": "navigation-menu",
    "aliases": [
      "Mega menu",
      "Header navigation",
      "Navigation Menu"
    ],
    "category": "Navigation",
    "group": "components",
    "hasPage": false
  },
  {
    "name": "Number input",
    "slug": "number-input",
    "aliases": [
      "Number field",
      "Stepper"
    ],
    "category": "Forms",
    "group": "components",
    "hasPage": false
  },
  {
    "name": "Pagination",
    "slug": "pagination",
    "aliases": [],
    "category": "Navigation",
    "group": "components",
    "hasPage": false
  },
  {
    "name": "Plan",
    "slug": "plan",
    "aliases": [],
    "category": "AI Elements",
    "group": "ai",
    "hasPage": false
  },
  {
    "name": "Popover",
    "slug": "popover",
    "aliases": [],
    "category": "Overlays",
    "group": "components",
    "hasPage": false
  },
  {
    "name": "Progress",
    "slug": "progress",
    "aliases": [
      "Progress bar",
      "Progress circle"
    ],
    "category": "Feedback",
    "group": "components",
    "hasPage": false
  },
  {
    "name": "Prompt input",
    "slug": "prompt-input",
    "aliases": [
      "Chat input"
    ],
    "category": "AI Elements",
    "group": "ai",
    "hasPage": false
  },
  {
    "name": "Questionnaire",
    "slug": "questionnaire",
    "aliases": [],
    "category": "AI Elements",
    "group": "ai",
    "hasPage": false
  },
  {
    "name": "Queue",
    "slug": "queue",
    "aliases": [],
    "category": "AI Elements",
    "group": "ai",
    "hasPage": false
  },
  {
    "name": "Radio group",
    "slug": "radio-group",
    "aliases": [
      "Radio",
      "Radio Group"
    ],
    "category": "Forms",
    "group": "components",
    "hasPage": false
  },
  {
    "name": "Rating",
    "slug": "rating",
    "aliases": [
      "Rate",
      "Star rating"
    ],
    "category": "Forms",
    "group": "components",
    "hasPage": false
  },
  {
    "name": "Reasoning",
    "slug": "reasoning",
    "aliases": [],
    "category": "AI Elements",
    "group": "ai",
    "hasPage": false
  },
  {
    "name": "Resizable",
    "slug": "resizable",
    "aliases": [
      "Split pane",
      "Splitter"
    ],
    "category": "Layout",
    "group": "components",
    "hasPage": false
  },
  {
    "name": "Rich text editor",
    "slug": "rich-text-editor",
    "aliases": [
      "Text editor",
      "WYSIWYG"
    ],
    "category": "Forms",
    "group": "components",
    "hasPage": false
  },
  {
    "name": "Scroll area",
    "slug": "scroll-area",
    "aliases": [
      "Scrollbar",
      "Scroll Area"
    ],
    "category": "Layout",
    "group": "components",
    "hasPage": false
  },
  {
    "name": "Segmented control",
    "slug": "segmented-control",
    "aliases": [
      "Segmented button"
    ],
    "category": "Forms",
    "group": "components",
    "hasPage": false
  },
  {
    "name": "Select",
    "slug": "select",
    "aliases": [
      "Dropdown",
      "Picker"
    ],
    "category": "Forms",
    "group": "components",
    "hasPage": false
  },
  {
    "name": "Separator",
    "slug": "separator",
    "aliases": [
      "Divider",
      "Rule"
    ],
    "category": "Layout",
    "group": "components",
    "hasPage": false
  },
  {
    "name": "Sidebar",
    "slug": "sidebar",
    "aliases": [
      "Side navigation",
      "Navigation rail"
    ],
    "category": "Navigation",
    "group": "components",
    "hasPage": false
  },
  {
    "name": "Skeleton",
    "slug": "skeleton",
    "aliases": [
      "Placeholder"
    ],
    "category": "Feedback",
    "group": "components",
    "hasPage": false
  },
  {
    "name": "Skip link",
    "slug": "skip-link",
    "aliases": [
      "Skip to content"
    ],
    "category": "Actions",
    "group": "components",
    "hasPage": false
  },
  {
    "name": "Slider",
    "slug": "slider",
    "aliases": [
      "Range"
    ],
    "category": "Forms",
    "group": "components",
    "hasPage": false
  },
  {
    "name": "Sources",
    "slug": "sources",
    "aliases": [],
    "category": "AI Elements",
    "group": "ai",
    "hasPage": false
  },
  {
    "name": "Spinner",
    "slug": "spinner",
    "aliases": [
      "Loading indicator",
      "Loader"
    ],
    "category": "Feedback",
    "group": "components",
    "hasPage": false
  },
  {
    "name": "Stack trace",
    "slug": "stack-trace",
    "aliases": [],
    "category": "AI Elements",
    "group": "ai",
    "hasPage": false
  },
  {
    "name": "Status badge",
    "slug": "status-badge",
    "aliases": [],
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
    "category": "Navigation",
    "group": "components",
    "hasPage": false
  },
  {
    "name": "Subagent",
    "slug": "subagent",
    "aliases": [],
    "category": "AI Elements",
    "group": "ai",
    "hasPage": false
  },
  {
    "name": "Switch",
    "slug": "switch",
    "aliases": [
      "Toggle switch"
    ],
    "category": "Forms",
    "group": "components",
    "hasPage": false
  },
  {
    "name": "Table",
    "slug": "table",
    "aliases": [],
    "category": "Data display",
    "group": "components",
    "hasPage": false
  },
  {
    "name": "Tabs",
    "slug": "tabs",
    "aliases": [
      "Tab list",
      "Tab bar"
    ],
    "category": "Navigation",
    "group": "components",
    "hasPage": false
  },
  {
    "name": "Tag",
    "slug": "tag",
    "aliases": [
      "Removable chip"
    ],
    "category": "Forms",
    "group": "components",
    "hasPage": false
  },
  {
    "name": "Tag input",
    "slug": "tag-input",
    "aliases": [
      "Tags input",
      "Chips input"
    ],
    "category": "Forms",
    "group": "components",
    "hasPage": false
  },
  {
    "name": "Task",
    "slug": "task",
    "aliases": [],
    "category": "AI Elements",
    "group": "ai",
    "hasPage": false
  },
  {
    "name": "Terminal",
    "slug": "terminal",
    "aliases": [],
    "category": "AI Elements",
    "group": "ai",
    "hasPage": false
  },
  {
    "name": "Test results",
    "slug": "test-results",
    "aliases": [],
    "category": "AI Elements",
    "group": "ai",
    "hasPage": false
  },
  {
    "name": "Textarea",
    "slug": "textarea",
    "aliases": [
      "Multi-line text"
    ],
    "category": "Forms",
    "group": "components",
    "hasPage": false
  },
  {
    "name": "Time picker",
    "slug": "time-picker",
    "aliases": [
      "Time input"
    ],
    "category": "Forms",
    "group": "components",
    "hasPage": false
  },
  {
    "name": "Timeline",
    "slug": "timeline",
    "aliases": [
      "Activity feed"
    ],
    "category": "Data display",
    "group": "components",
    "hasPage": false
  },
  {
    "name": "Toast",
    "slug": "toast",
    "aliases": [
      "Sonner",
      "Snackbar",
      "Notification"
    ],
    "category": "Feedback",
    "group": "components",
    "hasPage": false
  },
  {
    "name": "Toggle",
    "slug": "toggle",
    "aliases": [
      "Toggle button"
    ],
    "category": "Actions",
    "group": "components",
    "hasPage": false
  },
  {
    "name": "Toggle group",
    "slug": "toggle-group",
    "aliases": [
      "Toggle Group"
    ],
    "category": "Actions",
    "group": "components",
    "hasPage": false
  },
  {
    "name": "Tool",
    "slug": "tool",
    "aliases": [],
    "category": "AI Elements",
    "group": "ai",
    "hasPage": false
  },
  {
    "name": "Toolbar",
    "slug": "toolbar",
    "aliases": [],
    "category": "Layout",
    "group": "components",
    "hasPage": false
  },
  {
    "name": "Tooltip",
    "slug": "tooltip",
    "aliases": [],
    "category": "Overlays",
    "group": "components",
    "hasPage": false
  },
  {
    "name": "Tour",
    "slug": "tour",
    "aliases": [
      "Coachmark",
      "Spotlight",
      "Onboarding tip"
    ],
    "category": "Overlays",
    "group": "components",
    "hasPage": false
  },
  {
    "name": "Trace",
    "slug": "trace",
    "aliases": [],
    "category": "AI Elements",
    "group": "ai",
    "hasPage": false
  },
  {
    "name": "Tree view",
    "slug": "tree-view",
    "aliases": [
      "Tree"
    ],
    "category": "Navigation",
    "group": "components",
    "hasPage": false
  },
  {
    "name": "Video player",
    "slug": "video-player",
    "aliases": [],
    "category": "Media",
    "group": "components",
    "hasPage": false
  }
]
