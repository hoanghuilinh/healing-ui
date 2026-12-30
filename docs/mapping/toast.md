# Toast: ánh xạ Figma, shadcn và code

Đọc [Toast 13766:2045](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=13766-2045) (`intent` neutral · information · error · warning · success, `style` filled · dark · light · stroke, `size` sm · md · lg; `showIcon`, `showDescription`, `showActions`, `showSecondaryAction`, `showClose`) và shadcn Sonner bản Base UI ngày 17/12/2026. Claude tự duyệt theo A13.

## Đo từ Figma

- Rộng 390. sm: cao 32, padding 4 8, khoảng cách 8, bo 8, Text xs Regular, icon 16, Link xs. md: cao 36, padding 6 8, Text sm Regular, icon 20, Link sm. lg: padding 12 12 16 12, khoảng cách 12, bo 12; tiêu đề Text sm Medium, mô tả Text sm Regular cách 4; hàng hành động cách 10, Link sm, dấu ∙ giữa hai hành động. shadow-xl.
- filled: nền *-solid (neutral bg-secondary-solid), chữ và icon trắng, Link white, nút X dark-background.
- dark: nền bg-primary-solid, chữ trắng, icon fg-*-secondary (neutral fg-quaternary).
- light: nền bg-*-secondary (neutral bg-quaternary), chữ text-primary, icon fg-*-secondary (neutral fg-secondary), Link gray, nút X base.
- stroke: nền bg-primary viền border-secondary, mô tả text-tertiary, icon fg-*-primary.
- Icon: neutral sparkle-2-fill (đổi được), information circle-info-fill, error circle-warning-fill, warning triangle-warning-fill, success circle-check-fill.

## Ánh xạ

| Figma | shadcn | Code | Ghi chú |
|---|---|---|---|
| Toast (set) | `Toaster` từ ui/sonner, hoặc ui/toast (Base UI Toast) | `Toaster`, `toast()`, `ToastView` từ ui/toast | Tên chức năng, không theo tên thư viện. |
| intent | `toast.success` … | `intent` hoặc `toast.info`, `toast.success`, `toast.warning`, `toast.error` | |
| style | (không) | `variant` | style là prop của React. |
| size | (không) | `size` sm · md · lg | Code mặc định md (Figma ghi "thường dùng md"). |
| showDescription + description | `description` | `description` (chỉ lg) | |
| showActions + Primary action | `action` | `action` { label, onClick, href } | Bấm xong tự đóng. |
| showSecondaryAction | `cancel` | `secondaryAction` (chỉ lg) | |
| showClose | `closeButton` | `closable` | |
| icon | `icon` | `icon` | |

## Khác (có lý do)

- Có hành động thì mặc định không tự ẩn (WCAG 2.2.1, theo ghi chú A11y của Figma); sonner mặc định 4 giây, Healing 5 giây.
- Vùng Toaster nằm ngoài bố cục (khung `absolute`, không z-index): đặt trong hàng, cột có gap cũng không ăn mất một khe, toast vẫn nằm trên mọi lớp nổi.
- Vùng Toaster là aria-live polite; chỉ error thêm role alert (tránh đọc hai lần với status).
- Đóng toast khi focus đang ở trong đó thì trả focus về chỗ cũ (24/12/2026). sonner chỉ trả khi cả danh sách biến mất; còn toast khác là focus rơi về đầu trang.
- `id` của nơi dùng không đưa thẳng cho sonner (24/12/2026): sonner gỡ toast theo id 200 ms sau khi đóng, nên hiện lại đúng id trong lúc đó thì toast mới mất theo (mất cả nút Undo). Giờ mỗi lần hiện sau khi đóng là một toast mới.
- Khoảng cách tới đáy tính từ mép trên của vùng an toàn iPhone hoặc của thanh cố định (`--toast-inset-bottom`, trang tự đặt): toast không che Tab bar, thanh chọn nhiều hàng.
- light: Link gray đổi sang text-secondary vì text-tertiary trên nền success-secondary ở chế độ tối chỉ đạt 3,5:1 (axe). Đề xuất Figma: FB ghi ở FIGMA_FEEDBACK.
- Notification (1135:618): `toast.notification()` và `NotificationView` (17/12/2026); type image làm ngày 24/12/2026.
- Snackbar (17018:7843, 18/12/2026, Claude tự duyệt theo A13): `toast.snackbar(message, { action, closable, duration })` và `SnackbarView`. Hình theo Figma: rộng 361, cao 48 (hai dòng 68), nền bg-inverse-solid, bo 4, đệm trái 16 phải 4, nút cao 48. Hành vi: có hành động giữ 10 giây (WCAG 2.2.1), không thì 5 giây; bấm hành động là đóng. Figma `lines` không thành prop: chữ dài tự xuống dòng (nên gọn trong hai dòng; dài hơn thì khung cao thêm, không cắt, vì thông báo tự ẩn thì không đọc lại được ở đâu: 28/12/2026). Trang duyệt `review-out/snackbar`: ba hàng lệch dưới 170 px (khử răng cưa).

## Lên Stable (17/12/2026)

Claude tự duyệt theo A13. Trang so Figma và code 12 hàng (4 style × 3 size, mỗi hàng 5 intent): https://claude.ai/artifact/JdP8YQNJ3swqWjREFCxj32

- Sửa: stroke viền vẽ phía trong (inset-ring), cao 32, 36 như Figma (trước 34, 38); dark mô tả text-white độ mờ 72%; light nút X icon fg-primary.
- Giữ khác có lý do: light Link text-secondary để đạt 4,5:1 ở chế độ tối (FB-73).

## Notification (17/12/2026)

Gộp vào Toast (bảng mapping): `toast.notification(title, options)` hiện qua cùng Toaster; `NotificationView` vẽ tĩnh (trung tâm thông báo).
- Khung: rộng 400, bg-primary_alt, viền trong border-secondary_alt, bo xl, shadow-lg, đệm 16; nút X sm cách góc 8; chữ chừa 32 bên phải.
- intent brand, success, warning, error: Featured icon outline md, cách chữ 8, chữ lùi 2. gray: modern, cách 16. avatar (Avatar 40) kèm time text-quaternary. progress: thanh md, chữ dưới canh phải (progressText), glyph cloud-upload.
- Tiêu đề nên gọn trong hai dòng, dài hơn vẫn hiện đủ (28/12/2026, trước cắt sau dòng thứ hai); hành động phụ (Link gray) trước hành động chính (Link color), cách 12.
- breakpoint mobile: cùng bố cục co theo bề rộng (Figma 377 chỉ cao hơn vì chữ xuống dòng).
- Có hành động hoặc tiến độ thì không tự ẩn (WCAG 2.2.1). error là role alert.
- Stable, Claude tự duyệt theo A13: trang so 8 type khớp (lệch chỉ khử răng cưa chữ) https://claude.ai/artifact/HA6aJ3zmYdxThDfm3zDbAE. Figma CS-128.

## Notification có ảnh, chồng toast, phím Tab (24/12/2026)

Claude tự duyệt theo A13.

- `image` thay icon và avatar. Figma có hai bố cục theo breakpoint; code đổi theo bề rộng của chính thẻ: từ 448 thì ảnh 160 cao hết thẻ ở bên trái (thẻ rộng tới 496, cao ít nhất 128), hẹp hơn thì chữ, ảnh cao 160 bo 6, hành động từ trên xuống. Nhờ vậy dùng được trong cột thông báo hẹp trên máy tính.
- Trong Toaster (danh sách rộng 390) riêng thông báo có ảnh rộng 496, bám cùng mép với các toast khác.
- Viền border-image trên ảnh có ở cả hai bố cục: ảnh nền trắng trên thẻ trắng thì mất mép.
- Chồng đang thu gọn: thẻ nằm sau cao bằng toast trên cùng, nội dung phủ bằng màu nền của thẻ. sonner chỉ ẩn nội dung của toast mặc định của nó; toast tự vẽ cao hơn thì lòi chữ ra dưới toast trên cùng.
- Tab vào một toast thì chồng mở ra và ngừng đếm giờ, như khi rê chuột: sonner chỉ làm vậy với chuột và Alt+T. Trước đó nút của toast nằm sau bị che (WCAG 2.4.11) và toast tự ẩn ngay lúc đang focus (WCAG 2.2.1). Esc thu chồng lại, trả focus về chỗ cũ.

## So lại với shadcn (26/12/2026, Claude tự duyệt theo A13)

Nguồn: `apps/v4/registry/bases/base/ui` của shadcn (không đổi từ 25/11/2026). shadcn có thêm Toast trên Base UI Toast (`toast.add`, `createToastManager`) cạnh Sonner.

- Giữ sonner: API `toast(…)` đang Stable, cách gọi giống Sonner của shadcn; hành vi đã sửa ở gốc (trả focus, Tab vào chồng, id hiện lại) đều có test. Đổi sang Base UI Toast là đổi API phá vỡ.
- Lúc so còn thiếu `toast.promise` và kiểu đang chạy (loading): đã làm, xem mục cuối.

## Việc đang chạy (26/12/2026, Claude tự duyệt theo A13)

`loading` (vòng quay thay icon, không tự ẩn), `toast.loading(title, options)`, `toast.promise(work, { loading, success, error })`.

- Figma không thêm biến thể: vẽ bằng intent neutral, icon thay bằng vòng quay của Button (8993:429278), cùng cỡ và cùng màu với icon của kiểu đó; trang Toast có ví dụ từ lúc chạy tới lúc có kết quả (CS-349).
- Một toast đổi nội dung tại chỗ, không đóng rồi mở toast khác: chỗ đứng trong chồng, focus ở nút X đều giữ nguyên. Màu nền chuyển trong 200 ms; đang bật giảm chuyển động thì đổi ngay.
- Cách gọi giống Sonner và Base UI Toast. Khác có lý do:
  - `error` bắt buộc (sonner cho bỏ). Hỏng mà toast chỉ biến mất thì trông như đã xong. `success` bỏ được: xong thì toast đóng lại.
  - Mỗi trạng thái nhận chuỗi, hoặc `{ title, description, action, intent… }`: nút "Thử lại" thuộc về lúc hỏng, "Mở tệp" thuộc về lúc xong, nên không nhận `action`, `description` chung cho cả ba.
  - Trả về promise của việc đó như Base UI (sonner trả id kèm `unwrap`): `await toast.promise(…)` có giá trị, việc hỏng thì lỗi vẫn ném ra ở nơi await. Không await thì không để lại lỗi "unhandled rejection".
- Máy chủ trả 4xx, 5xx là hỏng (như sonner): `fetch` không báo lỗi trong trường hợp này. Hàm ném lỗi trước khi kịp trả promise cũng là hỏng.
- Người dùng đóng toast lúc đang chạy: kết quả vẫn hiện bằng toast mới. Họ đóng vì đã đọc xong câu "đang chạy", không phải vì không cần biết kết quả.
- Sửa kèm: id do `toast()` tự sinh giờ dùng được để thay nội dung (`const id = toast.loading(…)`, rồi `toast.success(…, { id })`). Trước đây chỉ id tự đặt mới thay được, dùng id trả về thì hiện thêm một toast thứ hai còn toast đầu ở lại.

## Trang viết từ phải sang trái (27/12/2026, Claude tự duyệt theo A13)

- Không đặt `position` thì toast ở góc cuối dòng: `bottom-right`, ở trang rtl là `bottom-left`. Sonner và shadcn giữ `bottom-right` ở mọi trang. Giá trị tự đặt là góc thật của màn hình.

## In ra giấy, chính sách bảo mật (29/12/2026, Claude tự duyệt theo A13)

- Toast không in: phần tử `fixed` được vẽ lại ở mỗi tờ, đè lên chữ.
- sonner tự chèn CSS bằng thẻ `style`, không có cách truyền nonce. Website có CSP chặt thì nạp `sonner/dist/styles.css` ở layout: cùng một CSS, dạng tệp (docs, trang Installation).

## Giờ của Notification (30/12/2026, Claude tự duyệt theo A13)

- `time` đứng cuối dòng tiêu đề như Figma (tiêu đề giãn hết phần còn lại); tiêu đề dài, không còn chỗ thì giờ xuống dòng dưới.
