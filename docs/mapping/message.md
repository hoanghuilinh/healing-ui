# Message: bảng ánh xạ Figma, code

Đọc [Message 1242:996](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1242-996) (type 9 × sent 2 × actionsPanel 2), .Message action panel, .Message action button, .Message status icon.

**Trạng thái: Stable** (Claude tự duyệt theo A13, 17/12/2026). Figma CS-134. Đợt này: type message, message-reply, writing và actionsPanel; các type tệp, media, liên kết làm đợt sau. Trang so 3 type: https://claude.ai/artifact/KVYt2Nfc6nf15pkHtisJpv (đã sửa cảm xúc canh phải, trích dẫn nền ngược, cụm thao tác ghim tối, ba chấm so le). Đợt 2 (tệp, thoại, ảnh, video, liên kết): trang so https://claude.ai/artifact/D82qqgyshta6YNP1ubZuaH. Đủ 9 type, lên Stable.

## Đo từ Figma

- Hàng: avatar md 32, cách nội dung 12; nội dung dọc khe 6.
- Đầu: tên Text sm Medium text-secondary (co giãn), giờ Text xs text-tertiary, khe 8, cao 20. Tin gửi: giờ và icon trạng thái 16 cách 2.
- Khung: đệm 12 ngang, 8 dọc, viền trong 1 px border-secondary, bo 8; góc phía người gửi vuông (nhận: trên trái; gửi: trên phải). Nhận bg-secondary, gửi bg-primary. Chữ Text md text-primary. Khe trong khung 6.
- Trả lời: khung con bo 8, nền bg-primary, viền border-secondary, viền trái 3 px border-brand, đệm 8 và 12, Text sm text-tertiary.
- writing: khung 40 × 28, đệm 10, ba chấm 4 px (fg-tertiary, fg-quaternary, fg-tertiary), khe 4; chỉ có tên.
- Cảm xúc: Reaction button khe 4.
- Cụm thao tác: 114 × 32, đệm 6 và 8, khe 6, nền bg-primary_alt, bo 8, shadow-xl; đặt tuyệt đối cách phải 8, đè mép dưới khung 12. Nút 20, bo 4, icon 16 fg-quaternary, hover fg-quaternary_hover.
- Trạng thái: unread một dấu fg-quaternary, read hai dấu fg-brand-secondary, failed cảnh báo fg-error-primary.

## Đo từ Figma (đợt 2)

- file: icon File type 40 cách 12; tên Text sm Medium text-secondary, dung lượng Text sm text-tertiary.
- audio: nút tròn 32 nền fg-brand-primary_alt, sóng âm vạch 1 px fg-brand-primary_alt, thời lượng Text xs text-tertiary, khe 8.
- image: ảnh 4:3 bo 6 viền border-image, dưới là tên và dung lượng Text sm, khe 4.
- video: Video player size=sm, playing=false (316 × 178), bo 8, viền alpha-black-10.
- link-minimal: thẻ con nền bg-primary viền border-secondary bo 8, đệm 8 12 8 8, icon link 16, tiêu đề, mô tả; đường dẫn Text md text-brand-secondary.
- link-preview: ảnh Open graph 292 × 153 bo 6, đường dẫn.

## Ánh xạ

| Figma | Code | Ghi chú |
|---|---|---|
| Message | `Message` | article, tên từ `name` |
| `sent` | `sent` | |
| `type` message | children là chữ | |
| `type` message-reply | `MessageReply` trong children | blockquote |
| `type` writing | `typing` | role status |
| `type` file · audio | `type` + `MessageFile` (icon, fileName, fileSize), `MessageAudio` (duration, playing) | Khung nền bg-primary, đệm 12 ở cả tin nhận |
| `type` video · image | `type` + `MessageVideo`, `MessageImage` (fileName, fileSize) | Không khung; ảnh 4:3 bo 6, video 16:9 bo 8. `MessageVideo` chứa `VideoPlayer size="sm"` như Figma, hoặc thẻ video có controls (25/12/2026) |
| `type` link-minimal · link-preview | `type` + `MessageLinkCard` (title, description), `MessageLinkPreview`, `MessageLink` | Khung đệm 12 |
| `actionsPanel` | `actions` (MessageActions) | Hiện khi rê chuột, focus-within, hoặc chạm vào tin (`data-tapped`, 26/12/2026): điện thoại không rê chuột được. Đang ẩn thì không nhận chạm. Màn cảm ứng: khe giữa các nút 12 (Figma 6), vùng bấm mỗi nút 32. `role="toolbar"` có đủ phím: mũi tên, Home, End, một điểm dừng Tab (`toolbarKeys`, 26/12/2026) |
| senderName, time | `name`, `time`, `dateTime` | |
| showStatusIcon | `status` unread · read · failed | Icon có tên đọc |
| showReactions | `reactions` | BubbleReactions |
| .Message action button | `MessageAction` | `icon`, `accessibleLabel` |

## Khác bảng mapping

- Bảng mapping cũ ghi `MessageGroup`, `MessageAvatar`, `MessageContent`, `MessageHeader`, `MessageFooter`. Message group thuộc chat kiểu bong bóng nên là `BubbleGroup`; các phần còn lại chỉ có một chỗ đặt nên thành prop cho gọn.

## So lại với shadcn (26/12/2026, Claude tự duyệt theo A13)

Nguồn: `apps/v4/registry/bases/base/ui` của shadcn (không đổi từ 25/11/2026). shadcn có Message từ tháng 6/2026, bản ghi trước đây nói không có là sai.

- Hai bên trùng tên nhưng khác vai: shadcn Message là hàng sắp chỗ (avatar, đầu, chân) bọc quanh Bubble; Healing Message là tin dạng dòng có khung riêng theo Figma.
- Ghép tương ứng: chat bong bóng là `BubbleGroup` cộng `Bubble`; trò chuyện với trợ lý là Assistant message.

## Khi bị khoá (26/12/2026, Claude tự duyệt theo A13)

- `MessageAction` nhận `disabled`: mờ 50%, trỏ hay nhấn vào không đổi màu. Figma không vẽ trạng thái này: theo luật "disabled mờ 50% cả component" của Readme.

## Đọc theo ngôn ngữ của tin (27/12/2026, Claude tự duyệt theo A13)

- Câu trong tin, câu trích, tên người gửi, tiêu đề và mô tả của thẻ liên kết mang `dir="auto"`: trình duyệt chọn chiều theo chữ cái đầu. Khung, nút, giờ gửi theo trang. Dùng chung cho Bubble và Assistant message.
- Khác shadcn: shadcn để tin theo chiều của trang. Lý do: trong một cuộc trò chuyện mỗi người viết một thứ tiếng, Apple khuyên canh đoạn văn theo ngôn ngữ của nó, không theo giao diện; GitHub đặt `dir="auto"` ở từng đoạn Markdown.
- Chỉ chữ truyền thẳng được bọc. Phần tử của nơi dùng (đoạn Markdown) thì nơi dùng tự đặt, cách làm ở `/docs/rtl#own`.
- Tin không có chữ cái nào ("+84 912…") thì đọc từ trái sang phải và đứng ở bên trái khung.

## In ra giấy (29/12/2026, Claude tự duyệt theo A13)

- Ảnh, video trong tin là một khối; chữ của bong bóng dài thì chia được. Quy tắc chung: ui-rules B27.

## Đoạn văn, liên kết trong ô chữ (29/12/2026, Claude tự duyệt theo A13)

- Vài đoạn văn trong một tin (Message, Bubble, Assistant message) cách nhau 16 px, bằng cỡ chữ; trước là 6, 4, 8 px, chỉ là khe giữa chữ, ảnh và thẻ. Thẻ `a` trần có gạch chân. shadcn không có luật cho đoạn văn ở hai component này, nơi dùng tự đặt. Quy tắc chung: ui-rules B29.
