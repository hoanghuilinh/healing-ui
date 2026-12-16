# Toolbar: bảng ánh xạ

Claude tự duyệt theo A13 (17/12/2026). Nguồn: Figma Rich text editor toolbar (9291:557668), Rich text editor floating toolbar (9291:557669), Bulk action bar (13834:2304); Base UI Toolbar; APG Toolbar. shadcn không có.

| Figma | Code |
|---|---|
| Rich text editor toolbar (khe 2, không khung) | `Toolbar variant="plain"` |
| Rich text editor floating toolbar (bo radius-xl, bg-primary, viền border-secondary, shadow-lg, đệm 6) | `Toolbar variant="floating"` |
| Rich text editor icon (32, bo radius-sm, đệm 6, icon 20) | `ToolbarButton icon accessibleLabel` |
| Rich text editor icon đang bật (Bold) | `ToolbarButton pressed` / `defaultPressed` (aria-pressed, nền bg-active, icon fg-secondary) |
| Divider wrapper (12 × 32, vạch 1 × 20) | `ToolbarSeparator` (vạch 1 × 20 border-secondary, lề 6) |
| slot tools | children; `ToolbarGroup` cho nhóm |
| type advanced (dropdown) | làm cùng Rich text editor |
| Bulk action bar | Blocks: `Toolbar variant="floating"` + chữ đếm (aria-live) + ToolbarButton |

A11y: role toolbar cần aria-label; Tab vào một lần, phím mũi tên đi giữa nút (Base UI roving tabindex); nút chỉ icon có aria-label và tooltip.
