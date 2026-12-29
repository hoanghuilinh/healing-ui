# Slider: ánh xạ Figma, shadcn và code

Đọc [Slider 1086:534](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1086-534) (`label` false · bottom · top-floating, `mode` single · range, `style` ring · dot, `size` sm · md, `tone` brand · neutral · overlay, `isDisabled`, `showTicks`), núm [.Control handle 3287:442783](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=3287-442783) (`state` default · hover · focused · active · disabled, `type` none · text · tooltip) và shadcn Slider bản Base UI ngày 16/12/2026. Claude tự duyệt theo A13.

## Đo từ Figma

- sm: rãnh 4, núm 16, cao 16 (nhãn dưới: 48). md: rãnh 8, núm 24, cao 24 (nhãn dưới: 56). Rộng Fill.
- Rãnh bg-tertiary (overlay: bg-overlay-track, trắng 30% ở cả hai giao diện; trước 23/12/2026 là alpha-white-30, đảo màu ở giao diện tối). Đoạn tô fg-brand-primary, neutral bg-inverse-solid, overlay fg-white.
- Núm ring: nền slider-handle-bg, viền 2 slider-handle-border (neutral: bg-primary, viền fg-primary; overlay: trắng), shadow-md. Núm dot: viền 1 border-secondary (hover border-primary, shadow-lg), chấm giữa 6 (sm) hoặc 10 (md) bg-brand-control (neutral, overlay: bg-inverse-solid).
- focused: focus-ring-shadow-sm. active: shadow-lg. disabled: đoạn tô mờ 50%, núm giữ màu.
- Nhãn bottom: Text md Medium text-primary, cách núm 8. top-floating: bong bóng bg-primary_alt viền border-secondary_alt bo 8, padding 6 8, Text xs Semibold text-secondary, shadow-lg, cách núm 10.
- Vạch: 5 chấm 2 (sm) hoặc 4 (md) fg-quaternary (overlay fg-white), dàn đều, đệm 2 hai đầu, nằm dưới đoạn tô.

## Ánh xạ

| Figma | shadcn | Code | Ghi chú |
|---|---|---|---|
| mode single · range | value `[50]` · `[25, 75]` | value `50` · `[25, 75]` | Suy ra từ value. |
| style | (không) | `thumbStyle` | style là prop của React. |
| size | (không) | `size` sm · md | |
| tone | (không) | `tone` brand · neutral · overlay | |
| label | (không) | `valueLabel` none · bottom · top-floating | Tránh nhầm với nhãn trường (Field). |
| showTicks | (không) | `ticks` | Thêm cách đặt số vạch. |
| isDisabled | `disabled` | `disabled` | |
| (không vẽ) | `orientation="vertical"` | `orientation` horizontal · vertical | Xem "Thanh dọc". |
| Handle start, Handle end | Thumb | thumb tự sinh theo value | `thumbLabels` đặt tên từng núm; không có thì đọc kèm "range start", "range end" (nhóm chữ `slider`, thay chữ tiếng Anh có sẵn của Base UI). |

## Khác (có lý do)

- Núm sm 16 có lớp before đệm vùng chạm tới 24 (WCAG 2.5.8, theo ghi chú A11y trong Figma).
- Slider field (18752:600), ô số kiêm thanh trượt cho panel thuộc tính: component riêng `SliderField` (docs/mapping/slider-field.md).
- Tâm núm ở đúng vị trí giá trị (Figma: Handle start ở 0 lùi ra trái nửa núm), shadcn đặt `thumbAlignment="edge"` để núm nằm trong rãnh. Giữ theo Figma; nơi dùng đổi được bằng chính prop đó (26/12/2026, đo ở 0, 50, 100: núm chạm đúng mép rãnh).
- Hai núm: `aria-label` là tên của nhóm, mỗi núm lấy tên từ `thumbLabels`, không có thì dùng tên nhóm và đọc kèm "range start", "range end"; một núm: `aria-label` là tên của núm (25/12/2026; trước đó hai núm thì nhóm không có tên).

## Lên Stable (17/12/2026)

Claude tự duyệt theo A13. Trang so Figma và code (5 hàng, 36 mẫu): https://claude.ai/artifact/AK7x7rYb3k3ZYfnZEE2jvt
- Sửa: khoá (disabled) thì chỉ đoạn tô mờ 50%, núm giữ màu như Figma isDisabled; có test.
- Giữ có lý do: valueLabel top-floating chừa chỗ phía trên (pt 40) để bong bóng không đè nội dung; Figma để bong bóng tràn ngoài khung.
- Slider field (18752:600): đã thành component riêng, xem trên.

## Dữ liệu trống hoặc chỉ một phần tử (26/12/2026, Claude tự duyệt theo A13)

- `max` không lớn hơn `min` (chưa có dữ liệu, hoặc mọi món cùng một giá): thanh khoá, núm ở đầu rãnh. Trước đây núm biến mất vì Base UI chia cho 0. Slider field cũng vậy.
- Mảng rỗng là cả dải từ min tới max: `value={[]}` hay gặp khi bộ lọc chưa có gì.

## Khi bị khoá (26/12/2026, Claude tự duyệt theo A13)

- Núm kiểu dot, bóng của núm không đổi khi trỏ vào thanh đang khoá.

## Thanh dọc (26/12/2026, Claude tự duyệt theo A13)

- `orientation="vertical"` như shadcn (Base UI lo phím, kéo và `aria-orientation`). Trước đây truyền vào được nhưng rãnh vẫn nằm ngang. Số đo lấy từ bản ngang xoay lại (rãnh 4 hoặc 8, núm 16 hoặc 24, đoạn tô từ đáy lên). Figma vẽ thành set riêng Slider (vertical) 20939:794 (CS-349): 12 biến thể style ring, tone brand; dot, neutral, overlay đổi ở núm và đoạn tô.
- Cao sẵn 160 (shadcn: `min-h-40`), đổi bằng `className="h-…"`; rộng vừa núm nên đặt cạnh nhau được, kể cả trong Field rộng.
- Nhãn giá trị: `bottom` là chữ sau núm (bên phải, ở giao diện phải sang trái là bên trái), cách 8; `top-floating` là bong bóng ở phía còn lại, cách 10, để tay phải đang kéo không che. Thanh tự chừa bề rộng bằng chữ của hai đầu thang, nên số dài ra khi kéo không đè phần bên cạnh.
- Trên màn cảm ứng, vuốt dọc trên thanh là kéo núm, trang đứng yên. Trong ngăn kéo cũng vậy (`data-base-ui-swipe-ignore`).

## Khoảng cách nhãn tới núm (26/12/2026, Claude tự duyệt theo A13)

- Đo lại với Figma (.Control handle): chữ dưới núm cách 8, bong bóng cách 10 và cao 28. Code để lệch 1 đến 2 vì vị trí tính từ mép trong của viền núm: chữ cách 10, bong bóng cách 8 và cao 30. Đã sửa, có test.

## Chiều riêng của thanh (27/12/2026, Claude tự duyệt theo A13)

- `dir="ltr"` cho thanh tua, âm lượng trong trang rtl. Base UI đọc phím và con trỏ từ `DirectionProvider`, còn CSS đọc `dir`: prop này đặt cả hai, nên hình và thao tác luôn cùng chiều.

## Kéo trên Firefox, Safari (27/12/2026, Claude tự duyệt theo A13)

- Thanh tự giữ con trỏ lúc kéo (`holdPointer` của `lib/hold-pointer`, lý do ở `docs/ui-rules.md` mục B23). Firefox: kéo ngang qua khung nhúng (iframe) thì giá trị không đứng lại, nút nằm cạnh không tưởng là đang được trỏ vào. Safari: kéo không bôi đen chữ xung quanh.
- Thanh tua của Video player, Audio player dùng Slider nên cũng có. Slider field và Image fill picker tự vẽ thanh nên gọi cùng hàm. Trên Firefox trước đây, bấm vào thanh tua của Video player một lần là đồng hồ và núm đứng yên, sau đó chỉ rê chuột qua thanh cũng tua.

## Trong form (29/12/2026, Claude tự duyệt theo A13)

- `value` là một số thì `onValueChange` nhận một số, là mảng thì nhận mảng: `SliderProps<Value>` suy ra từ giá trị. Trước đây kiểu luôn là "số hoặc mảng", nơi dùng phải tự ép.
- `ref.focus()` vào núm đầu; `onBlur` chạy khi rời cả hai núm.
- Quy tắc chung cho mọi ô nhập: `docs/ui-rules.md` mục B30.
