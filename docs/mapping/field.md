# Field: bảng ánh xạ prop (A11 bước 1 đến 3)

Đọc set [Field 16465:7362](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=16465-7362) (2 biến thể `invalid`, slot `control`, 2 chỗ dùng) và base [.Hint text 17185:2753](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=17185-2753) (20 biến thể, 1.618 chỗ dùng) ngày 14/12/2026.

**Trạng thái: Aligned** (Linh duyệt trang so sánh Field và Input group 14/12/2026, 16 mục; code `registry/healing/ui/field.tsx`, docs `/docs/components/field`, test `tests/field.spec.ts`). Input group (mục 10 đến 16): [bảng riêng](input-group.md).

## API

```tsx
<Field invalid={!!error} size="md">
  <FieldLabel required>Email</FieldLabel>
  <Input type="email" required />
  <FieldDescription>Dùng để đăng nhập.</FieldDescription>
  <FieldError>{error}</FieldError>
</Field>
```

| Figma | Kiểu | Code | Ghi chú |
|---|---|---|---|
| Field `invalid` | VARIANT | `<Field invalid>` | Base UI Field.Root; `data-invalid`, `data-disabled` cho Label, Input đổi màu |
| Field slot `control` | SLOT | children | Input và control Base UI tự nối nhãn, gợi ý, lỗi |
| Field nested Label | INSTANCE | `FieldLabel` | Label của Healing qua Base UI Field.Label |
| Field `showHint` | BOOLEAN | có `FieldDescription` là hiện | |
| .Hint text `invalid=false` | VARIANT | `FieldDescription` | `text-tertiary`; `icon` hiện circle-info `fg-quaternary` |
| .Hint text `invalid=true` | VARIANT | `FieldError` | `text-error-primary`; icon circle-warning `fg-error-secondary` bật sẵn |
| .Hint text `size` sm · md · lg · xl | VARIANT | `size` trên Field (truyền xuống) hoặc từng phần | Text xs, sm, md, lg; cách icon 4 (sm), 6; icon 16 (sm, md) · 20 (lg, xl) |
| .Hint text `tone` warning · success | VARIANT | `FieldDescription tone` | Luôn có icon (TypeScript chặn tắt): triangle-warning, circle-check |
| .Hint text `surface` on-brand | VARIANT | `FieldDescription surface="on-brand"` | Chỉ với tone default |
| .Hint text `showIcon` | BOOLEAN | `icon` | FieldError mặc định true |
| (không có) | | `orientation` vertical · horizontal · responsive | Như shadcn |
| (không có) | | `FieldSet`, `FieldLegend`, `FieldGroup`, `FieldContent` | Base UI Fieldset; FieldGroup gap 20 (`spacing-3xl`); FieldContent gap 2, bằng 0 khi cạnh Checkbox, Radio, Switch cỡ sm |

## Hành vi

- Khung dọc, gap 6 (`spacing-sm`) theo Figma.
- FieldError hiện khi Field có `invalid`, khi ô không qua kiểm tra của trình duyệt hoặc `validate`, hoặc theo `match`.
- Field ngang, nhãn dài xuống dòng (22/12/2026): Checkbox, Radio, Switch canh theo chân chữ của dòng đầu (`items-baseline` và một ký tự vô hình trong ô), đúng như Figma canh trên và lùi 2 px. Nhãn một dòng không đổi. Ô và nhãn dùng cùng cỡ: `Checkbox size="md"` đi với `FieldLabel size="md"`.
- `FieldDescription aside` (thêm 14/12/2026 cho Input group mục 15): phần canh phải cùng hàng gợi ý, ví dụ bộ đếm ký tự (Figma Input `showCharacterCounter`). Nằm trong phần mô tả nên được đọc kèm; bộ đếm tự đặt `aria-live="polite"` khi gần chạm giới hạn.
- Khi FieldError đang hiện, FieldDescription được gỡ khỏi trang (dòng lỗi thay chỗ, như Figma). Không ẩn bằng CSS: aria-describedby vẫn đọc phần tử bị ẩn. `keepDescription` để giữ.

## Khác shadcn

shadcn Field là `div` tự viết, người dùng tự đặt id. Healing bọc Base UI Field, thêm tone, icon, size, on-brand cho gợi ý; không có FieldTitle (dùng Label) và FieldSeparator (dùng Separator có children).

## Lên Stable (17/12/2026)

Trang so Figma và code 2 hàng (không gợi ý, có gợi ý; mỗi hàng invalid false, true): https://claude.ai/artifact/HR9HdskNSuXWDPw1KWF5Nu. Khớp. Lệch đã biết: slot `control` trong Figma cao cố định 40 trong khi ô mẫu là Input xs (32), nên gợi ý bên Figma thấp hơn 8 px (code theo chiều cao thật của ô); icon lỗi trong ô chỉ có ở Input group. Claude tự duyệt theo A13.

## Lên Stable (17/12/2026)

.Hint text (FieldDescription, FieldError) Stable, Claude tự duyệt theo A13. Trang so 5 kiểu × 4 cỡ: https://claude.ai/artifact/3cWYLiDC8TGJQN1e2w89vr
- Sửa: icon cỡ lg, xl 20 như Figma (trước 16).
- Giữ: icon warning, success tô màu cùng tông chữ; Figma để xám (FB-84 đề xuất sửa Figma).

## Cú bấm không trượt khỏi nút (24/12/2026)

Claude tự duyệt theo A13. Kiểm tra lúc rời ô (`validationMode="onBlur"`): nhấn chuột vào nút Gửi là ô mất focus, dòng lỗi hiện ra trước lúc nhả chuột và đẩy nút xuống, trình duyệt không tính là đã bấm nút. Field giữ nguyên chiều cao (`data-held`) từ lúc nhấn tới lúc nhả chuột, chỉ khi cú bấm nằm ngoài trường đang focus. Nơi dùng không phải làm gì.

## Vẽ đúng ngay từ máy chủ (25/12/2026, Claude tự duyệt theo A13)

- Field có cả gợi ý và lỗi: CSS ẩn gợi ý ngay trong HTML từ máy chủ. Trước đó hai dòng cùng hiện rồi một dòng biến mất.

## 25/12/2026: mọi loại ô nhập nối đúng với Field

Claude tự duyệt theo A13. Trước đó mọi control Base UI nằm trong một Field nhận chung một id, nên component có nhiều phần thì nhãn chỉ trỏ vào phần đầu: bấm nhãn Rating là chọn sao đầu tiên và mất điểm đang có, Select trong Input group trùng id với ô nhập, form nhận nhầm giá trị (đơn vị tiền thay cho số tiền, năm trên lịch thay cho ngày). Tìm ra nhờ trang thử có đủ 60 loại ô nhập trong Field, đọc qua cây trợ năng của trình duyệt và in ra đúng những gì Form nhận.

`registry/healing/lib/field-scope.ts` quyết phần nào nhận nhãn, gợi ý, lỗi và giá trị:

| Loại | Phần nhận nhãn, gợi ý, lỗi | Form nhận | Bấm nhãn |
|---|---|---|---|
| Input, Textarea, Password, Number input, Color input, Search bar | ô gõ | giá trị của ô | focus ô |
| Input group có Select, Tag input có Select | ô gõ; Select giữ tên riêng, gửi riêng | giá trị của ô gõ | focus ô gõ |
| Tag input | ô gõ | các thẻ, cách nhau dấu phẩy | focus ô gõ |
| Input OTP | nhóm | cả mã | focus ô đầu |
| Date input, Time picker | ô gõ (khoảng ngày: nhóm) | ISO: `2026-10-08`, `2026-10-08T09:30`, `09:30`, khoảng `a/b` | focus ô đầu |
| Date picker, Color picker popover, Fill picker popover | nút mở, tên đọc là nhãn rồi tới giá trị | ISO, mã màu, kiểu tô dạng JSON | focus nút, không mở |
| Calendar, Time slot picker | nhóm | ISO (nhiều ngày cách nhau dấu phẩy) | focus ngày, giờ đang chọn |
| Color picker, Gradient picker, Image fill picker, Fill picker | nhóm | mã màu, kiểu tô dạng JSON | focus phần đầu |
| Radio group, Rating, Segmented control, Color swatch, Time slot, Checkbox group | nhóm | lựa chọn | focus lựa chọn đang có, không đổi |
| Toggle group, Chip group | nhóm | các giá trị cách nhau dấu phẩy | focus nút đầu |
| Slider một núm | núm | số | focus núm |
| Slider hai núm, Slider field | nhóm, núm đọc thêm gợi ý | số, hoặc hai số | focus núm đầu |
| Rich text editor | ô soạn | HTML | focus ô soạn |
| Wheel picker, File upload, Image upload | nhóm, vùng thả, nút Upload | không gửi (`name` trên từng cột Wheel picker; tệp do nơi dùng giữ) | focus phần đầu (File upload: mở hộp chọn tệp) |

- Phần có kiểu chọn riêng nằm trong một lựa chọn (ô chữ cạnh "Khác") không nhận gì của Field bên ngoài: bọc Field riêng thì có tên và giá trị riêng.
- Field nằm trong Field hoặc FieldSet đang khoá cũng khoá theo. Khoá Field thì mọi phần bên trong khoá, kể cả nút phụ, và rời khỏi thứ tự Tab.
- Khung bị khoá chỉ mờ một lần: quy tắc nằm ở class `opacity-50` của bộ token, phần khoá nằm trong khung khoá không mờ thêm (docs/ui-rules.md B2). Figma theo sau ở CS-346.
- Đứng riêng, không có Field: `aria-label`, `aria-labelledby`, `aria-describedby` đặt lên component tới đúng phần người dùng chạm vào. `Label htmlFor` trỏ tới được ô gõ, Native select, Checkbox, Switch, nút của Date picker, Time picker, Color picker popover, File upload; không trỏ được tới nhóm (trình duyệt chỉ nối thẻ label với một ô), khi đó dùng Field hoặc `aria-labelledby`.
- shadcn: mỗi control tự đặt `id`, `aria-describedby`, `aria-invalid` bằng tay. Healing giữ được cách đó; Field chỉ làm thay phần nối.
- Test: `tests/field-controls.spec.ts` (tên, gợi ý, bấm nhãn, giá trị gửi, mở đóng cửa sổ chọn, khoá, lỗi, bắt buộc), `tests/ids.ts` quét id lặp và id không trỏ tới đâu trên mọi trang.

## In ra giấy (29/12/2026, Claude tự duyệt theo A13)

Nhãn, ô nhập, gợi ý, lỗi của một Field không bị tách sang hai tờ (`print:break-inside-avoid`).

## Đoạn văn, liên kết trong ô chữ (29/12/2026, Claude tự duyệt theo A13)

- Thẻ `a` trần trong `FieldDescription`, `FieldError` có gạch chân, như shadcn. Quy tắc chung: ui-rules B29.

## Trong form (29/12/2026, Claude tự duyệt theo A13)

Đo bằng ba thư viện thật (React Hook Form 7.94, TanStack Form 1.33, Formisch 1.2) và form của Base UI, mỗi loại ô một lần, ngoài repo. Docs: nhóm Forms trên website.

| Việc | Trước | Nay |
|---|---|---|
| Thư viện đưa con trỏ tới ô sai (`ref.focus()`, hoặc tìm `[aria-invalid=true]`) | 18 trên 38 loại ô không nhận với React Hook Form, 16 loại với TanStack Form | cả 38 loại |
| `onBlur` | 4 loại không báo, 6 loại báo khi con trỏ còn ở trong ô, Select báo ngay lúc mở danh sách | một lần, khi con trỏ rời cả ô, kể cả phần nổi |
| Form nhập lại (nút `type="reset"`, `form.reset()`, React sau mỗi action) | 50 trên 60 loại ô đứng yên, 12 loại hiện một đằng gửi một nẻo | ô nào giữ giá trị cũng về `defaultValue` |
| Câu lỗi sau khi nhập lại | còn nguyên trên form đã trống | mất theo |

- Bấm Esc trong ô chữ của danh sách, bảng màu, lịch đang mở: chưa tính là rời ô, ở mọi trình duyệt. Trên Safari Base UI bỏ focus khỏi ô chữ đó ngay lúc phần nổi bắt đầu đóng, đóng xong mới đưa về nút mở; bản đầu của phần này báo rời ô trong khoảng giữa, ở 7 loại ô. Người dùng đi hẳn sang chỗ khác trong khoảng đó thì ô vẫn báo.
- `FieldError errors`: mảng lỗi của thư viện (chuỗi, đối tượng có `message`, chỗ trống), như `errors` của shadcn và nhận thêm chuỗi. Một câu là một dòng, nhiều câu thành danh sách, câu trùng hiện một lần, không có câu nào thì giữ gợi ý.
- `children` của FieldError là `false`, `null`, `""` hoặc mảng toàn những thứ đó thì coi như không truyền: viết `{error && "…"}` mà chưa có lỗi thì câu của trình duyệt vẫn hiện, không còn dòng chỉ có icon.
- Ô tự báo sai (chữ gõ vào Date input, Time picker, Color input không đọc được) thì Field hiện câu của ô ngay khi rời ô, không đợi lúc gửi, và câu đó đứng trước câu của thư viện: thư viện chỉ biết ô chưa có giá trị.
- Lỗi từ máy chủ (`errors` của Form) còn lại chừng nào giá trị bị từ chối còn trong ô. Action trả lại `values` thì giữ được cả hai.
- Khác shadcn: mẫu của họ không truyền `ref`, `onBlur` cho Select, Radio group, Checkbox, Switch, và Base UI không theo form nhập lại (có hẳn một bài thử cho Switch nói vậy). Radix, React Aria, Headless UI, Ark UI đều cho ô về giá trị đầu; ba thư viện đầu còn gọi `onValueChange`, Healing thì không, như ô của trình duyệt: form đã có `onReset`.

Giới hạn đã chấp nhận: Select, Combobox không có `name` và đứng ngoài Field thì không theo form nhập lại (nó cũng không gửi gì); ô ghép mất lỗi máy chủ khi action không trả lại `values`; nhập lại xong, form kiểu `onSubmit` kiểm ngay khi gõ tiếp (Base UI vẫn nhớ là đã gửi một lần); ô đang tải ảnh dở thì bỏ ảnh đó.

Test: `tests/form-library.spec.ts` (thư viện thu nhỏ, mọi loại ô), `tests/form-reset.spec.ts` (ba đường nhập lại, bấm chuột và chạm), `tests/field-controls.spec.ts` (chữ không đọc được).

## Mỗi lúc một câu lỗi (30/12/2026, Claude tự duyệt theo A13)

743. Ô vừa vướng luật của trình duyệt vừa vướng `validate` thì chỉ hiện một câu. Dòng viết riêng cho luật của trình duyệt (`match="valueMissing"`, `"typeMismatch"`…) đứng trước; dòng `match="customError"` và dòng không có `match` (câu của `validate`, thư viện form, máy chủ) nhường chỗ. `match={true}` không nhường: nơi dùng đã nói rõ là luôn hiện.

- Gặp khi nào: lúc rời ô, Base UI chỉ chạy `validate` khi ô đã qua luật của trình duyệt. Từ lần gửi đầu thì nó chạy cả hai (`useFieldValidation.js`, `shouldValidateOnChange`), nên hai `match` cùng đúng và hai dòng cùng hiện. Hai trợ lý AI dựng thử cùng một form đều ra hai câu giống nhau dưới ô email.
- Vì sao câu của trình duyệt trước: đó là thứ tự Base UI dùng lúc rời ô, và để trống hay sai dạng thì phải sửa trước khi luật riêng có nghĩa.
- Ô không có dòng `match` nào cho luật của trình duyệt thì như cũ.
- Dòng nhường chỗ còn lại một phần tử rỗng mang `id`, vì Base UI nối `aria-describedby` tới nó; để chữ ẩn trong đó thì trình đọc màn hình vẫn đọc.
- Giới hạn đã chấp nhận: hai dòng cùng viết cho luật của trình duyệt (`tooShort` và `patternMismatch`) mà cùng đúng thì vẫn hiện cả hai.
- shadcn: `FieldError` không có `match`, chỉ hiện thứ nơi dùng đưa vào.

Test: `tests/form-library.spec.ts` (mỗi lúc một câu lỗi), trang thử `/review/form-library/errors`. Mẫu trong docs: `#own-rule`.
