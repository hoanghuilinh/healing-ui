# Menubar: bảng ánh xạ

Claude tự duyệt theo A13 (17/12/2026). Nguồn: Figma Menubar (17018:4362), Menubar item (17018:4339); shadcn Menubar (bản Base UI); Base UI Menubar; APG Menubar.

| Figma | Code |
|---|---|
| Menubar `size` sm (40) · md (48); bo radius-md, bg-primary, viền border-secondary, đệm 4, khe 2 | `Menubar size` |
| Menubar item `size` sm (32, đệm ngang 10, Text sm) · md (40, đệm ngang 12, Text md); Medium text-secondary | `MenubarTrigger` (size theo Menubar) |
| state hover (bg-primary_hover), focused (focus-ring), open (bg-active, text-primary), disabled | tương tác, `data-popup-open`, `disabled` |
| Menu mở ra ("khung Menu như Menu") | `MenubarContent` = `MenuContent` (align start, cách 8); mục là phần con Menu |

Khác shadcn: thêm `size`; mục menu là MenuItem của Healing (tone, description), không có `inset`.

## Lên Stable (17/12/2026)

Claude tự duyệt theo A13. Trang so Figma và code: Menubar https://claude.ai/artifact/2QCLXwxN9trNGThFmTMEFw; Menubar item https://claude.ai/artifact/EBWrMwc9NnmFkcs6mGPvir
- Khớp, không đổi code. Mỗi mục hẹp hơn Figma dưới 1 px do trình duyệt đo chữ lẻ.

## Đệm trong (30/12/2026, Claude tự duyệt theo A13)

- Đệm 4 đã gồm viền 1 px (Figma không tính viền vào bố cục): mục đầu cách mép ngoài 4, trước là 5.
