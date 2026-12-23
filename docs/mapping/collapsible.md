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

## Lên Stable (17/12/2026)

Claude tự duyệt theo A13. Figma không có set riêng nên không có trang so hình; lên Stable dựa trên test hành vi: aria-expanded, aria-controls trỏ tới nội dung, Enter mở đóng, disabled, trượt chiều cao 200 ms (giảm chuyển động thì không trượt). Hình của Accordion, Sidebar, Tree view được so ở trang của từng component.

## Viền focus (23/12/2026)

Chỉ cắt nội dung trong lúc trượt, như Accordion (xem [accordion.md](accordion.md)). Nơi dùng cần cắt sát mép (nội dung có nền tràn góc bo) thì thêm `overflow-hidden` qua `className`.
