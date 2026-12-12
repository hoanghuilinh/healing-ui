# Changelog

Thay đổi của component phát hành qua registry `@healing` (cài bằng `npx shadcn add @healing/<tên>`). Component Stable: mọi thay đổi sau đều ghi ở đây (docs/components-plan.md F3).

## 12/12/2026

- **Badge** Aligned (`@healing/badge`): 6 type (outline-pill, outline, soft, strong, solid, modern), 12 màu, 3 size (mặc định `md`), `dot`, `iconLeading`, `iconTrailing`, `flag`, `avatar`, `onRemove` (+ `removeLabel`), chỉ icon với `accessibleLabel`. Chờ Linh duyệt bằng mắt để lên Stable; API có thể đổi tới lúc đó.
- **Button** Stable (`@healing/button`): 12 hierarchy (primary, primary-neutral, secondary, secondary-brand, secondary-subtle, tertiary, tertiary-brand, elevated, glass, overlay, overlay-light, overlay-ghost), `tone="danger"` cho 4 hierarchy, 6 size (mặc định `md`), `iconLeading`, `iconTrailing`, `loading`, `loadingLabel`, `showLoadingText`. Linh duyệt bằng mắt (trang so Figma và code).
- **tokens** (`@healing/tokens`): token CSS sinh từ Figma, đi kèm khi cài component.
- **utils** (`@healing/utils`): hàm `cn` biết tên token Healing.
