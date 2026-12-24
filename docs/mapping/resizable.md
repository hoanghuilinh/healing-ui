# Resizable: bảng ánh xạ

Claude tự duyệt theo A13 (17/12/2026). Nguồn: Figma Resizable handle 17018:4717; shadcn Resizable (react-resizable-panels); W3C APG Window splitter.

| shadcn | Figma | Code | Ghi chú |
|---|---|---|---|
| `ResizablePanelGroup` `direction` | (không có) | `ResizablePanelGroup` `direction`, `onLayout` | Giống shadcn |
| `ResizablePanel` `defaultSize`, `minSize`, `maxSize`, `collapsible` | (không có) | Giống | Phần trăm; chưa có px, autoSaveId |
| `ResizableHandle` `withHandle` (mặc định false) | showGrip (mặc định true) | `withHandle` mặc định true | Theo Figma: đường mảnh chưa đạt 3:1 |
| (không có) | orientation vertical · horizontal | theo `direction` của nhóm | Figma là hướng đường, code là hướng xếp vùng |
| (không có) | state hover, focused, active | hover, focus-visible, data-dragging | Giống |
| Phím của thư viện | [A11y] ← →, Home, End, Enter | Giống | Tự dựng, không thêm thư viện (A3) |

## Lên Stable (17/12/2026)

Claude tự duyệt theo A13. Trang so Figma và code (2 hướng × 4 trạng thái, lệch 0 đến 8 điểm ảnh): https://claude.ai/artifact/VjDeeK7ZxDvM2tLkAaCQFS
- Sửa: đường 1 px nằm đúng px 12 của vùng 24 (trước dịch nửa px nên nhoè), 2 px ở 11..13; tay nắm ở px 8 như Figma; focus thêm vòng focus quanh tay nắm (Figma focused có shadow).

## Cuộn bằng phím (24/12/2026, Claude tự duyệt theo A13)

- Vùng bị kéo nhỏ hơn nội dung và bên trong chỉ có chữ thì nhận focus để cuộn bằng phím (`useScrollFocus`), viền focus vẽ trong khung.
