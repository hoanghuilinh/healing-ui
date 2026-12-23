/**
 * Id và tiêu đề các mục cố định của trang component (template ComponentDoc, CLAUDE.md A12), theo đúng thứ tự hiện.
 * Ở file riêng vì tests/template.spec.ts và scripts/mapping-build.ts đọc được mà không phải nạp component React.
 */
export const TEMPLATE_SECTIONS = {
  installation: "Installation",
  usage: "Usage",
  composition: "Composition",
  accessibility: "Accessibility",
  comparison: "So sánh",
  examples: "Examples",
  "api-reference": "API Reference",
  "shadcn-diff": "Khác shadcn",
  "figma-diff": "Khác Figma",
} as const
