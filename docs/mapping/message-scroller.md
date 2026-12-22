# Message scroller: bảng ánh xạ

Claude tự duyệt theo A13 (21/12/2026). Không có hình Figma (bảng mapping: hành vi cuộn chat). Nguồn: shadcn Message Scroller (bản Base UI, dựa trên gói @shadcn/react). Healing tự dựng phần cốt lõi để không thêm thư viện (A3).

| shadcn | Figma | Code | Ghi chú |
|---|---|---|---|
| `MessageScrollerProvider` | (không có) | Giống: initialScroll, autoScroll, scrollPreviousItemPeek | |
| `MessageScroller`, `Viewport`, `Content`, `Item` | | Giống | Viewport là region nhận Tab; Content role=log |
| `scrollAnchor`, `messageId` | | Giống | Neo hàng thêm sau khi mở, chừa peek; khoảng đệm cuối tự co |
| `MessageScrollerButton` | | Giống (Icon button secondary tròn) | Ẩn khi đã ở mép |
| `useMessageScroller` | | scrollToEnd, scrollToStart, scrollToItem, atEnd, atStart | |
| `useMessageScrollerScrollable`, `useMessageScrollerVisibility` | | (chưa làm) | |
| Giữ chỗ khi chèn tin cũ lên đầu | | Dựa vào overflow-anchor của trình duyệt | |

## Lên Stable (22/12/2026)

Figma không có hình; kiểm bằng test hành vi (mở ở cuối, đi theo stream, neo lượt mới, nút về cuối).
