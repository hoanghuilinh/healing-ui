# Password input: ánh xạ Figma, shadcn và code

Đọc [Password strength 17018:7826](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=17018-7826) (`strength` empty · weak · fair · good · strong; showChecklist; label), Input (ô mật khẩu có nút mắt, xem `docs/mapping/input-group.md` mục 13) và ví dụ mật khẩu của shadcn Input group ngày 17/12/2026. Claude tự duyệt theo A13.

## Quyết định tách trang

Bảng mapping trước ghi "gộp vào Input". Tách thành trang Password input (17/12/2026, Claude tự duyệt theo A13): ô có nút mắt và thước đo là API riêng, dùng nhiều trong form đăng ký, cần đúng a11y (aria-pressed, aria-describedby, aria-live chậm). Dựng trên Input group nên không lặp style. Tương tự Mantine PasswordInput.

## Đo từ Figma

- Rộng 320 (kéo giãn theo ô); xếp dọc, khe 8.
- Thước đo: 4 vạch cao 4, bo tròn, khe 4; chưa sáng bg-quaternary; weak 1 vạch bg-error-solid, fair 2 vạch bg-warning-solid, good 3 và strong 4 vạch bg-success-solid.
- Dòng chữ: "Password strength:" Text sm Regular text-tertiary, mức độ Text sm Semibold text-secondary, khe 4.
- Điều kiện: khe 4; icon 16 (đạt check fg-success-primary, chưa đạt xmark fg-quaternary), khe 6; chữ Text sm, đạt text-secondary, chưa đạt text-tertiary.

## Ánh xạ

| Figma | shadcn | Code | Ghi chú |
|---|---|---|---|
| Input type=password + nút mắt | ví dụ Input group | `PasswordInput` | Nút mắt aria-pressed, tên giữ nguyên. |
| Password strength | (không) | `PasswordStrength` | |
| strength (5) | (không) | `strength` 0 đến 4 | empty là 0. |
| showChecklist | (không) | có hoặc không truyền `rules` | |
| label | (không) | `label` | Mặc định "Password strength:". |
| chữ mức độ | (không) | `levelText` | Not set, Weak, Fair, Good, Strong. |
| 4 điều kiện | (không) | `getPasswordRules(value)` | 8 ký tự, chữ hoa, chữ số, ký tự đặc biệt. |

## Khác (có lý do)

- Khe giữa icon và chữ điều kiện là 6 (spacing-sm) như Figma.
- Mức độ do `getPasswordStrength` tính theo số điều kiện đạt (chuỗi có chữ ít nhất mức 1); dự án cần đo thật thì thay bằng thư viện riêng và truyền `strength`.
- Khi hiện chữ, ô thành type text: icon lỗi vẫn ẩn để chừa chỗ nút mắt.

## Lên Stable (17/12/2026)

Claude tự duyệt theo A13. Trang so Figma và code (5 mức độ mạnh): https://claude.ai/artifact/67uWpcFEDoyeXAeQenUiNC
- Khớp từng px; không đổi code. Ô PasswordInput dựng trên Input group (đã Stable).

## Trong form (29/12/2026, Claude tự duyệt theo A13)

- Nhập lại thì mật khẩu đang hiện được che lại, báo qua `onVisibleChange(false)`.
- `onBlur` là của ô chữ: sang nút hiện mật khẩu là đã rời ô.

## Màu icon (30/12/2026, Claude tự duyệt theo A13)

Đọc lại Figma kèm các ô icon đang ẩn, sửa code cho khớp. Bảng chung: ui-rules B31.

- Con mắt `fg-tertiary`, đậm hơn icon của Icon button tertiary một bậc; 16 px ở xs, sm, 20 px ở md, lg.
