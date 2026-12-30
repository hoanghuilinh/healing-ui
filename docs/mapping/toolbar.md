# Toolbar: bảng ánh xạ

Claude tự duyệt theo A13 (17/12/2026). Nguồn: Figma Rich text editor toolbar (9291:557668), Rich text editor floating toolbar (9291:557669), Bulk action bar (13834:2304); Base UI Toolbar; APG Toolbar. shadcn không có.

| Figma | Code |
|---|---|
| Rich text editor toolbar (khe 2, không khung) | `Toolbar variant="plain"` |
| Rich text editor floating toolbar (bo radius-xl, bg-primary, viền border-secondary, shadow-lg, đệm 6) | `Toolbar variant="floating"` |
| Rich text editor icon (32, bo radius-sm, đệm 6, icon 20) | `ToolbarButton icon accessibleLabel` |
| Rich text editor icon đang bật (Bold) | `ToolbarButton pressed` / `defaultPressed` (aria-pressed, nền bg-active, icon fg-secondary) |
| Divider wrapper (12 × 32, vạch 1 × 20) | `ToolbarSeparator` (vạch 1 × 20 border-secondary, chiếm đúng 12 px) |
| slot tools | children; `ToolbarGroup` cho nhóm |
| type advanced (dropdown) | làm cùng Rich text editor |
| Bulk action bar | Blocks: `Toolbar variant="floating"` + chữ đếm (aria-live) + ToolbarButton |

A11y: role toolbar cần aria-label; Tab vào một lần, phím mũi tên đi giữa nút (Base UI roving tabindex); nút chỉ icon có aria-label và tooltip.

Ngang hết chỗ thì xuống hàng trong khung (`flex-wrap`); thanh muốn một hàng và tự cuộn thì đặt `flex-nowrap overflow-x-auto` như block bulk-action-bar-01.

## Lên Stable (17/12/2026)

Claude tự duyệt theo A13. Trang so Figma và code: thanh nổi https://claude.ai/artifact/LR9tMKw73ALbKu8U8S75j9; nút (Rich text editor icon) https://claude.ai/artifact/WMrEq7KfDD69FwQLddaD68
- Sửa: thanh nổi viền vẽ phía trong (inset-ring), trước viền ngoài làm thanh lớn hơn 2px.
- Figma CS-120: Rich text editor floating toolbar simple bị ghim chế độ Dark, đã gỡ (FB-80).
- Khớp: nút 32, icon 20, pressed, hover, focus; plain khe 2, vạch chia 12 × 32.

## Vạch ngăn (30/12/2026, Claude tự duyệt theo A13)

- Vạch và lề hai bên chiếm đúng 12 px như Figma (trước 13): lề trước 5, vạch 1, lề sau 6, để vạch nằm trọn trên một cột điểm ảnh.
