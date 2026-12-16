# Collapsible: ánh xạ Figma, shadcn và code

Figma không có set (bảng mapping: "không cần hình riêng"; nền cho Accordion, Sidebar, Tree view). Đọc shadcn Collapsible bản Base UI và docs Base UI Collapsible ngày 16/12/2026. Claude tự duyệt theo A13.

## Ánh xạ

| Figma | shadcn | Code | Ghi chú |
|---|---|---|---|
| (không có) | `Collapsible` | `Collapsible` | Base UI Collapsible.Root. |
| (không có) | `CollapsibleTrigger` | `CollapsibleTrigger` | Không style; render `<Button />`. |
| (không có) | `CollapsibleContent` | `CollapsibleContent` | Base UI Collapsible.Panel, trượt chiều cao. |

## Khác (có lý do)

- CollapsibleContent có sẵn trượt chiều cao 200 ms (biến `--collapsible-panel-height` của Base UI), tắt khi giảm chuyển động; shadcn để trống style. Accordion dùng lại cách này.
- Trang docs không có link Figma: `ComponentDoc` cho bỏ `figmaNodeId` khi Figma không có set.
