# Tree view: bảng ánh xạ

Claude tự duyệt theo A13 (17/12/2026; ô chọn theo nhánh, đường nối, chuyển chỗ 24/12/2026). Nguồn: Figma Tree view 12451:566966, .Tree view item 12450:557173, .Tree view connector 12450:557109; W3C APG Tree view. shadcn và Base UI chưa có Tree: tự dựng.

| Figma | Code | Ghi chú |
|---|---|---|
| Tree view type simple · advanced | `TreeView` `selectionMode` single · multiple · none | advanced (ô chọn, nhánh chọn một phần) là multiple |
| size sm · md (mục 32, 36) | `size` | Giống |
| .Tree view item | `TreeViewItem` (`value`, `label`) | Phần con công khai, lồng nhau làm nhánh |
| open | `expanded`, `defaultExpanded`, `onExpandedChange` (ở TreeView) | Trạng thái gom ở cây để phím ← → điều khiển |
| selected | `selected`, `defaultSelected`, `onSelectedChange` | Giống: nền bg-secondary, chữ text-primary |
| state hover, focused | CSS hover, focus-visible (viền trong 2 px) | Giống; mục đang chọn khi trỏ là bg-secondary-hover |
| .Tree view connector (đường thẳng, khúc cong cuối) | `guides` | Giống: 1 px border-primary, liền nét, bẻ cong bo 8 vào mục cuối, dài 10 (sm), 12 (md) |
| showLevel2, 3, 4 | cấp theo lồng nhau | Mỗi cấp lùi 24; không giới hạn 4 cấp |
| showChevron, showChevronSpace | tự hiện khi có con | Mục không có con giữ chỗ trống của mũi tên để icon thẳng cột (Figma bật showChevronSpace) |
| showCheckbox, dấu gạch ở nhánh | `selectionMode="multiple"`, `cascade` | Bật cho cả cây. Ô của nhánh theo các mục bên trong: đủ là dấu check, một phần là dấu gạch |
| showIcon + icon | `icon` | |
| showCheck | `trailing` (tuỳ ý) | Khác có lý do: phần cuối hàng không chỉ là dấu check |
| showDragHandle | `onMove`, `canMove`; `movable` ở từng mục | Giống: tay kéo ở cuối hàng, hiện khi trỏ, chọn, focus; màn hình chạm thì luôn hiện |

Phím (APG): ↑ ↓, → mở hoặc vào con, ← đóng hoặc về cha, Home, End, Enter và Space chọn, gõ chữ tìm theo nhãn. Khi có `onMove`: Alt cùng ↑ ↓ → ←.

## Chuyển chỗ (24/12/2026)

Claude tự duyệt theo A13.

- **Không thêm thư viện kéo thả.** Pointer Events là đủ: `lib/tree-drag` (khoảng 300 dòng) lo tìm chỗ đặt, tự cuộn, tự mở nhánh, huỷ. dnd-kit và các thư viện khác lo thêm nhiều việc mà cây không cần, lại phải tự viết phần cấp lồng nhau.
- **Cây chỉ báo chỗ mới, nơi dùng đổi dữ liệu.** `onMove({ value, target, position })` với `position` là before, after, inside; `moveTreeItem` của `lib/tree` đổi mảng `{ value, children }`. Nhờ vậy nơi dùng lưu máy chủ, từ chối, hoàn tác được; cây không giữ bản sao dữ liệu.
- **Ba cách, một kết quả**: kéo tay kéo; Alt cùng phím mũi tên khi đang ở mục; bấm tay kéo mở menu bốn dòng. Menu là cách cho người chỉ bấm được (WCAG 2.5.7), và là cách duy nhất không cần rê trên màn hình chạm.
- Chỗ đặt: nửa giữa của hàng là vào trong, phần còn lại là khe gần nhất; ở khe cuối một nhánh, kéo ngang để chọn cấp (24 px một cấp). Dừng 600 ms trên nhánh đang đóng thì nhánh mở.
- Không đặt được vào chính nó, vào mục con của nó, vào mục bị khoá; `canMove` cấm thêm.
- Lên, xuống trong menu thì menu ở lại và đứng yên, để bấm liền nhiều lần. Vào, ra thì menu đóng, focus về tay kéo ở chỗ mới.
- Câu báo (role status) sau mỗi lần chuyển, mỗi lần không chuyển được. Thứ tự và cấp đọc từ DOM sau khi nơi dùng vẽ lại, nên dữ liệu đổi trễ vẫn báo đúng.
- Mục có tay kéo gắn `aria-labelledby` vào nhãn của nó: tay kéo nằm trong mục nên nếu không, tên mục thành "Bắt đầu Move Bắt đầu". Với nhánh đang mở, luật thử nghiệm `label-content-name-mismatch` của axe báo nhầm vì nó tính cả chữ của các mục con; tests/a11y.spec.ts bỏ qua đúng trường hợp này.
- Phím tắt chỉ ghi trong menu, không gắn `aria-keyshortcuts` vào từng mục: trình đọc màn hình sẽ đọc lại ở mọi mục.
- Figma có `.Tree view drop indicator` 20875:2570 (vạch 2 px border-brand, khung "vào trong"), `.Tree view drag preview` 20875:2571 (thẻ nền bg-primary bóng lg) và khu ví dụ trên trang Tree view (25/12/2026, vẽ theo code). Tay kéo khi focus dùng focus ring chung.
- Mỗi lần một mục; kéo nhiều mục đang chọn cùng lúc để dành cho sau.

## Ô chọn theo nhánh (24/12/2026)

- Giá trị `selected` gồm cả nhánh và mục lá. Nhánh có mọi mục bên trong (trừ mục khoá) đã chọn thì là đã chọn, dù `selected` không ghi tên nhánh.
- Bấm hàng của nhánh chỉ mở, thu; ô chọn (hoặc Space) mới chọn: bấm để xem bên trong không được đổi lựa chọn.
- Mục nằm trong component tự viết của nơi dùng thì cây không đọc được khi nhánh đang đóng: truyền dữ liệu vào `cascade`.
- aria-checked true, false, mixed ở multiple; aria-selected ở single (APG: không dùng cả hai trong một cây).

## Lên Stable (17/12/2026)

Claude tự duyệt theo A13. Trang so Figma và code (.Tree view item): https://claude.ai/artifact/JBJio1ZXm15dLishv96qkF
- Sửa: bo hàng 6 (trước 8); md icon cách chữ 8 (sm giữ 6).
- Chữ mục đã chọn text-primary: Figma đã đổi theo (FB-79).
- Khớp: cao 32, 36, đệm, hover, viền focus trong 2 px.
