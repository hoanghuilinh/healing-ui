# Color picker: bảng ánh xạ

Claude tự duyệt theo A13 (17/12/2026). Nguồn: Figma Color picker 12423:52680 (type solid-color), Color swatch 12423:52815, .Color swatch handle, .Color inputs; shadcn chưa có; tham khảo Ant ColorPicker, react-colorful (không cài).

| Tham khảo | Figma | Code | Ghi chú |
|---|---|---|---|
| Ant `value`, `onChange` | (mã HEX) | `value`, `defaultValue`, `onValueChange` "#RRGGBB(AA)" | Giá trị phát ra có #; ô nhập hiện mã không # như Figma (gõ có # vẫn nhận) |
| Ant `disabledAlpha` | Transparency slider | `alpha` mặc định true | Ô % đi kèm |
| (không có) | Colorspace 280×280 bo 8, tay nắm 20 | vùng màu vuông, slider 2 chiều | aria-valuetext theo Figma A11y |
| (không có) | Color slider (hue) cao 12 | thanh hue, slider 0 đến 360° | |
| (không có) | Icon button hút màu | nút EyeDropper, chỉ khi trình duyệt có | |
| (không có) | .Color inputs: Select định dạng + HEX + % | `formats` (hex, rgb, hsl), `defaultFormat`: select gốc + HEX hoặc 3 ô số + % | Thêm 17/12/2026 (A13); giá trị phát ra vẫn là hex |
| Ant `presets` | Saved styles: tiêu đề Saved, Link Add, Color swatch 20 | `swatches`, `swatchesAction` | Radio group, ô chọn có vòng fg-primary 2 (Figma Selected ring) |
| (không có) | showTabs (Solid, Gradient, Image) | `FillPicker` | Thêm 24/12/2026, xem mục "Đủ 12 kiểu" |
| (không có) | type minimal-picker | `variant="minimal"` | Thêm 17/12/2026 (A13): rộng 312, đệm 16, không vùng màu, ô HEX có chấm màu |
| (không có) | type palette-picker | `variant="palette"` | Thêm 22/12/2026 (A13): rộng 380, lưới 17 × 11 ô 20; WCAG 2.5.8 đạt nhờ ngoại lệ Equivalent (ô mã màu ngay dưới). Ô chọn thêm viền tối 1 ngoài vòng trắng để thấy trên ô sáng |
| (không có) | type gradient-stops, image-upload, *-swatches, sliders | `GradientPicker`, `ImageFillPicker`, các `variant` gọn | Thêm 24/12/2026, xem mục "Đủ 12 kiểu" |
| (không có) | Color swatch | `ColorSwatch` | Ô cờ khi trong suốt, viền trong alpha-black-10 |

## Lên Stable (17/12/2026)

Claude tự duyệt theo A13. Trang so Figma và code: https://claude.ai/artifact/71eDw59hcWRTYHnj9LJsvY
- Sửa: ô chọn định dạng tách riêng rộng 72, cách nhóm ô mã 12, nhãn "Hex"; ô mã hiện không # và có chấm màu 16 (cả bản đầy đủ); ô % rộng 56, "100%" liền; vòng ô màu đã chọn fg-primary (trước brand); minimal bo 12 (trước 16).
- Giữ có chủ đích: nút X góc trên của Figma solid-color do khung chứa lo (Popover của Color input). Màu mẫu của Figma là 7F56D9 ở cả mã, tay nắm và ô chọn (sửa 25/12/2026).

## Lên Stable (17/12/2026)

Color swatch (ColorSwatch, ColorSwatchItem) Stable, Claude tự duyệt theo A13. Trang so 5 hàng: https://claude.ai/artifact/7ubBgnqPEJ8TKeCij3V7uF
- Thêm ColorSwatchItem (radio có hover, focus, đã chọn như Figma); ô màu đã lưu trong Color picker dùng nó.
- type=action (dấu cộng thêm màu): `ColorSwatchAction` (25/12/2026), size sm, md, lg, xl; dấu cộng to bằng ô màu 16, 20, 24, 28, vùng bấm tối thiểu 24. Đứng cạnh nhóm radio, không nằm bên trong, vì nó chạy một hành động chứ không phải một màu để chọn.

## Color picker dropdown (18/12/2026)

Claude tự duyệt theo A13. Figma Color picker dropdown 12424:15898 thành `ColorPickerPopover` (file registry riêng `color-picker-popover`, tài liệu ở mục Dropdown trang Color picker).

| Figma | Code | Ghi chú |
|---|---|---|
| type swatch-sm, swatch-md | `trigger="swatch-sm"`, `"swatch-md"` | Ô màu 20, 28; đang mở có vòng fg-primary 2 cách ô 2 (như Color swatch selected) |
| type swatch-button | `trigger="button"` | Như Button secondary sm: cao 36, đệm 8 · 12, khe 4, ô màu 16, chữ sm Semibold text-secondary, mũi tên 16 |
| type swatch-button-link | `trigger="link"` | Ô màu 16 cách chữ 6, chữ sm Semibold text-tertiary, mũi tên 12 cách chữ 4 |
| type hex-input | `ColorInput` | Đã có |
| type select + label | `trigger="select" label` | Như Select sm có Label; tên đọc = nhãn + giá trị (aria-labelledby); `valueLabel` đổi mã thành tên màu |
| open, Dropdown alignment wrapper | Base UI Popover | Cách nút 8, mép phải thẳng mép phải nút (`align` end; select start) |
| Close button trong Color picker | `FillPickerPopover` có, `ColorPickerPopover` không | Figma đặt trên hàng tab; bảng một màu không có tab thì đóng bằng Esc, bấm ra ngoài hoặc bấm lại nút mở, focus trả về nút mở |
| showPercentageInput | `alpha` | Như ColorPicker |

Color picker modal 12427:142023: `ColorPickerModal` (file `color-picker-modal`, 22/12/2026, A13), ColorPicker palette trong hộp thoại giữa màn hình; mở thì focus ô đang chọn.

## Đủ 12 kiểu (24/12/2026)

Claude tự duyệt theo A13. Một trang tài liệu cho cả set Figma 12423:52680. Không thêm thư viện.

| Figma type | Code | Ghi chú |
|---|---|---|
| solid-color, minimal-picker, palette-picker | `ColorPicker` variant default, minimal, palette | Đã có |
| saved-swatches-md 12423:52148 | variant `swatches` (248) | Tiêu đề "Saved ▾" của Figma: `swatchesTitle` nhận một Select khi có nhiều bộ màu |
| saved-swatches-sm 12444:90655 | variant `swatches-sm` (208, ô màu 16) | Không có ô % như Figma; giá trị luôn 6 số |
| color-swatch 12423:52147 | variant `preview` (220), dấu cộng cuối hàng là `ColorSwatchAction` truyền vào `swatchesAction` | Chữ mã trên ô lớn tự đổi đen hoặc trắng theo độ sáng của màu (`inkOn`) |
| hue-slider 12423:52153, transparency-slider 12423:52152 | variant `hue`, `alpha` (312 × 52) | |
| brand-swatches 12423:52149, gray-swatches 12423:52150 | công thức: `ColorSwatchRow` + hai Link trong một khung | Cạnh tiêu đề hiện tên màu đang chọn thay cho dòng nguồn "Tailwind CSS v4.2" |
| gradient-stops 12423:52145 | `GradientPicker` | Linear, Radial, Angular (conic). Ô gõ góc cạnh tay nắm: kéo phải có cách không cần kéo (WCAG 2.5.7) |
| image-upload 12423:52146, image-selected 20873:3826 | `ImageFillPicker` | Trước và sau khi có ảnh. Chưa có ảnh thì cách đặt, xoay và các mức bị khoá vì chưa có gì để chỉnh; có ảnh thì có nút Replace, và Reset khi đã chỉnh |
| showTabs, nút X | `FillPicker`, `FillPickerPopover` | Mỗi tab nhớ giá trị riêng; tab chưa dùng bắt đầu từ màu đang chọn |

- Dữ liệu: `lib/fill.ts` (kiểu `Fill`, `Gradient`, `ImageFill`, lưu được thành JSON) và hàm đổi ra CSS; `FillView` vẽ nền theo một `Fill`, dùng được trong Server Component. Chỉnh màu ảnh là bộ lọc SVG lúc hiện, tệp gốc không đổi.
- Thanh màu: tay nắm 20 nằm trọn trong thanh như Figma nên quãng chạy chừa mỗi đầu 10; thanh hue, độ trong, gradient tính cùng một cách để màu dưới tay nắm đúng với giá trị.
- Danh sách điểm màu giữ nguyên thứ tự khi focus còn ở trong: trình duyệt bỏ focus của phần tử bị dời chỗ. Rời danh sách mới xếp lại.
- Điểm mới lấy đúng màu đang có ở chỗ đó, trộn theo độ trong như trình duyệt, nên thêm điểm không làm gradient đổi hình.
- Ảnh: `upload` trả về địa chỉ ảnh; không truyền thì dùng địa chỉ tạm của trình duyệt. Ảnh tải xong sau khi người dùng đã sang tab khác thì chỉ được nhớ, không đổi kiểu tô đang chọn. Kéo thả tự kiểm `accept` vì hộp chọn tệp lọc còn kéo thả thì không.
- Mức chỉnh ảnh đi từ giữa ra hai bên; chuột và ngón tay được hút về 0 khi tới gần giữa, phím và trình đọc màn hình thì không (đi từng nấc sẽ kẹt ở 0).
- Nền ô caro là trắng và đen 10% ở mọi giao diện như Figma: màu trong suốt nhìn như nhau dù trang sáng hay tối. Lớp phủ dưới chữ "or drag and drop" dùng `bg-overlay-control` (không đổi theo giao diện). Figma trước đây dùng alpha-black-40, ở giao diện tối thành trắng 40% nên chữ trắng mất hẳn; đã sửa ở CS-343, cùng viền tay nắm fg-quaternary.
- Trong popover: trên dưới nút đều thiếu chỗ thì khung đè lên nút để bảng hiện trọn (`sticky`, 25/12/2026; trước đó bảng 492 px bị ép còn 300 px trên điện thoại, mà vùng kéo màu lại giữ mất thao tác vuốt để cuộn). Màn hẹp hoặc thấp hơn cả bảng thì bảng co lại và cuộn bên trong. Bảng màu của một điểm nằm bên cạnh bảng gradient ở màn rộng, nằm đè lên ở điện thoại để hiện trọn.
- Trong Drawer: mọi vùng kéo có `data-base-ui-swipe-ignore`, không thì vuốt là kéo cả ngăn.

## Vẽ đúng ngay từ máy chủ (25/12/2026, Claude tự duyệt theo A13)

- Nút hút màu chỉ có ở trình duyệt hỗ trợ (`EyeDropper`), nên chỉ hiện sau khi JavaScript chạy. Hàng chứa nút cao sẵn 36: bảng màu không cao thêm 24 px (kiểu `alpha={false}`), phần bên dưới không bị đẩy. Trình duyệt không có nút thì thanh màu nằm giữa hàng 36.

## Trong form, khi khoá (25/12/2026, Claude tự duyệt theo A13)

- `name` có ở Color picker, Gradient picker, Image fill picker, Fill picker và hai bản popover. Màu gửi mã màu; kiểu tô gửi đúng dữ liệu của `value` dạng JSON; chưa có ảnh thì gửi chuỗi rỗng. `ImageFillPicker` có `required`.
- Khoá: khung mờ một lần, phần bên trong rời khỏi thứ tự Tab. Nhóm vẫn có tên và đọc được giá trị (mã màu) để người dùng trình đọc màn hình biết đang chọn gì.
- Bản popover `trigger="select"` nằm trong Field thì dùng nhãn của Field, không vẽ thêm nhãn riêng; rộng theo nội dung.

## Khi bị khoá (26/12/2026, Claude tự duyệt theo A13)

- Nút mở của ColorPickerPopover khoá (ô màu, nút, link): trỏ hay nhấn vào không đổi màu.

## Safari (27/12/2026, Claude tự duyệt theo A13)

- Kéo trong vùng màu, thanh màu, thanh trong suốt không bôi đen chữ xung quanh (`holdPointer` của `lib/hold-pointer`, lý do ở `docs/ui-rules.md` mục B23).
- Đang gõ dở mã màu mà khung đóng (Esc): chữ gõ dở bỏ đi, màu giữ nguyên, như Chrome. Trước đó ô tự ghi lúc khung đóng (`leftByClosing`, B23).

## In ra giấy (29/12/2026, Claude tự duyệt theo A13)

Khung chọn màu đang mở (popover, hộp thoại) không in, trang phía sau vẫn in đủ. `ColorPicker` đặt thẳng trong trang thì in như thường.

## Trong form (29/12/2026, Claude tự duyệt theo A13)

- Nhập lại thì màu về đầu, cách viết mã (HEX, RGB, HSL) giữ như người dùng đang chọn: danh sách đó không thuộc form nào (`form=""`). Không có `form=""` thì trình duyệt đưa chữ trong danh sách về HEX còn các ô vẫn là RGB.
- `value=""` giữ màu cuối cùng: đặt sẵn một màu mặc định cho ô này. Ảnh đang tải lên của `ImageFillPicker` bị bỏ khi form nhập lại.
- Thêm `onBlur` cho `ColorPickerPopover`, `FillPickerPopover`: chạy khi rời cả nút lẫn bảng màu.
- Quy tắc chung cho mọi ô nhập: `docs/ui-rules.md` mục B30.
