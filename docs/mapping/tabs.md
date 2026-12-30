# Tabs: ánh xạ Figma, shadcn và code

Đọc [Tabs 1118:69893](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1118-69893) (96 biến thể: `type` 8, `size` sm · md · lg, `fullWidth`, `breakpoint`; slot `items`, `showScrollButtons`), [Tabs (vertical) 1397:9880](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1397-9880) (36: `type` 6, `size`, `breakpoint`), [Tab 43:2412](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=43-2412) (378: `selected`, `size`, `type` 10, `iconOnly`, `state`; `showBadge`, `showIcon`, `icon`, `label`), [Tab divider 18257:18433](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=18257-18433) và shadcn Tabs bản Base UI ngày 16/12/2026. Claude tự duyệt theo A13.

## Đo từ Figma

- Hàng tab ngang Fill hết khung. pill-*, track-compact: cách 4 (track-compact 2); line và họ line-filled: cách 12, đường kẻ dưới 1 px border-secondary. track: rãnh padding 4, cách 4, bo 10, nền bg-secondary_alt, viền border-secondary; track-compact: rãnh không padding, bo 8.
- Tab khung (pill, track): cao 32, 36, 40; padding 6 / 8 (sm), 8 / 10 (md, lg) và 2 quanh chữ; bo 6 (track-compact 8). Chữ Text sm (lg: Text md) Medium text-quaternary; chọn Semibold. Icon 16 (lg: 20) fg-quaternary.
- pill-brand: chọn và hover nền bg-brand-primary_alt, chữ text-brand-secondary. pill-gray: chọn bg-tertiary, text-secondary; hover bg-primary_hover. track: chọn bg-primary_alt, viền border-secondary, shadow-sm. track-compact: chọn bg-primary_alt, viền border-primary, shadow-xs.
- line: gạch dưới 2 px fg-brand-primary khi chọn, border-primary khi hover; padding trên 4, dưới 8 (sm) hoặc 12.
- line-filled-brand, line-filled-gray, line-outline: khung trong như pill (32, 36, 40) + 8 tới gạch (cao 40, 44, 48). brand: chọn nền bg-brand-primary_alt, gạch fg-brand-primary; hover nền bg-primary_hover. gray: chọn nền bg-secondary viền border-secondary, gạch fg-primary; hover viền. outline: chọn nền bg-primary viền border-secondary, gạch fg-primary; hover nền bg-primary_hover.
- Dọc: line-vertical gạch trái 2 px, cao 20, 24, 32, các tab cách 8, không có đường kẻ chạy suốt. Badge: viên tròn utility-neutral 50/700 viền 200 (chọn: brand); pill-gray, track: ô bg-primary bo 6.
- Tab divider: vạch cao 16, 20, 24, aria-hidden.
- A11y Figma: tablist; tab aria-selected, aria-controls; mũi tên, Home, End; roving tabindex; tabpanel.

## Ánh xạ

| Figma | shadcn | Code | Ghi chú |
|---|---|---|---|
| Tabs, Tabs (vertical) | `Tabs`, `TabsList` | `Tabs` (orientation), `TabsList` | Hai set là một component (FIGMA_FEEDBACK #12). |
| type | `TabsList variant` default · line | `TabsList type` 8 kiểu | Dọc: line-vertical là line, line-filled-vertical là line-filled-brand. |
| size | (không) | `TabsList size` | Mặc định sm như Figma. |
| fullWidth | (không) | `TabsList fullWidth` | |
| Tab | `TabsTrigger` | `TabsTrigger` | |
| selected | value | value của `Tabs` | |
| iconOnly | (không) | `iconOnly` + aria-label | |
| showIcon, icon | icon con | icon con | |
| showBadge | (không) | `TabsBadge` | |
| Tab divider | (không) | `TabsSeparator` | |
| (panel) | `TabsContent` | `TabsContent` | |
| breakpoint mobile | (không) | `TabsSelect` (items, size) | Dưới 768 px hàng tab ẩn, Select hiện; đổi ô là bấm đúng TabsTrigger nên Base UI vẫn giữ trạng thái. |
| showScrollButtons | (không) | `scrollButtons` ở TabsList | Nút Button utility xs tertiary, chỉ hiện khi tràn, tắt ở hai đầu, không nhận Tab (bàn phím dùng mũi tên). track, track-compact: nút nằm trong rãnh. |

## Khác (có lý do)

- type, size đặt ở TabsList (Figma đặt ở set Tabs là hàng tab), không ở Tabs, vì Tabs còn bao panel.
- Hàng ngang dài hơn khung luôn cuộn ngang trong hàng (không cần `scrollButtons`), tab đang chọn tự cuộn vào khung. Lúc đó vòng focus là viền 2 px vẽ phía trong tab (track vẫn dùng vòng ngoài vì rãnh có đệm 4); hàng vừa khung thì vòng ngoài như Figma. Trước 22/12/2026 hàng dài làm cả trang cuộn ngang ở điện thoại.
- Nút cuộn ở phía đã hết: code tắt (disabled), Figma ghi là ẩn. Ẩn thì cả hàng tab xê dịch 36 px ngay dưới con trỏ đang bấm.
- Mobile Select: dev đặt `TabsSelect` với danh sách tab (không tự sinh từ con, vì chữ tab có thể kèm icon, số đếm). Claude chốt theo A13.

## Lên Stable (17/12/2026)

Trang so Figma và code: ngang 15 hàng https://claude.ai/artifact/7nzPJdqsTNxd4dSB8X36zv, dọc 3 hàng https://claude.ai/artifact/WMNMBFUxxh1fhyF49sAbM9. Sửa code: track, track-compact viền phía trong (inset-ring, trước cao hơn 2 px); line-filled sm đệm ngoài 4; line-filled dọc đệm phải và khung trong theo Figma (sm cao 28); đường kẻ dưới họ line vẽ bằng bóng trong để hàng cuộn được. Thêm `TabsSelect` (mobile) và `scrollButtons`. Sửa Figma CS-119: Tabs (vertical) line-filled-brand rộng cố định 74, 82 cắt chữ, nay 101, 109, 118; dòng Code ghi TabsSelect, scrollButtons. Lệch còn lại 1 đến 3 px do bề rộng chữ. Claude tự duyệt theo A13.

## Lên Stable (17/12/2026)

Tab (TabsTrigger) Stable, Claude tự duyệt theo A13. Trang so 8 kiểu × (chưa chọn, chọn, hover, focus, disabled, chỉ icon, sm, lg): https://claude.ai/artifact/Cx8acWpP3RTJ8hVFVQqnwi
- Sửa: tab chỉ icon vuông 36 (trước 40 vì đệm theo cỡ đè px-0), line chỉ icon đệm 10 (trước 4); disabled mờ 50% cả tab như Figma (trước đổi màu chữ text-disabled, gần như không khác); số đếm ở line-filled-gray, line-outline giữ xám khi chọn (trước đổi brand).
- Giữ có chủ đích: mỗi tab rộng hơn 1 px do chữ trình duyệt rộng hơn Figma.

## Lên Stable (17/12/2026)

Tab divider (TabsSeparator) Stable, Claude tự duyệt theo A13. Trang so 3 cỡ, lệch 0 điểm ảnh: https://claude.ai/artifact/X82wTBWL8bs7TAHrkMf451
- Sửa: vạch border-secondary (trước border-primary), khung rộng 9 (lề 4 hai bên) như Figma.

## Màu khi trỏ chuột (24/12/2026, Claude tự duyệt theo A13)

- Tab đang chọn giữ màu đã chọn khi trỏ vào, như biến thể current + hover của Figma. Trước đó class `hover:` thắng `data-active:` (dạng ngắn của shadcn không thêm độ ưu tiên) nên tab đang chọn mất nền chọn.
- Tab bị khoá không đổi màu khi trỏ vào, kể cả tab vừa chọn vừa khoá: `TabsTrigger` bỏ mọi class `hover:` khi `disabled` (hàm `withoutHover`), nơi dùng vẫn ghi đè được màu hover của tab thường.

## Hàng cuộn và tab dọc (25/12/2026, Claude tự duyệt theo A13)

- Nút cuộn không làm hàng tab cao thêm 4 px: gạch của tab đang chọn nằm đúng trên đường kẻ, hàng không nhảy khi nút hiện ra. Nút canh giữa theo chữ của tab. Figma cũng dính lỗi này ở `line` cỡ sm, md, đã sửa (CS-345).
- `track`, `track-compact` có nút cuộn: rãnh vẽ ở khung ngoài (`tabs-scroll`) để nút nằm trong rãnh như Figma, trước đó nút đứng ngoài rãnh. Hàng tab bên trong có đệm 4 bù bằng lề âm 4, vì khung cuộn cắt bóng và vòng focus của tab.
- Đi bằng phím mũi tên: tab đang focus luôn nằm trọn trong khung. Trước đó khung có `scroll-behavior: smooth`: Base UI cuộn rồi mới focus, trình duyệt thấy tab đã lộ hơn 32 px nên huỷ chuyển động, tab vẫn khuất (đo được tới 114 px). Nay chỉ cuộn êm khi bấm nút cuộn và khi đổi tab.
- Bấm nút cuộn mà phần còn lại ngắn hơn một khung thì cuộn tới hết, khỏi bấm thêm một lần để thấy vài px cuối.
- Tab dọc trong khung hẹp nhường ít nhất một phần ba khung cho nội dung, chữ tab có dấu ba chấm.

## Hướng chữ, chữ của kiểu line, tab ở cuối hàng (26/12/2026, Claude tự duyệt theo A13)

- Trang viết từ phải sang trái: hai nút cuộn đi đúng hướng, mũi tên quay đúng chiều. Trước đó bấm không cuộn, vì `scrollLeft` ở đó là số âm.
- Kiểu `line`: chữ xuống 1 px cho đúng Figma ở cả ba cỡ. Nét gạch dưới dày 2 px là một phần của tab, nên đệm dưới phải bớt đúng 2.
- Mở trang ở tab cuối: hai nút hiện sau khi đo và làm hàng hẹp lại, nên tab được cuộn vào khung thêm một lần lúc nút hiện. Trước đó tab bị khuất 72 px.
- Tương phản cao: hàng có nút cuộn chỉ kẻ một đường (khung ngoài). Nét của tab đang chọn vẫn dày hơn để nhận ra.

## In ra giấy (29/12/2026, Claude tự duyệt theo A13)

- Nội dung của tab ngang là `print:basis-auto`: Tabs là cột `flex` có con `flex-1`, thiếu lớp này thì ở mép tờ Chrome để phần đứng sau nằm đè lên dòng cuối. Tab đang ẩn không in, như trên màn hình.

## Màu icon (30/12/2026, Claude tự duyệt theo A13)

- Icon theo màu của kiểu tab, đậm lên khi rê, khi chọn.
- Icon của component khác đặt bên trong (Badge, Kbd, Checkbox, nút) giữ cỡ, màu của nó; icon có class màu riêng thì giữ màu đó (ui-rules B31).

## Icon đầu tab, viền tab dọc (30/12/2026, Claude tự duyệt theo A13)

- Tab ngang có icon đứng trước chữ: icon lùi ra phía mép 2 px so với chỗ chữ đứng (Figma: đệm ngoài bớt 2, phần chữ có đệm 2 riêng); icon cách chữ 6, riêng lg 8. Có Badge ở cuối thì đệm cuối vẫn như chữ.
- Tab dọc kiểu line: đệm trái đã gồm vạch 2 px (chữ cách mép 10 ở sm, 12 ở md và lg); tab dọc không có chỗ lùi 2 px.
- Mã nhận ra icon bằng con đầu tiên là phần tử (không phải chữ): `:first-child` của CSS bỏ qua chữ đứng trước, nên icon đứng sau chữ cũng bị tính.
