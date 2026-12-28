# Input OTP: ánh xạ Figma, shadcn và code

Đọc [Input OTP 1106:66757](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1106-66757) (`size` sm · md · lg, `digits` 4 · 6, `invalid`; tên khác Verification code input), shadcn Input OTP bản Base UI và Base UI OTPField ngày 17/12/2026. Claude tự duyệt theo A13.

## Đo từ Figma

- Ô vuông 46, 80, 96 px (sm, md, lg); bo lg (10) ở sm, xl (12) ở md, lg; chữ display-sm, display-lg, display-xl.
- Khe giữa ô 8, 12, 12; digits=6 có gạch ngăn giữa hai nhóm 3 ở mọi size, màu text-quaternary.
- Ô trống hiện "0" mờ khi focus (brand nhạt), viền 2 px border-brand; ô đã nhập viền 2 px; invalid: viền và chữ màu lỗi.
- [A11y] của set: nhóm role=group tên theo nhãn; mỗi ô inputmode numeric, autocomplete one-time-code; dán cả mã vào ô đầu tự chia.

## Ánh xạ

| Figma | shadcn | Code | Ghi chú |
|---|---|---|---|
| Input OTP | `InputOTP` (input-otp lib) | `InputOTP length size invalid` | Code dùng Base UI OTPField, không thêm thư viện. |
| digits 4 · 6 | `maxLength` | `length` | Tên của Base UI; không giới hạn 4, 6. |
| (gạch ngăn) | `InputOTPSeparator` | `InputOTPSeparator` | Tự chèn khi length 6 và không truyền children. |
| (nhóm) | `InputOTPGroup` | `InputOTPGroup` | |
| .Mega input field base | `InputOTPSlot` | `InputOTPSlot index` | |
| invalid | `aria-invalid` | `invalid` | Truyền xuống ô qua context. |
| showLabel, showHint | (Field) | `Field`, `FieldLabel`, `FieldDescription`, `FieldError` | Nhãn và gợi ý là component riêng. |

## Khác (có lý do)

- Không truyền children thì tự dựng ô (và gạch khi 6 ô): dùng thường gặp chỉ cần một dòng.
- Ô thứ 2 trở đi có aria-label "Character n of total" (đổi bằng `slotLabel`); ô đầu lấy tên nhãn của nhóm.
- Khung hẹp hơn tổng bề rộng các ô thì ô hẹp lại đều nhau, giữ chiều cao (sm 6 ô ở màn 320; md, lg ở màn 375). Vẫn khuyên dùng sm trên mobile.

## Lên Stable (17/12/2026)

Claude tự duyệt theo A13. Trang so Figma và code (4 hàng, 12 mẫu): https://claude.ai/artifact/EwHZBmw3NriBHFiFw3krnq
- Khớp từng px ở 4 và 6 ô, cả 3 cỡ; lỗi chỉ lệch khử răng cưa góc bo ô sm. Không đổi code.

## Phải sang trái, chữ số của bàn phím khác (27/12/2026, Claude tự duyệt theo A13)

- Mã đọc từ trái sang phải ở mọi ngôn ngữ, như số điện thoại, số thẻ (Apple, Wikimedia Codex, Material đều giữ thứ tự chữ số). Hàng ô vẫn đứng ở đầu dòng của trang, phím mũi tên đi theo thứ tự ô nhìn thấy. Ví dụ `input-otp-rtl` của shadcn xếp ô từ phải sang trái.
- Base UI chỉ nhận `\d`, nên chữ số tiếng Ả Rập (٠١٢), Ba Tư (۰۱۲), toàn khổ (０１２) gõ, dán hay ghép bằng bộ gõ đều mất. Healing đổi về 0 đến 9 trước khi Base UI đọc ô. `validationType="none"` giữ nguyên chữ gõ vào.

## Dán trên Firefox (27/12/2026, Claude tự duyệt theo A13)

- Dán mã viết bằng chữ số Ả Rập, chữ số toàn khổ: Firefox bỏ qua `clipboardData` đưa vào lúc tạo sự kiện dán nên ô vẫn trống. Nay gán thẳng vào sự kiện.
