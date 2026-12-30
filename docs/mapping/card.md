# Card: ánh xạ Figma, shadcn và code

Đọc [Card 16463:944](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=16463-944) (`style` outline · elevated · filled · plain · tinted · brand, `size` xs · sm · md · lg, `selected`, `state` default · hover · focused; `showHeader`, `showFooter`, `showCornerAction`, slot content), [Card header 1211:169](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1211-169) (`breakpoint`, `avatar`; title, description, badge, actions, divider) và shadcn Card bản Base UI ngày 16/12/2026. Claude tự duyệt theo A13.

## Đo từ Figma

- Thân: padding 12, 16, 20, 24 và khoảng cách bằng padding; bo radius-lg, xl, 2xl, 3xl (10, 12, 16, 20).
- Header và footer: padding ngang bằng thân, dọc ít hơn 4 (8, 12, 16, 20). Header: tiêu đề Text md Semibold text-primary, mô tả Text sm Regular text-tertiary cách 2, khoảng cách với hành động 16, đường kẻ dưới border-secondary. Footer: căn phải, khoảng cách 8 (xs) hoặc 12, đường kẻ trên.
- outline: viền border-secondary nền bg-primary, hover viền border-primary_hover. elevated: thêm shadow-sm, hover shadow-md, focus focus-ring-shadow-sm. filled: bg-secondary, hover _hover. plain: bg-primary, hover shadow-sm. tinted: bg-brand-primary, hover bg-brand-secondary. brand: bg-brand-solid, chữ on-brand-solid, không selected.
- selected: viền border-brand 2 px; filled, plain chuyển nền bg-primary.

## Ánh xạ

| Figma | shadcn | Code | Ghi chú |
|---|---|---|---|
| style | (không) | `variant` | style là prop của React. |
| size | `size` default · sm | `size` xs · sm · md · lg | Code mặc định md. |
| selected | (không) | `selected` | |
| state hover, focused | (không) | `interactive` | Chỉ thẻ bấm được. |
| Card header | `CardHeader` | `CardHeader` `divider`, `CardHeading`, `CardTitle`, `CardDescription`, `CardAction` | |
| slot content | `CardContent` | `CardContent` | |
| Footer | `CardFooter` | `CardFooter` | |

## Khác (có lý do)

- CardHeading bọc tiêu đề và mô tả: hành động luôn ở góc phải, tiêu đề dài tự xuống dòng (shadcn dùng grid với CardAction).
- Card bấm được: liên kết trong CardTitle phủ cả thẻ bằng after:absolute; CardAction, CardFooter nổi trên (z-10) nên vẫn bấm riêng được.
- Card header breakpoint không thành prop: `CardAction wrap` tự xuống dòng riêng dưới tablet (768 px), menu vẫn cạnh tiêu đề như bản mobile; nhóm nút trong đó dài hơn thẻ thì xuống dòng tiếp (28/12/2026). avatar=true là `CardHeaderMedia` bọc Avatar và CardHeading (cách 8). showCornerAction là `CardCornerAction`, cách mép ngoài bằng padding dọc của header.
- selected: viền 2 px vẽ đè bằng ::after (stroke Figma không chiếm chỗ), thẻ không đổi cỡ khi chọn.

## Lên Stable (17/12/2026)

Trang so Figma và code (style, size, selected, footer và menu góc): https://claude.ai/artifact/GaGnsQWBJsH1zURP9JMaG6. Đã sửa: viền chọn vẽ đè, kẻ header và footer của brand màu bg-brand-solid_hover; thêm CardHeaderMedia, CardAction wrap, CardCornerAction. Lệch còn lại: khử răng cưa chữ dưới 1 px. Claude tự duyệt theo A13.

## In ra giấy (29/12/2026, Claude tự duyệt theo A13)

Card có bảng bên trong thì rộng theo bảng trên giấy, nếu không cột cuối bị khung `overflow-hidden` cắt. Thẻ là một khối (`print:break-inside-avoid`), thẻ chứa bảng thì chia được. Lý do: thẻ nằm trong lưới hay hàng `flex` mà bị mép tờ cắt ngang thì Chrome có thể in thiếu dòng cuối, có khi chỉ in khung trống. Thẻ cao hơn một tờ vẫn được chia.
- Khung là `print:overflow-clip` thay cho `overflow-hidden`: khung `flex` có `overflow: hidden` dài hơn một tờ bị Firefox cắt ngang dòng chữ. Góc bo giữ nguyên.

## Đoạn văn, liên kết trong ô chữ (29/12/2026, Claude tự duyệt theo A13)

- `CardDescription` là `div` (trước là `p`), như shadcn: chứa được đoạn văn, danh sách. Các đoạn cách nhau một cỡ chữ, thẻ `a` trần có gạch chân. Kiểu TypeScript không đổi với nơi dùng. Quy tắc chung: ui-rules B29.

## Màu icon (30/12/2026, Claude tự duyệt theo A13)

- Thẻ brand: chỉ nút `hierarchy="tertiary"` trong `CardAction`, `CardCornerAction` đổi sang icon trắng (nền khi rê, focus `bg-overlay-ghost_hover`, vòng focus đảo màu). Trước đó mọi icon trong thẻ thành trắng: dấu của Badge nền trắng, icon của nút phụ không nhìn thấy, nút ⋮ rê vào thì icon trắng trên nền xám nhạt.
- Footer của thẻ brand theo Figma: nút phụ `hierarchy="overlay"`, nút chính `hierarchy="secondary"`. Nút khác tự đặt trên nền brand: `overlay-ghost`.
- Nhận ra nút bằng `data-hierarchy` ở Button, Icon button (thuộc tính mới, thêm không phá).
