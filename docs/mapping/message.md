# Message: bảng ánh xạ Figma, code

Đọc [Message 1242:996](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1242-996) (type 9 × sent 2 × actionsPanel 2), .Message action panel, .Message action button, .Message status icon. shadcn không có (AI Elements Message là hội thoại với trợ lý, ở Healing là Assistant message).

**Trạng thái: Aligned** (Claude tự duyệt theo A13, 17/12/2026). Figma CS-134. Đợt này: type message, message-reply, writing và actionsPanel; các type tệp, media, liên kết làm đợt sau. Trang so 3 type: https://claude.ai/artifact/KVYt2Nfc6nf15pkHtisJpv (đã sửa cảm xúc canh phải, trích dẫn nền ngược, cụm thao tác ghim tối, ba chấm so le). Lên Stable khi đủ 9 type.

## Đo từ Figma

- Hàng: avatar md 32, cách nội dung 12; nội dung dọc khe 6.
- Đầu: tên Text sm Medium text-secondary (co giãn), giờ Text xs text-tertiary, khe 8, cao 20. Tin gửi: giờ và icon trạng thái 16 cách 2.
- Khung: đệm 12 ngang, 8 dọc, viền trong 1 px border-secondary, bo 8; góc phía người gửi vuông (nhận: trên trái; gửi: trên phải). Nhận bg-secondary, gửi bg-primary. Chữ Text md text-primary. Khe trong khung 6.
- Trả lời: khung con bo 8, nền bg-primary, viền border-secondary, viền trái 3 px border-brand, đệm 8 và 12, Text sm text-tertiary.
- writing: khung 40 × 28, đệm 10, ba chấm 4 px (fg-tertiary, fg-quaternary, fg-tertiary), khe 4; chỉ có tên.
- Cảm xúc: Reaction button khe 4.
- Cụm thao tác: 114 × 32, đệm 6 và 8, khe 6, nền bg-primary_alt, bo 8, shadow-xl; đặt tuyệt đối cách phải 8, đè mép dưới khung 12. Nút 20, bo 4, icon 16 fg-quaternary, hover fg-quaternary_hover.
- Trạng thái: unread một dấu fg-quaternary, read hai dấu fg-brand-secondary, failed cảnh báo fg-error-primary.

## Ánh xạ

| Figma | Code | Ghi chú |
|---|---|---|
| Message | `Message` | article, tên từ `name` |
| `sent` | `sent` | |
| `type` message | children là chữ | |
| `type` message-reply | `MessageReply` trong children | blockquote |
| `type` writing | `typing` | role status |
| `type` file · audio · video · image · link-minimal · link-preview | (đợt sau) | Tạm đặt nội dung vào children |
| `actionsPanel` | `actions` (MessageActions) | Hiện khi rê chuột, focus-within; trạng thái thật |
| senderName, time | `name`, `time`, `dateTime` | |
| showStatusIcon | `status` unread · read · failed | Icon có tên đọc |
| showReactions | `reactions` | BubbleReactions |
| .Message action button | `MessageAction` | `icon`, `accessibleLabel` |

## Khác bảng mapping

- Bảng mapping cũ ghi `MessageGroup`, `MessageAvatar`, `MessageContent`, `MessageHeader`, `MessageFooter`. Message group thuộc chat kiểu bong bóng nên là `BubbleGroup`; các phần còn lại chỉ có một chỗ đặt nên thành prop cho gọn.
