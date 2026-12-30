# Progress: ánh xạ Figma, shadcn và code

Đọc [Progress 1085:57382](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1085-57382) (60 biến thể: `size` sm · md, `label` false · right · top · bottom · top-floating · bottom-floating, `tone` 5; chữ `value`, `label`), [Progress (circle) 1084:2717](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1084-2717) (55: `size` 3xs · 2xs · xs · sm · md · lg, `shape` circle · half-circle, `tone`; `showLabel`) và shadcn Progress bản Base UI ngày 16/12/2026. Claude tự duyệt theo A13.

## Đo từ Figma

- Thanh: rãnh bg-tertiary bo tròn, cao 4 (sm) hoặc 8 (md); đoạn tô fg-brand-primary, fg-quaternary (neutral), fg-success-primary, fg-warning-primary, fg-error-primary. Rộng mặc định 320, Fill theo vùng chứa.
- Chữ: sm Text xs Medium, md Text sm Medium; phần trăm text-secondary, nhãn text-primary.
- right: phần trăm rộng 40 căn phải, cách 12. top: hàng nhãn trái, phần trăm phải, cách thanh 8. bottom: phần trăm dưới căn phải, cách 8. top-floating, bottom-floating: bong bóng 50 × 32 (padding 8 / 12, bo 8, nền bg-primary_alt, viền border-secondary_alt, shadow-lg, chữ Text xs Semibold text-secondary) giữa tâm nằm ở đầu đoạn tô, cách thanh 8 (như Slider; bản top trong Figma từng cách 10 do mũi tên ẩn, CS-356), chừa 40.
- Vòng: 3xs vòng 20 (nét 2) cùng hàng số Text sm Semibold text-primary và nhãn Text sm Medium text-tertiary, cách 8. 2xs vòng 64 (nét 6), số Text sm Semibold ở giữa, nhãn Text xs dưới, cách 4. xs, sm, md, lg: khung 160, 200, 240, 280; vòng 144, 180, 216, 252; nét 16, 20, 24, 28; số Display xs, sm, md, lg Semibold; nhãn Text xs (xs, sm) hoặc Text sm (md, lg) ở trên số. Đầu nét tròn; vòng bắt đầu ở đỉnh, nửa vòng bắt đầu bên trái.
- A11y Figma: role=progressbar, aria-valuenow, min 0, max 100, aria-valuetext "60%"; tên bằng nhãn hoặc aria-label.

## Ánh xạ

| Figma | shadcn | Code | Ghi chú |
|---|---|---|---|
| Progress, Progress (circle) | `Progress` | `Progress` `shape` bar · circle · half-circle | Gộp theo bảng mapping (chỉ khác hình). |
| size | (không) | `size` | bar sm, md; circle 3xs đến lg. |
| tone | (không) | `tone` | |
| label (vị trí) | (tự ghép) | `labelPosition` | Tên label dành cho chữ nhãn. |
| label (chữ), showLabel | `ProgressLabel` | `label` | Cũng là tên đọc (aria-labelledby). |
| value (chữ) | `ProgressValue` | tự hiện từ `value` | |

## Khác (có lý do)

- Không xuất ProgressTrack, ProgressIndicator, ProgressLabel, ProgressValue như shadcn: bố cục nhãn của Figma có 6 kiểu cố định, gói sẵn đỡ sai khoảng cách. Cần bố cục khác thì đề xuất thêm phần con.
- Phần trăm theo `locale` (LabelsProvider hoặc prop) từ 27/12/2026: tiếng Anh, Việt, Nhật vẫn là "60%" như Figma, tiếng Đức "60 %", tiếng Ả Rập "٦٠٪". Trước đó viết cứng "60%", đứng cạnh Meter và lịch đã theo ngôn ngữ thì lệch.

## Lên Stable (17/12/2026)

Trang so Figma và code: thanh 4 hàng https://claude.ai/artifact/MpL14YbPYsrjAsGE8Te5aq, vòng 3 hàng https://claude.ai/artifact/DJDP5vkQoQYcTS9UmDbGnZ. Sửa code: vòng tròn trước đó đặt nét bên trong vòng `ring` nên vòng ngoài nhỏ hơn Figma một độ dày nét (xs 144 thay vì 160); nay bán kính = ring / 2 (nét căn giữa như Figma, vòng ngoài = khung), nửa vòng cao = nửa khung + nửa nét. Sửa Figma CS-118: cung tô nửa vòng là 144° (80% nửa vòng) dù chữ 40%, nay 72°. Lệch còn lại: bong bóng floating bên Figma tràn khỏi khung, code chừa khoảng 40 (có chủ đích); chữ 2xs nửa vòng lệch vài px. Claude tự duyệt theo A13.

## Hạn mức, dung lượng chuyển sang Meter (24/12/2026, Claude tự duyệt theo A13)

progressbar là một việc đi tới 100%; số đo lên xuống được (dung lượng, hạn mức, ngân sách) là meter. Trang Progress không còn ví dụ hạn mức; thanh ngang cho số đo là `Meter shape="bar"`, cùng hình. Vòng tròn cho số đo: `<Progress shape="circle" role="meter">` (Base UI cho phép đổi role, aria-value* giữ nguyên). Set Progress của Figma giữ nguyên, thêm một câu trong mô tả.
