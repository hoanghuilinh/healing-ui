# Tag: ánh xạ Figma, shadcn và code

Đọc [Tag 3307:417515](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=3307-417515) (`size` sm · md · lg, `icon` none · dot · avatar · icon, `action` none · x-close · count, trạng thái) và [Tag group 18599:28802](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=18599-28802). shadcn không có Tag (gần nhất là Badge và chip của Combobox multiple). Claude tự duyệt theo A13.

## Đo từ Figma

- Cao sm 20, md 24, lg 28; bo radius-sm, md, lg; chữ xs (sm) và sm (md, lg) Medium text-secondary; viền border-primary, nền bg-primary.
- Lề trái sm 6, md 8, lg 10; lề phải bằng lề trái, còn 2 (sm) hoặc 4 (md, lg) khi có nút X hoặc số.
- Có avatar: lề trái 2, 4, 6 (bằng lề trên). Icon 12 (sm), 16 (md, lg). Chấm màu 6.
- Nút X 12, 14, 14 bên trong ô bấm; số đếm là ô bg-secondary bo xs.

## Ánh xạ

| Figma | shadcn | Code | Ghi chú |
|---|---|---|---|
| Tag | (không có) | `Tag` | Tên theo bảng mapping (Ant Design, Atlassian gọi Tag). |
| size | (không) | `size` sm · md · lg | |
| icon dot · avatar · icon | (không) | `dot`, `avatar`, `icon` | Slot, truyền phần tử. |
| action x-close | (không) | `onRemove`, `removeLabel` | Có hàm thì hiện nút X; phím Delete, Backspace cũng xoá. |
| action count | (không) | `count` | |
| state disabled | (không) | `disabled` (aria-disabled) | Khoá cả nút X. |
| (không) | (không) | `invalid` | Thêm cho Tag input (email sai, trùng); đề xuất bổ sung Figma. |
| Tag group | (không) | `TagGroup layout` wrap · scroll | ul role=list; scroll có tabIndex để cuộn bằng phím. |

## Khác (có lý do)

- Xoá bằng bàn phím thì focus tự sang thẻ kế tiếp (nền chung của các nút, 26/12/2026); Tag không tự quản danh sách.
- Thẻ chọn được (checkbox trong Figma) là component `Chip` (docs/mapping/chip.md) vì vai trò ARIA khác.

## Lên Stable (17/12/2026)

Claude tự duyệt theo A13. Trang so Figma và code (4 hàng, 57 mẫu): https://claude.ai/artifact/Cx12zgi4iie4mo3XwLMXM3
- Sửa: icon cảnh báo invalid ở lg từ 12 thành 16 theo Figma (circle-warning-outline 16); sm, md giữ 12. Có test.
- Giữ có lý do: Figma state=hover đổi nền cả thẻ; code chỉ đổi nền khi trỏ vào nút X (phần bấm được duy nhất), tránh gợi ý cả thẻ bấm được.
- Lệch nhỏ: chữ rộng hơn 0 đến 1px (khử răng cưa); cờ và avatar là ảnh mẫu. Chấm 6 px nằm trong khung 8 px như `.Dot` (từ 30/12/2026).

## Khi bị khoá (26/12/2026, Claude tự duyệt theo A13)

- Thẻ khoá: nút X giữ nguyên màu khi trỏ vào.

## In ra giấy (29/12/2026, Claude tự duyệt theo A13)

Hàng thẻ cuộn ngang xuống dòng trên giấy, hiện đủ thẻ.

## Màu icon (30/12/2026, Claude tự duyệt theo A13)

Đọc lại Figma kèm các ô icon đang ẩn, sửa code cho khớp. Bảng chung: ui-rules B31.

- invalid: nút X `fg-error-secondary` như icon cảnh báo, trỏ vào giữ nguyên.

## Đệm trong (30/12/2026, Claude tự duyệt theo A13)

- Figma không tính viền vào bố cục (`strokesIncludedInLayout` tắt), CSS thì có: đệm trong mã trừ đi 1 px của viền, nên chữ, icon đứng đúng chỗ. Trước đây mỗi bên thừa 1 px, thẻ rộng hơn Figma 2 px.
- Chip trong Combobox (`multiple`) dùng cùng số.
