# Assistant message: bảng ánh xạ Figma, code

Đọc [Assistant message 18368:1931](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=18368-1931) (role 2 × status 3) và .Message branch 18367:1781. Tham khảo shadcn AI Elements Message, Branch, Conversation.

**Trạng thái: Stable** (Claude tự duyệt theo A13, 17/12/2026). Figma CS-151. So ảnh Figma và code khớp.

## Đo từ Figma

- Lượt: cột dọc khe 8; user canh phải, assistant canh trái.
- user: bong bóng bg-secondary, đệm 12 16, bo radius-4xl (24), rộng tối đa 560, chữ Text md text-primary. pending: "Sending…" Text xs text-tertiary. error: icon circle-warning 16 fg-error-secondary, chữ Text xs text-error-primary, khe 4, nút Retry Button 2xs secondary.
- assistant: chữ trần rộng hết cột. pending: sparkle-2 (fill) 20 fg-brand-secondary, "Thinking…" Text md text-tertiary, khe 8. error: icon 20, chữ Text sm, khe 8, Retry.
- Hàng hành động: Button utility xs tertiary (Copy, Edit, Regenerate, More), Toggle xs icon (Good response, Bad response), khe 2; toolbar assistant khe 4 với Branch.
- .Message branch: Button utility xs tertiary chevron trái, phải; "1/3" Text sm text-tertiary.

## Ánh xạ

| Figma | Code | Ghi chú |
|---|---|---|
| Assistant message | `AssistantMessage` (article) | |
| `role` | `from` | tránh thuộc tính `role` của HTML; như AI Elements |
| `status` | `status` | code thêm `streaming` (chữ đang chạy tới: `aria-busy`, chưa hiện hàng hành động); Figma chỉ có default, pending, error |
| `message`, slot content | `children` | |
| slot actions, `showActions` | `actions` (`AssistantMessageActions`) | `role="toolbar"` có đủ phím: mũi tên, Home, End, một điểm dừng Tab (`toolbarKeys`, 26/12/2026) |
| `showBranch`, .Message branch | `branch` (`AssistantMessageBranch`) | |
| `sendingText`, `thinkingText`, `errorText` | cùng tên | |
| Retry | `onRetry`, `retryLabel` | |
| (A11y: khung role log) | `AssistantConversation` | thêm theo ghi chú A11y |

## Khác có lý do

- Tên: AI Elements gọi Message; Healing đã có Message (chat người với người) nên giữ Assistant message.
- Icon Thích, Không thích là 20 như Button utility xs cùng hàng (Figma 16, vì Toggle xs dùng icon 16): hai cỡ icon cạnh nhau trông lệch.
- Branch chỉ là thanh chuyển (current, count), không ôm nội dung các phiên bản như AI Elements: đơn giản, nơi dùng tự giữ danh sách.

## So lại với shadcn (26/12/2026, Claude tự duyệt theo A13)

Từ tháng 10/2026 shadcn không còn Conversation, MessageBranch, MessageAction: mẫu Message, Chat của AI Elements ghép từ Message, Bubble, Button, Message scroller. Các tên cũ là của AI SDK Elements (sắp ngừng). Healing giữ component có sẵn theo Figma; bảng trong trang docs đã đổi cột shadcn sang tên hiện tại.

## Đọc theo ngôn ngữ của câu trả lời (27/12/2026, Claude tự duyệt theo A13)

- Chữ truyền thẳng vào mang `dir="auto"` và `unicode-bidi: plaintext`, nên mỗi đoạn trong một câu trả lời có thể một chiều. Lý do và giới hạn ở `message.md`.
- Block `assistant-01` đặt `dir="auto"` ở từng đoạn `<p>`, vì đó là phần tử của nơi dùng.

## Đoạn văn, liên kết trong ô chữ (29/12/2026, Claude tự duyệt theo A13)

- Như Message: xem `message.md`. Câu trả lời dài viết bằng Markdown thì bọc Typeset, có đủ tiêu đề, bảng, mã.
