# Resizable: bảng ánh xạ

Claude tự duyệt theo A13 (17/12/2026). Nguồn: Figma Resizable handle 17018:4717; shadcn Resizable (react-resizable-panels); W3C APG Window splitter.

| shadcn | Figma | Code | Ghi chú |
|---|---|---|---|
| `ResizablePanelGroup` `orientation` | (không có) | `ResizablePanelGroup` `direction` | Figma dùng orientation cho hướng của đường chia |
| `defaultLayout`, `onLayoutChanged` | (không có) | `autoSaveId`; `defaultLayout`, `onLayoutCommitted`; `onLayout` | Giữ cả đơn vị (px, phần trăm) và trạng thái đóng mở |
| `ResizablePanel` `defaultSize`, `minSize`, `maxSize`, `collapsible`, `collapsedSize` | (không có) | Giống tên | Số là phần trăm (shadcn hiện tại: px); px viết "240px" |
| `panelRef.current.collapse()`, `expand()` | (không có) | `collapsed`, `defaultCollapsed`, `onCollapsedChange` | Theo cách làm chung của hệ thống: prop, không gọi lệnh |
| `ResizableHandle` `withHandle` (mặc định false) | showGrip (mặc định true) | `withHandle` mặc định true | Theo Figma: đường mảnh chưa đạt 3:1 |
| (không có) | orientation vertical · horizontal | theo `direction` của nhóm | Figma là hướng đường, code là hướng xếp vùng |
| (không có) | state hover, focused, active | hover, focus-visible, data-dragging | Giống |
| Phím của thư viện | [A11y] ← →, Home, End, Enter | Giống | Tự dựng, không thêm thư viện (A3) |

## Lên Stable (17/12/2026)

Claude tự duyệt theo A13. Trang so Figma và code (2 hướng × 4 trạng thái, lệch 0 đến 8 điểm ảnh): https://claude.ai/artifact/VjDeeK7ZxDvM2tLkAaCQFS
- Sửa: đường 1 px nằm đúng px 12 của vùng 24 (trước dịch nửa px nên nhoè), 2 px ở 11..13; tay nắm ở px 8 như Figma; focus thêm vòng focus quanh tay nắm (Figma focused có shadow).

## Bố cục được nhớ, cỡ px, đổi cỡ không cần kéo (25/12/2026, Claude tự duyệt theo A13)

Đối chiếu react-resizable-panels 4.28.1 (bản shadcn đang dùng) và W3C APG Window splitter. Vẫn tự dựng, không thêm thư viện.

- **Cỡ là phần trăm hoặc px.** Mỗi vùng là một ô flex nên khung đổi cỡ thì CSS tự chia lại, không cần JavaScript, và HTML của máy chủ đã đúng cỡ (trước: vùng 35% hiện thành 97% cho tới khi trang chạy). Vùng phần trăm chia nhau theo tỉ lệ; vùng px giữ nguyên; vùng không đặt cỡ nhận chỗ còn lại.
- **Giới hạn không bao giờ làm vỡ khung.** Khung hẹp hơn tổng các cỡ nhỏ nhất thì các vùng cùng nhỏ lại theo tỉ lệ; khung rộng hơn tổng các cỡ lớn nhất thì phần thừa vẫn kéo qua lại được giữa hai vùng.
- **Thu gọn** bằng cách kéo quá nửa cỡ nhỏ nhất, Enter, menu, hoặc nút của trang (`collapsed`). Vùng đang mở cuối cùng không thu gọn được, kẻo còn khung trống. Mở lại đúng cỡ cũ. Có `collapsed` mà không có `onCollapsedChange` là khoá.
- **Nhớ bố cục**: `autoSaveId` ghi localStorage, đọc được sau khi trang chạy nên có một thoáng thấy cỡ đặt sẵn. Cần đúng ngay từ đầu thì lưu cookie qua `onLayoutCommitted`, đọc bằng `parseLayout` rồi đưa vào `defaultLayout`. Chỉ ghi cỡ người dùng đã đổi; vùng đang không có mặt trên trang vẫn giữ phần của nó; đổi `autoSaveId` lúc đang chạy thì nạp bố cục của tên mới.
- **Menu của tay nắm** (WCAG 2.5.7): bấm, chạm hoặc Space. Dời từng bước (menu đứng yên để bấm nhiều lần), thu gọn hoặc mở từng phía, về cỡ ban đầu; đọc lại cỡ mới sau mỗi bước. Menu không che núm; đường ngang thì menu nằm cạnh con trỏ, màn hẹp thì xuống dưới. Figma có mẫu menu này ở trang Separator (20885:30549).
- **Bấm đúp** về cỡ ban đầu, như thư viện. Bấm một lần bằng chuột chờ 250 ms rồi mới mở menu; ngón tay và trình đọc màn hình thì mở ngay.
- **Phím**: Alt, Ctrl, Command kèm mũi tên để lại cho trình duyệt (trước: Alt ← bị chặn). RTL theo phía nhìn thấy.
- **Không làm**: chuyển động khi đổi cỡ, điểm bắt dính, đẩy lan sang vùng thứ ba, khoá riêng một tay nắm. Chưa có chỗ nào cần.

## Cuộn bằng phím (24/12/2026, Claude tự duyệt theo A13)

- Vùng bị kéo nhỏ hơn nội dung và bên trong chỉ có chữ thì nhận focus để cuộn bằng phím (`useScrollFocus`), viền focus vẽ trong khung.

## Kéo trên Safari (27/12/2026, Claude tự duyệt theo A13)

- Kéo tay nắm không bôi đen chữ của hai vùng (`holdPointer` của `lib/hold-pointer`, lý do ở `docs/ui-rules.md` mục B23). Trước đó lần nhấn sau thành kéo thả đoạn chữ vừa bôi đen, tay nắm đứng yên.

## In ra giấy (29/12/2026, Claude tự duyệt theo A13)

- Nhóm dọc có chiều cao do nơi dùng đặt: thêm `print:h-auto` thì mọi vùng mở hết. Khi đó vùng lấy chiều cao của nội dung (`print:basis-auto!`), nếu không thì xẹp về 0.
- Nhóm ngang giữ tỉ lệ như trên màn hình.
- Khung là `print:overflow-clip` thay cho `overflow-hidden`: khung `flex` có `overflow: hidden` dài hơn một tờ bị Firefox cắt ngang dòng chữ. Góc bo giữ nguyên.
- Nhóm là một khối, không bị chia đôi giữa hai tờ, trừ khi được mở bằng `print:h-auto`.
