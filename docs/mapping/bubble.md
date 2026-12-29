# Bubble: bảng ánh xạ Figma, code

Đọc [Bubble 18388:4346](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=18388-4346) (type 3 × sent 2 × position 4) và [Reaction button 1244:298](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1244-298). Không dựa trên Base UI: chỉ là khung trình bày, nút cảm xúc là button thường có aria-pressed.

**Trạng thái: Stable** (Claude tự duyệt theo A13, 17/12/2026). Figma CS-131. Trang so Figma và code: https://claude.ai/artifact/W6GDLi5ycAswBoWb3jHk3Y (sửa giờ canh phải; ba chấm, chữ, góc khớp).

## Đo từ Figma

- Bo radius-3xl (20). Góc phía người gửi thu về radius-xs theo vị trí: first góc dưới, middle cả hai góc, last góc trên.
- text: đệm 12 ngang, 8 dọc; chữ Text md. Nhận: bg-secondary, text-primary. Gửi: bg-brand-solid, text-on-brand-solid.
- Giờ: Text xs, text-tertiary (nhận) hoặc text-primary_on-brand (gửi).
- typing: ba chấm 8 px fg-quaternary, đệm 12 ngang, 16 dọc.
- Rộng tối đa 304 (mobile), 480 (desktop). Các bong bóng liên tiếp cách nhau 2.
- Reaction button: cao 24, đệm 8 ngang, bo full, viền 1 px, chữ Text sm Medium. Chưa chọn: bg-secondary, border-secondary, text-secondary. Đã chọn: bg-brand-primary, border-brand, text-brand-secondary.

## Ánh xạ

| Figma | Code | Ghi chú |
|---|---|---|
| Bubble | `Bubble` | |
| `type` text · media · typing | `type?:` như Figma, mặc định text | typing có role status, tên "Typing" |
| `sent` | `sent?: boolean` | Trong `BubbleGroup` lấy theo nhóm |
| `position` single · first · middle · last | `position?:` như Figma | `BubbleGroup` tự tính theo thứ tự con |
| Message group 18390:4214 | `BubbleGroup` | `sent`; showName là `name`, showAvatar là `avatar`, showStatus và showReadReceipts là `status` (chữ kèm AvatarGroup compact). Khe 4 giữa tên, chuỗi, trạng thái; avatar cách 8; tên và trạng thái thụt 32 khi có avatar |
| Reaction button | `BubbleReaction` | `selected` (aria-pressed), `count`, `accessibleLabel` |
| (hàng cảm xúc) | `BubbleReactions` | Đè mép dưới 8 px qua prop `reactions` |
| Reaction picker | `BubbleReactionPicker` | role toolbar; `onAddReaction` bật nút + (showAddButton) |
| .Reaction picker item `state` | `BubbleReactionPickerItem` | `selected` (aria-pressed); hover, focused là trạng thái thật |

## Khác shadcn và bảng mapping

- Bảng mapping cũ ghi `BubbleContent`; bỏ vì nội dung là children, thêm phần con không giúp gì.
- Reaction button không tách file riêng: chỉ dùng trong Bubble, đặt tên `BubbleReaction` cho dễ tìm.
- Reaction picker (18387:3930) là `BubbleReactionPicker` (Base UI Toolbar): đo cao 48, đệm 4, khe 2, ô 40, icon 24, rộng 300 với 6 ô và nút +. Vị trí nổi do nơi dùng quyết (Popover, Mobile context menu). Stable, trang so https://claude.ai/artifact/1PjZMJzW3S9GFVKrxUcQZ6.

## So lại với shadcn (26/12/2026, Claude tự duyệt theo A13)

Nguồn: `apps/v4/registry/bases/base/ui` của shadcn (không đổi từ 25/11/2026). shadcn có Bubble từ tháng 6/2026, bản ghi trước đây nói không có là sai.

- Màu theo người gửi (`sent`), không có 7 variant như shadcn: Figma chỉ vẽ hai màu.
- `BubbleGroup` lo tên, avatar, trạng thái, góc bo theo vị trí; shadcn để tên và avatar cho Message.
- Thêm so với shadcn: `BubbleReaction` có số đếm và `aria-pressed`, `BubbleReactionPicker`, `type="typing"`, `type="media"`.

## Khi bị khoá (26/12/2026, Claude tự duyệt theo A13)

- `BubbleReaction` và ô của `BubbleReactionPicker` nhận `disabled`: mờ 50%, trỏ hay nhấn vào không đổi màu. Figma không vẽ trạng thái này: theo luật "disabled mờ 50% cả component" của Readme.

## Đọc theo ngôn ngữ của tin (27/12/2026, Claude tự duyệt theo A13)

- Câu trong tin mang `dir="auto"`, lý do và giới hạn ở `message.md`. Tên người gửi của `BubbleGroup` cũng vậy.

## In ra giấy (29/12/2026, Claude tự duyệt theo A13)

- Khung là `print:overflow-clip` thay cho `overflow-hidden`: khung `flex` có `overflow: hidden` dài hơn một tờ bị Firefox cắt ngang dòng chữ. Góc bo giữ nguyên.

## Đoạn văn, liên kết trong ô chữ (29/12/2026, Claude tự duyệt theo A13)

- Như Message: xem `message.md`.
