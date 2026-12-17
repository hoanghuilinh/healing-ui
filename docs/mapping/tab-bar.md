# Tab bar: bảng ánh xạ prop

Figma Tab bar 18223:509, Tab bar item 14707:1329. Code `registry/healing/ui/tab-bar.tsx`. Claude tự duyệt theo A13 (18/12/2026). shadcn không có; tham khảo HIG Tab bar, M3 Navigation bar.

| Figma | Code | Ghi chú |
|---|---|---|
| Tab bar platform ios, android | `TabBar platform` | iOS mục 50 nhãn 10 (Text xxs Medium, chọn Semibold); Android mục 80 nhãn 12 (Text xs Medium) |
| layout docked, floating | `layout` | docked: viền trên border-secondary, đệm 4 8 0 8, khe 8. floating: lề 12, trên 8, viên thuốc đệm 4 viền border-secondary, khe 10 với nút |
| material solid, glass | `material` | solid bg-primary (floating thêm shadow-lg); glass alpha-white-80 + backdrop-blur-lg |
| slot items | `children` (TabBarItem) | 3 đến 5 mục, chia đều |
| showAction | `action` | Fab md brand |
| .Sheet safe area | `pb-[env(safe-area-inset-bottom)]` | Không vẽ home indicator |
| Tab bar item style plain, filled, solid | `itemStyle` (TabBar hoặc từng mục) | Mặc định theo gợi ý Figma: docked iOS plain, còn lại filled |
| tone neutral, brand | `tone` | Chọn: icon fg-primary hoặc fg-brand-primary, chữ text-primary hoặc text-brand-secondary; filled nền bg-tertiary hoặc bg-brand-primary; solid nền bg-inverse-solid hoặc bg-brand-solid |
| selected | `selected` | aria-current="page" |
| label, icon | `label`, `icon` | icon 24 |
| showBadge | `badge` + `badgeLabel` | Count badge md đỏ ở (14, -5) iOS; badge ẩn với AT, badgeLabel đọc sau nhãn |
| showDot | `dot` + `dotLabel` | Dot md đỏ ở (18, -1) iOS |

Khác Figma: A11y Figma cho phép tablist hoặc nav; code chọn nav + liên kết + aria-current vì mỗi mục là một trang (tablist chỉ cho panel trong trang, xem Tabs). Android solid: nhãn mục chọn text-primary như Figma.
