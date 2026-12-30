# Dialog: bảng ánh xạ (A11 bước 1 đến 3)

Đọc [Dialog 15547:11590](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=15547-11590) (`breakpoint` desktop · mobile), Base dialog 18924:12587 (`size` sm · md · lg · xl; `showHeader`, `showFooter`, `showAside`; slot `content`, `aside`), Dialog header 13966:13708 (40 biến thể: `type` default · icon-neutral · error · warning · success · information · avatar, `alignment` left · center · inline, `showDescription`; `showBack`, `showClose`, `showDivider`), Dialog footer 13966:13772 (`type` basic · checkbox · information · toggle · stepper · link-button · stretch, `direction`; slot `actions`, `showDivider`) ngày 16/12/2026.

**Trạng thái: Aligned (16/12/2026, Claude tự duyệt theo A13); code `registry/healing/ui/dialog.tsx`, trang `/docs/components/dialog`.**

Nguồn: shadcn bản Base UI (`dialog.tsx`: Dialog, DialogTrigger, DialogPortal, DialogClose, DialogOverlay, DialogContent `showCloseButton`, DialogHeader, DialogFooter `showCloseButton`, DialogTitle, DialogDescription), docs Base UI Dialog (Root `open`, `onOpenChange`, `modal`, `disablePointerDismissal`; Popup `initialFocus`, `finalFocus`; Backdrop; Close; data-starting-style, data-ending-style).

## Số đo Figma

- Lớp phủ: Background overlay, nền bg-overlay, background blur 16 (Backdrop blurs/backdrop-blur-md, CSS 8).
- Khung: nền alpha-white-50, background blur 40 (backdrop-blur-xl, CSS 20), padding spacing-xs 4, bo radius-3xl 20; không bóng. Bên trong (Main container) bo radius-2xl 16, cắt nội dung, nền bg-primary.
- Rộng: sm 384 (width-sm), md 448 (width-md), lg 576 (width-xl), xl 768 (width-3xl). Mobile 361 (Fill trong màn 393).
- Header: padding 16 / 20 (phải 16, chữ chạy dưới nút X; alignment inline phải 56), icon cách chữ 12, tiêu đề Text md Semibold text-primary, mô tả Text sm Regular text-tertiary cách 2, kẻ dưới border-secondary. Nút X Close button 3xs cách trên, phải 16. Icon: Featured icon md 40 (có mô tả) hoặc sm 32; Avatar lg hoặc md.
- Footer: kẻ trên border-secondary, padding 16 / 20, nút cách 12, Button md ôm chữ, canh phải (horizontal-fill-container là khung chân rộng hết, không phải nút); dọc: nút chính trên cùng.

## Ánh xạ

| # | Mục | shadcn | Figma | Code (Claude tự duyệt theo A13) |
|---|---|---|---|---|
| 1 | Tên | Dialog | Dialog, Base dialog (trước là Modal) | Giữ tên shadcn, APG. Dialog và Base dialog gộp: `DialogContent` vẽ khung, lớp phủ. |
| 2 | Size | max-w-sm (className) | sm · md · lg · xl | `size` trên DialogContent, mặc định md (Figma: thường dùng md). |
| 3 | Khung | nền popover, ring | khung kính 4 px, bo 20 / 16 | Theo Figma: outer bg-alpha-white-50 backdrop-blur-xl p-xs rounded-3xl, inner rounded-2xl bg-primary. |
| 4 | Lớp phủ | bg-black/… | bg-overlay blur | DialogOverlay bg-overlay backdrop-blur-md. |
| 5 | Nút X | Button ghost icon-sm trong Content | showClose trong header (Close button 3xs) | `showCloseButton` trên DialogContent (như shadcn), vẽ CloseButton 3xs cách góc 16 (như Figma). `DialogClose` không children là nút X. |
| 6 | Header | flex-col | type, alignment, showDescription, showBack, showDivider | `DialogHeader` `alignment` left · center · inline, `icon` (Featured icon, Avatar), `onBack` (Button utility 3xs chevron-left), `divider`. |
| 7 | Nội dung | div tự đặt | slot content | Thêm `DialogBody` (padding 20 ngang, cuộn riêng). |
| 8 | Footer | flex-col-reverse, sm:flex-row justify-end | 7 type, direction | `DialogFooter` `orientation` horizontal (nút canh phải) · vertical (nút chính trên); màn hẹp tự dọc; `divider`. Type checkbox, information, toggle, stepper, link-button: `DialogFooterLeading` chứa Checkbox, chữ kèm icon, Switch, chấm bước, Link (từ tablet đẩy nút sang phải). |
| 9 | Aside | không có | showAside 256 | `DialogContent aside` và `DialogAside` (24/12/2026, xem cuối trang). |
| 10 | Mobile | | breakpoint mobile, Mobile dialog | Màn hẹp: rộng 100% trừ 32, footer dọc. Mobile dialog riêng (gộp, P1 theo bảng) xem lại khi làm Drawer. |
| 11 | Hành vi | Base UI Dialog | | Base UI: focus trap, Esc, bấm lớp phủ, trả focus, khoá cuộn; aria-labelledby, aria-describedby. |

## Lên Stable (17/12/2026)

Trang so Figma và code (Dialog header left, center, inline, back; Dialog footer 6 type): https://claude.ai/artifact/CNcpuDM3m1fQaznQdQ8FAt. Thêm alignment inline, onBack, DialogFooterLeading. Lệch còn lại: khử răng cưa chữ; code chừa phải 56 cho nút X ở mọi alignment. Claude tự duyệt theo A13.

## Mobile footer (18/12/2026)

Claude tự duyệt theo A13. Figma Mobile footer 14411:16140 gộp vào `DialogFooter variant="mobile"` (bảng mapping đã ghi ở dòng Dialog).

| Figma | Code | Ghi chú |
|---|---|---|
| type basic, danger | `variant="mobile"` + Button lg (danger: `tone="danger"`) | padding 16, khe 12, canh phải, luôn một hàng |
| type checkbox, toggle, information, stepper, link-button | `DialogFooterLeading` đầu tiên | Phần trái luôn bên trái (không xuống dòng như Modal) |
| type summary | `DialogFooterLeading` cột: nhãn Text sm text-tertiary, giá Text lg Semibold | Đọc kèm nhãn (Tổng cộng, 1.250.000 ₫) |
| type stretch, information-vertical, legal | `orientation="stretch"` | Nút chia đều; phần trái nằm trên, rộng hết |
| type vertical | `orientation="vertical"` | Nút chính trên cùng |
| material solid, glass | `material` | glass: alpha-white-80, backdrop-blur-lg, shadow-lg |
| showDivider | `divider` | |
| (đáy) | `pb-[max(16px, safe-area)]` | Chừa home indicator |

## Cột phụ (24/12/2026)

Claude tự duyệt theo A13. Figma Base dialog 18924:12587 `showAside`: cột 256 bên trái, nền bg-secondary, bo 16, cách phần chính 4.

| Figma | Code | Ghi chú |
|---|---|---|
| showAside, slot aside | `DialogContent aside={<DialogAside>…</DialogAside>}` | `aside` là prop chứ không phải phần con đứng cạnh DialogHeader: phần chính phải nằm trong một khung riêng để header, footer và vùng cuộn không tính cả cột phụ |
| rộng 256, đệm 20 | `DialogAside` | tự cuộn khi dài; một `img` hoặc `video` duy nhất thì phủ kín cột |
| (điện thoại) | xếp trên nội dung | theo bề rộng của hộp thoại (dưới 512), không theo màn hình: điện thoại nằm ngang 667 × 375 vẫn đủ chỗ cho hai cột, xếp dọc thì mất nút |

- Cỡ nên dùng: lg, xl. Nội dung trong cột phụ phải đọc được cả khi xếp dọc: ví dụ các bước dọc rút thành một dòng "Bước 2 trên 3".

## Cuộn bằng phím (24/12/2026, Claude tự duyệt theo A13)

- Thân hộp thoại (và cột phụ) đang cuộn được mà bên trong chỉ có chữ thì tự nhận focus (`tabIndex` 0), nên mở "Điều khoản" bằng phím là cuộn được ngay bằng mũi tên, Space, Page Down. Có ô nhập, nút, link bên trong thì không thêm điểm Tab nào. Trước đây trên Safari chỉ cuộn được bằng chuột (Chrome, Firefox tự làm việc này).
- Phần đo nằm ở `registry/healing/lib/scroll-focus.ts` (`useScrollFocus`, mục registry `scroll-focus`), Drawer, Resizable, Gantt chart, Resource schedule dùng chung.

## Nút dài (25/12/2026, Claude tự duyệt theo A13)

- Hàng nút không đủ chỗ thì xếp hai hàng, nút chính nằm trên như bản xếp dọc của Figma. Có phần chữ ở đầu chân hộp thoại thì phần đó xuống dòng trước, còn dưới 160 px mới lên hàng riêng.

## Bàn phím ảo của điện thoại (25/12/2026, Claude tự duyệt theo A13)

- Bàn phím ảo chỉ làm thấp `visualViewport`: `100dvh` và `position: fixed` không đổi. Hộp thoại đứng giữa màn hình (như shadcn) nên mất phần chân, có khi mất cả ô đang gõ.
- `DialogViewport` bọc quanh khung (có sẵn trong `DialogContent`), dùng `useVisibleArea` ở `registry/healing/lib/visible-area.ts` (mục registry `visible-area`). Hook ghi `--visible-top`, `--visible-height`, `data-keyboard-open`, `data-short` lên phần tử bọc; khung bên trong đọc bằng CSS. Lúc không có bàn phím thì không có biến nào, hộp thoại y như cũ.
- Khoảng còn thấy tính cả độ lệch `offsetTop`: iPhone đẩy màn hình lên để lộ ô đang gõ. Người dùng phóng to bằng hai ngón (trên 1,2 lần) thì khung đứng yên; iPhone tự phóng nhẹ khi ô có chữ 14 px thì vẫn tính.
- Ô đang gõ (kèm nhãn nếu đủ chỗ) được cuộn vào chỗ thấy khi bàn phím mở, đổi cỡ, đóng và khi chuyển sang ô khác. Trang chỉ trôi thì không cuộn hộ.
- Khoảng còn thấy dưới 24rem, màn ngang dưới 20rem (máy nhỏ mở bàn phím, phóng to 400%): cả hộp thoại cuộn chung. Có cột phụ xếp trên nội dung thì chỉ cần bàn phím mở là cuộn chung.
- `DialogBody` không bắt buộc: thiếu nó mà nội dung dài hơn màn hình thì khung tự cuộn, trước đó phần dưới bị cắt.
- Không dùng `Drawer.VirtualKeyboardProvider` của Base UI: tài liệu chỉ ghi cho Drawer, phần xử lý chạm phụ thuộc `Drawer.Viewport`. Drawer vẫn dùng phần này.
- Chưa thử trên máy thật. Trang thử: `/review/dialog-keyboard`.

## In ra giấy (29/12/2026, Claude tự duyệt theo A13)

- Đang mở mà in: chỉ ra hộp thoại, một lần, đủ nội dung dài nhiều tờ; lớp phủ và nút X không in. Trước đó trình duyệt vẽ khung `fixed` lại ở mọi tờ, phần cuộn khuất thì mất. shadcn không có quy tắc nào cho bản in.
- Quy tắc nằm ở `tokens/base.css` (trang phía sau ẩn đi) và class `PRINTED`, `PRINTED_FRAME` của `ui/dialog.tsx` (khung thành khối thường). Đang đóng dở thì in trang.
- Nút In nằm trong hộp thoại mà muốn in trang: `className="print:hidden"` trên `DialogContent`. Quy tắc CSS nhận ra class này, không cần prop riêng.

## Đoạn văn, liên kết trong ô chữ (29/12/2026, Claude tự duyệt theo A13)

- `DialogBody` nhận vài đoạn văn, danh sách: cách nhau 14 px, bằng cỡ chữ; nơi dùng xếp bằng `flex gap-…` thì theo gap đó. shadcn không có phần này: nội dung là con trực tiếp của khung lưới có khe sẵn. Thẻ `a` trần trong `DialogDescription` có gạch chân, như shadcn. Quy tắc chung: ui-rules B29.

## Form trong hộp thoại (30/12/2026, Claude tự duyệt theo A13)

- Docs có thêm mẫu `#form`: `Form` của Base UI nằm trong `DialogContent`, bọc `DialogHeader`, `DialogBody`, `DialogFooter`, class `flex min-h-0 flex-col` để thân vẫn cuộn riêng. Cùng cách với block `data-table-01`. Không cần prop hay phần con mới.
- shadcn (`examples/base/dialog-demo.tsx`, đọc ngày 30/12/2026) đặt `<form>` ngoài `DialogContent`. Nội dung hộp thoại vẽ ở cuối trang nên trong trang thật nút `type="submit"` không thuộc form nào: `button.form` là `null`, bấm không gửi (thử bằng Vitest với jsdom). Mục Khác shadcn trên trang docs nhắc điều này.
- Mẫu đặt `disablePointerDismissal`: form đang gõ dở mà bấm nhầm ra ngoài thì không mất chữ. Esc, nút X, nút Huỷ vẫn đóng.
- Lý do có mẫu này: hai trợ lý AI dựng thử trang thành viên đều phải tự nghĩ ra cách ghép form với hộp thoại vì docs chưa có.
