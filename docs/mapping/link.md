# Link: bảng ánh xạ (A11 bước 1 đến 3)

Đọc [Link 15668:268](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=15668-268) ngày 16/12/2026 (36 biến thể). Thuộc tính Figma: `size` xs · sm · md, `hierarchy` color · gray · white, `state` default · hover · focused · disabled; `label`, `showIconLeading` + `iconLeading`, `showIconTrailing` + `iconTrailing`, `isButton`.

**Trạng thái: Stable (16/12/2026, Claude tự duyệt theo A13 trang so Figma và code 5 hàng https://claude.ai/artifact/Kkz62iZFRBo11H2bD9Bb6Z; lệch còn lại: chữ hẹp hơn khoảng 1 px); code từ 16/12/2026, `registry/healing/ui/link.tsx`, trang `/docs/components/link`.** Claude tự duyệt theo A13 (Linh xem lại sau): trang so sánh 10 mục https://claude.ai/artifact/1R4919pXXor6CFwoS16Mbd.

Nguồn: shadcn không có Link (dùng thẻ a có class hoặc `Button variant="link"`); APG Link; Base UI `useRender` cho prop `render` (Next Link).

## Số đo Figma

| Size | Chữ | Icon | Cách icon |
|---|---|---|---|
| xs | Text xs Semibold 12/16 | 16 | spacing-xs 4 |
| sm | Text sm Semibold 14/20 | 20 | spacing-xs 4 |
| md | Text md Semibold 16/24 | 20 | spacing-sm 6 |

Màu chữ: color text-brand-secondary (hover text-brand-secondary_hover); gray text-tertiary (hover text-tertiary_hover); white text-white (hover giữ). Khoá: text-disabled; white mờ 50%. Focus: focus-ring-shadow-xs, white focus-ring-inverse; bo radius-xs. Gạch chân luôn, skip-ink tắt.

## Quyết định (Claude tự duyệt theo A13)

| # | Mục | shadcn | Figma | Đề xuất |
|---|---|---|---|---|
| 1 | Tên | không có | Link | `Link` (APG Link, bảng mapping). |
| 2 | Thẻ | thẻ a tự viết | isButton true/false | Có `href` (hoặc `render`) là thẻ a; không có là `button type="button"` giữ hình Link. Giống Badge group; không cần prop isButton. |
| 3 | Size | không có | xs · sm · md, mặc định xs | Giữ 3 size; mặc định **sm** vì Figma đặt mặc định là cỡ nhỏ nhất khi kéo từ Assets, còn chữ thân bài phổ biến là Text sm. |
| 4 | Hierarchy | Button link một màu | color · gray · white | Giữ tên `hierarchy` như Button. |
| 5 | Trạng thái | | state | Hover, focus là trạng thái thật; focus chỉ khi dùng phím; khoá bằng `disabled`. |
| 6 | Khoá thẻ a | | disabled | Bỏ href, `role="link"`, `aria-disabled`; button thì `disabled`. Đang đứng ở đó bằng bàn phím thì giữ focus tới khi đi chỗ khác (26/12/2026). |
| 7 | Icon | | showIcon + iconLeading, iconTrailing | `iconLeading`, `iconTrailing` (ReactNode) như Button, aria-hidden. Màu (sửa 30/12/2026): color `fg-brand-secondary`, bằng màu chữ; gray `fg-quaternary`, hover `fg-quaternary_hover`; white theo chữ; khoá theo chữ. |
| 8 | Mở tab mới | | A11y ghi "(opens in a new tab)" | `target="_blank"` tự thêm `rel="noopener noreferrer"` và chữ đọc ẩn; đổi bằng `newTabLabel`. |
| 9 | Next Link | Button render | | `render={<NextLink href />}`. |
| 10 | Gạch chân | chỉ khi hover | luôn | Luôn gạch chân như Figma. |

## Prop

| Figma | Code |
|---|---|
| `size` | `size` (mặc định sm) |
| `hierarchy` | `hierarchy` |
| `state` hover, focused | trạng thái thật |
| `state` disabled | `disabled` |
| `label` | `children` |
| `showIconLeading`, `iconLeading` | `iconLeading` |
| `showIconTrailing`, `iconTrailing` | `iconTrailing` |
| `isButton` | không có `href` |
