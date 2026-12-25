# App bar: bảng ánh xạ prop

Figma Navigation bar 14391:111 (iOS, 50 biến thể) và Top app bar 16516:663 (Android, 8) gộp thành `AppBar` (luật A1b: cùng vai trò thanh đầu màn hình, chỉ khác hình thức). Code `registry/healing/ui/app-bar.tsx`. Claude tự duyệt theo A13 (18/12/2026). shadcn không có; tham khảo HIG Navigation bar, M3 Top app bar.

| Figma | Code | Ghi chú |
|---|---|---|
| Navigation bar | `platform="ios"` | Thanh 56 (đệm 6 16, khe 8); hai bên nút chia đều phần còn lại nên tiêu đề giữa màn (Figma để mỗi cột tối thiểu 96; code không giữ số này vì tiêu đề dài bị cắt trong khi hai bên còn trống); nút IconButton lg 44 |
| style default | `variant="default"` | Tiêu đề Text md Semibold |
| style title-2-line | `variant="default"` + `subtitle` | Tiêu đề Text sm Semibold, phụ đề Text xs Medium |
| style large-title | `variant="large-title"` | Hàng nút 44, khe 6, tiêu đề Display xs Bold, phụ đề Text sm Medium text-secondary, đệm dưới 16 |
| style inline-large | `variant="inline-large"` | Tiêu đề Display xs Bold cùng hàng nút |
| style no-function | không cần | Chỉ có Status bar (khung máy) |
| hasModal | `modal` | Đệm 12 quanh hàng nút (thanh 68), large-title đệm 16 (134); đặt trong Drawer type sheet, detent large. Xem mục 24/12/2026 |
| material none, solid, secondary, glass, fade, overlay | `material` | glass alpha-white-80 + backdrop-blur-lg; fade bg-primary tới 60% rồi bg-primary-fade-end + blur; overlay bg-overlay-control tới 80% rồi alpha-black-0, chữ trắng |
| showDivider | `divider` | border-b border-secondary |
| leading, trailing, titleActions, accessory | cùng tên | accessory lề 16, dưới 8 |
| showStatusBar | không vẽ | Khung máy |
| Top app bar | `platform="android"` | Thanh 64 (đệm ngang 8, khe 4); nút IconButton md 40 |
| style small, center-aligned | `variant` | Tiêu đề Text xl Medium; center-aligned căn giữa |
| style medium, large | `variant` | Vùng tiêu đề 48 (Display xs Medium, đệm dưới 20) hoặc 88 (Display sm Medium, đệm dưới 24) |
| scrolled=true | `material="secondary"` | Nền bg-secondary (surface container M3) |

Nút theo nền (Figma P876): none, solid, secondary dùng IconButton tertiary; glass, fade dùng glass; overlay dùng overlay-ghost. Nơi dùng truyền nút vào leading, trailing.

## Thanh trên thẻ modal (24/12/2026, Claude tự duyệt theo A13)

Figma hasModal=true (20 biến thể): thanh trạng thái 56 trên nền đen, dải 343 × 10 bg-tertiary_hover là trang phía sau đang thu nhỏ, rồi thẻ bo trên 16 nền bg-primary có thanh đệm 12 16 12 16 (large-title 16 cả bốn phía) và kẻ dưới.

- Thẻ bo trên 16, nền và cách mở là việc của `Drawer type="sheet" detent="large"`; AppBar chỉ lo thanh. `modal` đổi đệm và đổi thẻ `header` thành `div`: header đứng ngoài main là vùng banner của cả trang, trong hộp thoại thì sai nghĩa.
- `titleAs` nhận cả component: `titleAs={DrawerTitle}` để tiêu đề của thanh đặt tên cho hộp thoại (aria-labelledby), không phải viết tên hai lần.
- Không vẽ dải trang phía sau và nền đen: đó là cách iOS dựng cửa sổ (thu nhỏ cả trang), làm trên web phải biến đổi khung trang của nơi dùng; lớp phủ mờ của Drawer đã nói cùng ý.
