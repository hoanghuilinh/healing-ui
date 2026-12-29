# List: ánh xạ Figma, shadcn và code

Đọc [List item 15672:121](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=15672-121) (`size` sm · md, `lines` one · two, `selected`, `state` default · hover · focused · active · disabled; `showLeading` + slot leading, `showValue` + value, `showActions` + slot actions, `showTrailing` + trailing; title, description) và shadcn Item bản Base UI ngày 17/12/2026. Claude tự duyệt theo A13.

## Đo từ Figma

- sm: cao 40 (hai dòng 50), padding 6 10, khoảng cách 10, bo 8; tiêu đề Text sm Medium, mô tả Text xs, icon đầu 16.
- md: cao 48 (hai dòng 62), padding 8 10; tiêu đề Text md Medium, mô tả Text sm, icon đầu 20.
- Tiêu đề text-primary, mô tả text-tertiary cách 2; giá trị Text sm (md) Regular text-tertiary; chevron cuối 20; icon fg-quaternary.
- hover bg-primary_hover, active bg-primary_pressed, focused focus-ring. selected: bg-selected, tiêu đề Semibold text-brand-secondary, icon fg-tertiary. disabled: chữ text-disabled, icon fg-disabled.
- Hành động: 2 Icon button tertiary (2xs ở sm, xs ở md), khoảng cách 4.

## Ánh xạ

| Figma | shadcn | Code | Ghi chú |
|---|---|---|---|
| (khung chứa) | `ItemGroup` | `List` `size` | ul role list. |
| List item | `Item` | `ListItem` `render`, `selected`, `disabled` | li bao ngoài; dòng là div, a hoặc button. |
| size | `size` default · sm · xs | `size` sm · md (ở List) | Một danh sách một cỡ. |
| lines | (không) | có hay không `ListItemDescription` | |
| showLeading + leading | `ItemMedia` | `ListItemMedia` | |
| title, description | `ItemTitle`, `ItemDescription` | `ListItemTitle`, `ListItemDescription` | Bọc trong `ListItemContent`. |
| showValue + value | (không) | `ListItemValue` | Phần con mới. |
| showActions, showTrailing | `ItemActions` | `ListItemActions` | Chung một phần con. |
| state hover, focused, active | (CSS) | CSS, chỉ dòng có render | |

## Khác (có lý do)

- Tên List thay Item (luật tên 2: M3, Ant, HIG gọi List; "Item" quá chung khi tìm).
- Không có variant outline, muted của shadcn Item: Figma đặt List item trong Card.
- Content label (17187:320) là component riêng ([bảng](content-label.md)); Cell (iOS) là `List size="cell"`.

## Lên Stable (17/12/2026)

Claude tự duyệt theo A13. Trang so Figma và code 5 hàng (one, two × sm, md, mỗi hàng 6 trạng thái; showValue, showActions): https://claude.ai/artifact/DZf8jGkDcgvtz7z4L5k5pt

- Không đổi code: khớp cao, padding, khe, icon, màu từng trạng thái. Lệch còn lại: ô cờ placeholder vẽ lại bằng CSS ở trang duyệt, khử răng cưa chữ.

## Cell và Cell group (18/12/2026)

Claude tự duyệt theo A13. Figma Cell 15679:93, Cell group 16572:198598 gộp vào List (luật A1b: cùng vai trò list, chỉ khác hình thức).

| Figma | Code | Ghi chú |
|---|---|---|
| Cell | `<List size="cell">` + `ListItem` | Dòng 44 (một dòng), 62 (hai dòng); lề 12, khe 10; padding dọc ở ListItemContent nên ô icon 30 căn giữa dòng |
| leading (ô icon) | `ListItemMedia` | 30, bo 8, nền bg-brand-solid (đổi màu bằng className), icon 18 trắng; disabled nền bg-disabled |
| title, description, value, chevron | `ListItemTitle` (Regular), `ListItemDescription`, `ListItemValue`, `ListItemActions` | |
| divider | `::after` của dòng | border-secondary, bắt đầu sau ô icon (52) hoặc từ lề 12; dòng cuối không kẻ |
| state active | `active:bg-primary_pressed` | Không hover (giao diện chạm) |
| Cell group: showTitle, showFooter | `ListGroup title footer` | Text sm Medium và Text xs text-tertiary, lùi 12, khe 6; nối aria-labelledby, aria-describedby cho List |
| Cell swipe actions | `ListItem leadingActions trailingActions` + `ListSwipeAction` | Xem mục dưới |

## Cell swipe actions (18/12/2026)

Claude tự duyệt theo A13. Figma Cell swipe actions 17019:197, nút .Swipe action 17019:145.

| Figma | Code | Ghi chú |
|---|---|---|
| Nút rộng 72, cao bằng dòng, icon 18, nhãn Text xs Medium | `ListSwipeAction icon label` | Nút thật (button), tên đọc là nhãn |
| tone gray, brand, danger | `tone` | gray bg-secondary_solid, brand bg-brand-solid, danger bg-error-solid |
| Vuốt phải lộ nút trái, vuốt trái lộ nút phải | `leadingActions`, `trailingActions` | Pointer events: ngưỡng 8px, kéo dọc thì nhường cuộn trang; thả quá nửa thì mở hết, không thì đóng |
| (không có) | Bàn phím | Nút nằm trong DOM sau dòng: Tab vào thì dòng tự mở phía đó, Esc hoặc rời dòng thì đóng. Bấm dòng đang mở thì đóng, không mở liên kết |
| (không có) | `prefers-reduced-motion` | Tắt hiệu ứng trượt khi thả |

Đề xuất Figma (chưa sửa): thêm ghi chú hành vi bàn phím vào description Cell swipe actions (đã ghi ở dòng Code).

## Viền focus (23/12/2026)

Dòng đang focus nổi lên trên (`relative z-10`): nền của dòng kế dưới không che cạnh dưới của vòng. Dòng kiểu cell nằm trong khung bo góc nên vòng vẽ phía trong, bo theo khung ở dòng đầu, dòng cuối. Nút vuốt nền đậm: vòng trong theo màu chữ.

## Khi bị khoá (26/12/2026, Claude tự duyệt theo A13)

- Nút vuốt (`ListSwipeAction`) khoá: mờ 50%. Figma không vẽ trạng thái này: theo luật "disabled mờ 50% cả component" của Readme.

## In ra giấy (29/12/2026, Claude tự duyệt theo A13)

- Khung là `print:overflow-clip` thay cho `overflow-hidden`: khung `flex` có `overflow: hidden` dài hơn một tờ bị Firefox cắt ngang dòng chữ. Góc bo giữ nguyên.
- Mỗi mục là một khối, không bị chia đôi giữa hai tờ.
