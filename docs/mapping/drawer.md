# Drawer: ánh xạ Figma, shadcn và code

Đọc [Drawer 17022:6965](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=17022-6965) (`type` default · floating · inline, `size` sm · md · lg, `breakpoint` desktop · mobile; `showHeader`, `showFooter`, slot content), [Drawer header 13951:5846](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=13951-5846) (`type` basic · left-icon, `showDescription`; showBack, showClose, showNumber, showButton, showDivider), [Drawer footer 13951:5884](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=13951-5884) (`type` stretch · basic · checkbox · toggle · stepper · link-button · information), shadcn Sheet và Drawer bản Base UI ngày 17/12/2026, Base UI Drawer. Claude tự duyệt theo A13.

## Đo từ Figma

- Rộng sm 384, md 448, lg 576 (width-sm, md, xl); mobile 369 (chừa 24 bên trái). Cao hết màn hình.
- default: dính cạnh phải, nền bg-primary, viền trái border-secondary_alt, shadow-xl, trên Background overlay. floating: cách mép 8, bo radius-2xl.
- Background overlay: bg-overlay, lớp con opacity 70%, background blur 16 (CSS blur 8).
- Header: padding 20, tiêu đề Text lg Medium text-primary, mô tả Text sm text-tertiary cách 4; cao 68 (chỉ tiêu đề) hoặc 92; nút X Close button 3xs; đường kẻ dưới.
- Nội dung: lề 24 (mobile 16), khối cách 24.
- Footer: padding 20, nút md cách 16, đường kẻ trên border-secondary; stretch: nút Fill.

## Ánh xạ

| Figma | shadcn | Code | Ghi chú |
|---|---|---|---|
| Drawer | `Sheet` + `SheetContent side` / `Drawer` (Base UI Drawer) | `Drawer side` + `DrawerContent` | Gộp; Base UI Drawer (vuốt để đóng). |
| type default · floating | (không) | `type` default · floating | |
| type inline | (không) | `DrawerPanel` | aside trong trang (khác vai trò ARIA với dialog); dùng chung header, body, footer. |
| size | (không) | `size` sm · md · lg | |
| breakpoint mobile | (không) | tự co `max-w-[calc(100vw-24px)]`, lề 16 dưới 768 px | |
| Drawer header | `SheetHeader` | `DrawerHeader` `divider`, `DrawerTitle` (h2), `DrawerDescription` | |
| Drawer header type left-icon | (không) | `DrawerHeader icon` (svg 24 hoặc `DrawerHeaderIcon` 48) | |
| showBack | (không) | `DrawerHeader onBack`, `backLabel` | |
| showNumber | (không) | `DrawerTitle badge` | |
| showButton | (không) | `DrawerHeader actions` | |
| showClose | `showCloseButton` | `showCloseButton`, `closeLabel` | Nút X đặt ở DrawerContent. |
| slot content | (không) | `DrawerBody` | Cuộn riêng. |
| Drawer footer stretch · basic | `SheetFooter` | `DrawerFooter layout` stretch · end | |
| Drawer footer checkbox · toggle · stepper · link-button · information | (không) | `DrawerFooterLeading` trong `DrawerFooter layout="end"` | |

## Khác (có lý do)

- Mở bằng chuột thì Base UI đặt focus vào khung, Tab tới ô đầu tiên (không ép focus vào ô).
- Sửa kèm: lớp phủ Dialog, Alert dialog thiếu mờ 70% (nay bg-overlay/70 như Figma).
- Bottom sheet, Action sheet (mobile): làm ngày 18/12/2026, xem mục cuối.

## Lên Stable (17/12/2026)

Claude tự duyệt theo A13. Trang so Figma và code 4 hàng (header, header có showBack showNumber showButton, 7 kiểu footer, inline): https://claude.ai/artifact/YbYtoueJox37qBQMthGGyF

- Thêm: `DrawerHeader` icon, onBack, backLabel, actions; `DrawerHeaderIcon`; `DrawerTitle badge`; `DrawerFooterLeading`; `DrawerPanel` (type inline).
- Sửa: kẻ dưới header, kẻ trên footer vẽ phía trong: cao 68, 92, 80 như Figma (trước 69, 93, 81). Header chỉ có tiêu đề canh giữa, khe 12; có mô tả canh trên, khe 16 (như Figma).
- Sửa registry: drawer thiếu phụ thuộc @healing-icons/react, @healing/button-utility.
- Còn lại: Pagination dot group chưa có component (demo vẽ chấm bằng span); Bottom sheet, Action sheet (mobile) là set riêng.

## Bottom sheet, Action sheet (18/12/2026)

Claude tự duyệt theo A13. Figma Bottom sheet 18103:549, Bottom sheet with overlay 15550:13536 (khung trình bày), Action sheet 16508:83; gộp vào Drawer theo bảng mapping mục Trùng (cùng role dialog).

| Figma | Code | Ghi chú |
|---|---|---|
| Bottom sheet | `Drawer side="bottom"` + `DrawerContent type="sheet"` | bo trên 20 (radius-3xl), không viền, chừa vùng an toàn đáy bằng env(safe-area-inset-bottom) |
| size fit · large | `detent` fit · large | large cao 100dvh trừ 69 (852 trừ 59 và 10 như Figma) |
| showGrabber | `grabber` (mặc định true) | tay nắm 36x5 fg-quaternary, cách trên 8, aria-hidden |
| .Bottom sheet header type default | `DrawerHeader` trong sheet | lề 16, tiêu đề Text md Semibold, không kẻ dưới; nút X 3xs cách trên 29, phải 16 |
| slot content | `DrawerBody` trong sheet | lề ngang 16, dọc 8, khe 12 |
| Mobile footer stretch | `DrawerFooter` trong sheet | kẻ 1 rồi lề 16, nút cách 12; cao 77 với Button lg |
| showProgress, showSearch, showTabs | đặt Progress, SearchBar, SegmentedControl trong DrawerBody | không là prop |
| Action sheet | `DrawerContent type="action-sheet"` | thẻ và nút Huỷ cách 8, cách mép 8; rộng tối đa 480 trên màn lớn |
| Actions card, title, description | `DrawerActionGroup title description` | bg-secondary bo 16; tiêu đề Text sm Medium, mô tả Text xs, kẻ dưới; tiêu đề là tên hộp thoại |
| Mobile dropdown menu item (inline) | `DrawerActionItem tone` | menuitem cao 44, Text sm Semibold; danger chữ text-error-primary; bấm là đóng |
| Cancel button | `DrawerCancel` | Button xl secondary rộng hết |

- Hành vi: Action sheet mở thì focus mục đầu, mũi tên lên xuống, Home, End chuyển mục, Esc đóng (Figma A11y).
- Các kiểu phần đầu còn lại và sheet danh sách: làm ngày 24/12/2026, xem cuối trang.
- Kiểm: test đo tay nắm, bo, header, chân 77, mục 44, focus, phím; ảnh chụp 393x852 so bằng mắt với Figma: khớp.

## Bàn phím ảo trên điện thoại (23/12/2026)

- Drawer bọc sẵn `Drawer.VirtualKeyboardProvider` của Base UI: bàn phím hiện lên thì khung co lại, ô đang gõ được cuộn vào chỗ thấy được, chân (nút Lưu, Huỷ) nằm ngay trên bàn phím. Áp dụng cho ngăn kéo thường, floating, sheet; action sheet không có ô nhập.
- Khung nhường chỗ bằng đệm, không trượt theo hoạt ảnh: Base UI đo vị trí ô ngay sau khi biết chiều cao bàn phím, đệm đổi từ từ thì đo sai.
- Màn thấp (điện thoại nằm ngang) luôn giữ 256 px cho nội dung: chân khi đó nằm sau bàn phím nhưng ô đang gõ vẫn thấy đủ.
- Trên màn hình chạm Base UI chặn hành vi mặc định của lần chạm vào ô chữ rồi tự focus, nên Combobox (mở bằng `mousedown`) không mở; Drawer phát lại `mousedown` để chạm một lần là mở.
- Dialog chưa có phần này (Base UI chỉ cung cấp cho Drawer): form dài trên điện thoại nên dùng Drawer.
- Chỗ tham khảo: trang thử `src/app/(site)/review/drawer-keyboard`, test `tests/drawer-keyboard.spec.ts` (bàn phím giả bằng `visualViewport`).

## Kéo bằng ngón tay (24/12/2026)

- Ngăn từng chạy nhanh gấp đôi ngón tay: Base UI ghi `transform` thẳng lên phần tử, class `translate-*` của Tailwind ghi vào thuộc tính `translate`, hai lần cộng dồn. Nay mọi vị trí của ngăn (mở, đóng, đang kéo) đều dùng `transform`.
- Phần tử nằm thẳng trong `DrawerBody` không bị ép lùn khi màn thấp: thân cuộn được nên giữ nguyên chiều cao.
- Test kéo bằng sự kiện chạm thật (CDP `Input.dispatchTouchEvent`), so quãng ngăn đi với quãng ngón tay.

## Phần đầu và danh sách của sheet (24/12/2026)

Claude tự duyệt theo A13. Figma Bottom sheet 18103:549 (header 18103:404) và Mobile dropdown menu item 15575:83749.

| Figma | Code | Ghi chú |
|---|---|---|
| header type default, centered, featured, large-title, media | `DrawerHeader type` | `icon` cho featured, `media` cho media, `leading`, `actions` cho hai đầu |
| Close button của từng type | khung tự vẽ | khung giữ nút X (đứng cuối thứ tự Tab), phần đầu chỉ báo cho khung biết X trông thế nào: thường, lớp phủ trên ảnh, hay không có |
| media, showGrabber của header | tay nắm của `DrawerContent` | ảnh phủ tới đỉnh sheet; tay nắm trắng có quầng tối nằm trên ảnh, rõ trên ảnh trắng, xám, đen. Trong Figma thì tắt showGrabber của Bottom sheet, dùng tay nắm có sẵn ở header |
| large-title | cao bằng nhau khi có và không có Back | đổi bước trong cùng một sheet thì tiêu đề không nhảy |
| type list | `DrawerActionGroup variant="plain"` + `DrawerActionItem description layout selected chevron` | mở sheet thì focus vào mục đang chọn; mục có chevron sang bước khác nên không đóng sheet |

- Search bar, Progress, Segmented control đặt giữa DrawerHeader và DrawerBody: đứng yên khi danh sách cuộn.
- Sheet có viền trên ở chế độ tương phản cao: trước đó sheet và trang phía sau cùng màu, không thấy mép.

## Cuộn bằng phím, id của tiêu đề (24/12/2026, Claude tự duyệt theo A13)

- `DrawerBody` chỉ có chữ mà đang phải cuộn thì tự nhận focus để cuộn bằng phím, như Dialog (`useScrollFocus`).
- `DrawerTitle` được đặt `id` riêng thì khung `DrawerPanel` và danh sách hành động trong sheet lấy tên theo id đó (trước đây mất tên).

## Nút dài (25/12/2026, Claude tự duyệt theo A13)

- Chân ngăn kéo như [Dialog](dialog.md): không đủ chỗ thì xếp hai hàng, nút chính nằm trên. Mô tả cùng dòng của `DrawerActionItem` rộng nhất nửa dòng.

## So lại với shadcn (26/12/2026, Claude tự duyệt theo A13)

Nguồn: `apps/v4/registry/bases/base/ui` của shadcn (không đổi từ 25/11/2026). Drawer của shadcn nay dựng trên Base UI Drawer, không còn vaul.

- `side` tương ứng `swipeDirection`; mặc định của Healing là `right` (Figma), của shadcn là `down`.
- `grabber` (có sẵn ở `type="sheet"`) tương ứng `showSwipeHandle`, `DrawerSwipeHandle`; Portal, Overlay nằm trong `DrawerContent`.
- `snapPoints`, `modal={false}`: làm cùng ngày, xem mục cuối.

## Khi bị khoá (26/12/2026, Claude tự duyệt theo A13)

- `DrawerActionItem` khoá: mờ 50% (dòng chữ phụ cùng mờ theo), trỏ hay nhấn vào không có nền. Figma không vẽ trạng thái này: theo luật "disabled mờ 50% cả component" của Readme.

## Nhiều nấc cao, không chặn trang (26/12/2026, Claude tự duyệt theo A13)

Figma không thêm biến thể cho nấc: nấc nào cũng là Bottom sheet, hạ chiều cao instance là ra nấc thấp. Trang Sheet và trang Drawer có ví dụ (CS-349); sheet không có lớp phủ thì bật `showTopBorder`. Hành vi của Base UI Drawer, hình theo Bottom sheet.

| shadcn | Code | Ghi chú |
|---|---|---|
| `snapPoints` | `Drawer side="bottom" snapPoints` | số 0 đến 1 là phần của màn hình, lớn hơn 1 là px, hoặc chuỗi px, rem |
| `snapPoint`, `onSnapPointChange`, `defaultSnapPoint`, `snapToSequentialPoints` | như shadcn | không truyền gì thì mở ở nấc đầu |
| `showSwipeHandle` | `grabber` | có nhiều nấc thì tay nắm là nút |
| `modal={false}`, `"trap-focus"` | `modal` | không có lớp phủ, trang phía sau dùng được |

- Chỉ nhận `snapPoints` ở `side="bottom"`: ngăn từ cạnh trên thì tay nắm phải nằm ở mép dưới, Figma không có mẫu; ngăn hai bên thì Base UI không hỗ trợ. Action sheet luôn cao theo nội dung nên bỏ qua.
- Tay nắm là nút (shadcn chỉ để trang trí): bấm, Enter, Space lên nấc kế, từ nấc cao nhất về nấc thấp nhất. Người không kéo được vẫn dùng đủ các nấc (WCAG 2.5.7). Tên đọc "Expand", "Collapse" đổi qua `LabelsProvider`. Các nấc bằng nhau (điện thoại nằm ngang) thì tay nắm lại chỉ để trang trí. Vùng chạm 68x24, ngón tay 68x44. Chuột kéo được từ ngay tay nắm: Base UI không cho kéo từ nút, nên lúc nhấn chuột nút tạm tránh đi.
- Khung cao hết cỡ, phần chưa kéo lên nằm dưới đáy màn hình, và khung chừa đúng phần khuất đó: ở nấc nào thân cũng cuộn được tới dòng cuối, chân cũng nằm ngay đáy màn hình. Ở shadcn chân nằm dưới đáy cho tới khi kéo hết cỡ.
- Bàn phím ảo mở thì sheet đang ở nấc thấp nhô lên bằng đúng bàn phím. Lần nhô này không có chuyển động: Base UI đo chỗ của ô đang gõ ngay lúc bàn phím mở, đang trượt thì đo sai và chân nằm lại sau bàn phím. Vì vậy chuyển động đặt ở hai biến `--drawer-snap-point-offset`, `--drawer-swipe-movement-y` chứ không ở `transform`.
- Base UI trả ngăn về nấc đầu ngay khi bắt đầu đóng; Drawer giữ nấc tới khi ngăn khuất hẳn để nội dung không nhảy giữa chừng.
- Lớp phủ đậm hết ở nấc cao nhất, còn một nửa ở nấc thấp nhất.
- Không có lớp phủ thì sheet cùng màu với trang: kẻ mép trên `border-secondary_alt`.
- Sửa kèm (lỗi có từ trước): kéo ngăn ngược hướng đóng thì ngăn nhích theo tay vài px (Base UI), mép màn hình hở ra trang phía sau. Nay nền ngăn nối dài thêm 32 ra ngoài mép.
- Chưa thử: Safari, điện thoại thật (bàn phím ảo mới giả lập trong Chromium).

## Mở theo chiều đọc (27/12/2026, Claude tự duyệt theo A13)

- `side` thêm `inline-start`, `inline-end`; mặc định đổi từ `right` sang `inline-end`. Trang trái sang phải không đổi gì. `left`, `right` là cạnh thật như Base UI và shadcn.
- `data-side` trên khung luôn là cạnh thật (`left`, `right`, `top`, `bottom`), nên CSS chọn theo `data-[side=…]` không phải đổi.

## Ví dụ Nhiều nấc cao: gửi bình luận xong thấy ngay (27/12/2026, Claude tự duyệt theo A13)

- Bình luận mới chen vào đầu danh sách rồi danh sách cuộn êm về đầu: Safari 27 bỏ cú cuộn đang chạy khi có dòng chen vào phía trên. Ví dụ vẽ dòng mới xong (`flushSync`) rồi mới cuộn (B23).

## In ra giấy (29/12/2026, Claude tự duyệt theo A13)

- Như [Dialog](dialog.md): đang mở mà in thì chỉ ra ngăn kéo, đủ nội dung, ở cả năm kiểu và mọi nấc cao. Tay nắm, nút đóng không in.
- `modal={false}`: trang vẫn dùng được nên in cả trang, ngăn kéo ra sau cùng.
- Ngăn kéo chỉ để điều hướng (Sidebar trên điện thoại, mục lục docs) hay để chọn (Date picker trên điện thoại) mang `print:hidden`: in ra trang phía sau.
- `DrawerPanel` (nằm trong trang) in đúng phần đang thấy, nguyên một khối; thêm `print:h-auto` thì in hết. Trước đó phần chân có thể mất khi khung nằm ở mép tờ.

## Màu icon (30/12/2026, Claude tự duyệt theo A13)

Đọc lại Figma kèm các ô icon đang ẩn, sửa code cho khớp. Bảng chung: ui-rules B31.

- `DrawerHeader icon` và `DrawerHeaderIcon`: `fg-tertiary`.

## Đường viền không chiếm chỗ (30/12/2026, Claude tự duyệt theo A13)

- Viền ở mép khung vẽ bằng lớp `after:` phủ lên (Figma vẽ viền ngoài bố cục): bề rộng trong khung, chỗ của chữ và nút X đúng như Figma, trước lệch 1 px. DrawerPanel, thanh bên làm giống vậy.
- Muốn bỏ viền thì thêm `after:hidden` (trước là `border-0`, `border-s-0`).
- Lớp viền nằm trên nội dung và thanh cuộn, không nhận chuột; ở chế độ tương phản cao đổi màu theo hệ thống; khi in thì ẩn.
