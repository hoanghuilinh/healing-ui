# Tree view: bảng ánh xạ

Claude tự duyệt theo A13 (17/12/2026). Nguồn: Figma Tree view 12451:566966, .Tree view item 12450:557173; W3C APG Tree view. shadcn và Base UI chưa có Tree: tự dựng.

| Figma | Code | Ghi chú |
|---|---|---|
| Tree view type simple · advanced | `TreeView` `selectionMode` single · multiple · none | advanced (nhiều mục chọn) là multiple |
| size sm · md (mục 32, 36) | `size` | Giống |
| .Tree view item | `TreeViewItem` (`value`, `label`) | Phần con công khai, lồng nhau làm nhánh |
| open | `expanded`, `defaultExpanded`, `onExpandedChange` (ở TreeView) | Trạng thái gom ở cây để phím ← → điều khiển |
| selected | `selected`, `defaultSelected`, `onSelectedChange` | Giống |
| state hover, focused | CSS hover, focus-visible (viền trong 2 px) | Giống |
| showLevel2, 3, 4 (Level connector) | cấp theo lồng nhau, `guides` | Không giới hạn 4 cấp |
| showChevron | tự hiện khi có con | |
| showCheckbox | `selectionMode="multiple"` | Bật cho cả cây |
| showIcon + icon | `icon` | |
| showCheck | `trailing` (tuỳ ý) | Khác có lý do: phần cuối hàng không chỉ là dấu check |
| showDragHandle | chưa làm | Kéo thả cần thư viện, để sau |

Phím (APG): ↑ ↓, → mở hoặc vào con, ← đóng hoặc về cha, Home, End, Enter và Space chọn, gõ chữ tìm theo nhãn.

## Lên Stable (17/12/2026)

Claude tự duyệt theo A13. Trang so Figma và code (.Tree view item): https://claude.ai/artifact/JBJio1ZXm15dLishv96qkF
- Sửa: bo hàng 6 (trước 8); md icon cách chữ 8 (sm giữ 6).
- Giữ có chủ đích: chữ mục đã chọn text-primary (Figma text-tertiary, FB-79).
- Khớp: cao 32, 36, đệm, hover, viền focus trong 2 px. Kéo thả (showDragHandle) chờ Linh duyệt thư viện.
