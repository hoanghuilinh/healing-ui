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
| Giữ chỗ khi chèn tin cũ lên đầu | | Dựa vào overflow-anchor của trình duyệt | Đang ở cuối thì tắt: component tự giữ vị trí, để cả hai cùng giữ là mỗi dòng mới giật một khung hình |

## Lên Stable (22/12/2026)

Figma không có hình; kiểm bằng test hành vi (mở ở cuối, đi theo stream, neo lượt mới, nút về cuối).

## Sửa 23/12/2026

- Neo hàng: hàng mới dùng `content-visibility` nên khung hình đầu chỉ có chiều cao tạm 160 px. Chờ hai khung hình rồi mới đo, và nhắm lại sau khi khoảng đệm đổi; trước đây từ tin thứ ba neo lệch và nút về cuối hiện thừa.
- Tắt chuyển động (prefers-reduced-motion): mọi lần cuộn đều nhảy thẳng.
- Viewport, Content, Item nhận `ref` của nơi dùng.
- Vòng focus của vùng cuộn vẽ phía trong, đè lên tin: khung ngoài cắt phần tràn ra nên trước đây không thấy gì.
