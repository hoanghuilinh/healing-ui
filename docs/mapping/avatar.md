# Avatar: bảng ánh xạ (A11 bước 1 đến 3)

Đọc [Avatar 14237:8818](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=14237-8818) (220 biến thể: `content` image · initials · placeholder, `size` 2xs đến 6xl, `shape` circle · rounded, `color` 8 màu cho initials; `showTopStatus`, `showBottomStatus`, `initials`), Avatar status bottom 14237:11625, Avatar status top 14237:11641, Avatar status icon 11008:45024, Avatar empty icon 14350:66486, Avatar profile photo 1217:108477 ngày 16/12/2026.

**Trạng thái: Stable (16/12/2026, Claude tự duyệt theo A13 trang so Figma và code 5 hàng https://claude.ai/artifact/1dn3zhjHBVQCu8bopovmRt: khớp cỡ, màu, viền, bóng, vị trí badge; lệch nhỏ: verified là vòng tròn chứa icon thay vì hình con dấu, chấm không có Reflection); code `registry/healing/ui/avatar.tsx`, trang `/docs/components/avatar`.**

Nguồn: shadcn bản Base UI (`avatar.tsx`: `Avatar` size sm · default · lg, `AvatarImage`, `AvatarFallback`, `AvatarBadge` là span tự tô, `AvatarGroup`, `AvatarGroupCount`), docs Base UI Avatar (Root span, Image chỉ hiện khi tải xong, Fallback có `delay`, `onLoadingStatusChange`).

## Số đo Figma

| size | px | bo góc rounded (lớp nền) | lùi lớp nền | viền ngoài | chữ initials | khung status |
|---|---|---|---|---|---|---|
| 2xs | 16 | 4 | 1 | 0.5 | Text xs Medium | 8 |
| xs | 20 | 5 | 1 | 0.5 | Text xs | 10 |
| sm | 24 | 6 | 1 | 0.5 | Text xs | 12 |
| md | 32 | 8 | 1 | 0.5 | Text sm | 16 |
| lg | 40 | 10 | 1 | 0.75 | Text md | 18 |
| xl | 48 | 12 | 1.5 | 0.75 | Text lg | 20 |
| 2xl | 56 | 14 | 2 | 1 | Text lg | 24 |
| 3xl | 64 | 16 | 2 | 1 | Display xs | 28 |
| 4xl | 72 | 18 | 3 | 1 | Display xs | 32 |
| 5xl | 96 | 24 | 4 | 1 | Display sm | 38.4 |
| 6xl | 160 | 40 | 6 | 1 | Display lg | 64 |

- circle: lớp nền tròn, viền border-image 0.5 (5xl, 6xl: 0.75).
- rounded: lớp ngoài bg-primary viền border-secondary_alt; lớp nền lùi vào, bo góc như bảng, viền border-image, bóng shadow-xs (5xl shadow-xl, 6xl shadow-2xl).
- initials: nền utility-*-200, chữ utility-*-800; gray dùng utility-neutral-200 và 700. Placeholder: nền utility-neutral-200, hình người fg-tertiary (hai Ellipse).
- Status bottom (khung 32): vòng bg-primary 20, chấm 12: online fg-success-secondary, busy fg-error-secondary (vạch trắng 6×2), away fg-warning-secondary (khuyết tròn 8), offline nền bg-primary viền 2 utility-neutral-500; company là logomark trên nền trắng. Có lớp Reflection (gradient).
- Status top (khung 32): vòng bg-primary 28, nền 24, icon trắng 16: verified utility-blue-500, pin utility-violet-500, favorite bg-success-solid, add utility-neutral-500, remove utility-red-500; notification là vòng 16 chấm đỏ 12.
- Vị trí: bottom nằm trên đường chéo 45 độ (circle tâm ở 85.36%), rounded lùi về góc; top tâm ở 82.8% ngang, 17.2% dọc.

## Ánh xạ

| # | Mục | shadcn | Figma | Code (Claude tự duyệt theo A13) |
|---|---|---|---|---|
| 1 | Tên | Avatar, AvatarImage, AvatarFallback, AvatarBadge | Avatar + 5 set phụ | Giữ tên shadcn. Ba set status gộp vào `AvatarBadge`, empty icon vào `AvatarFallback`, profile photo là size lớn (bảng mapping). |
| 2 | Size | sm · default · lg | 2xs đến 6xl | `size` 11 cỡ như Figma, mặc định md (32, gần default của shadcn). |
| 3 | Shape | tròn | circle · rounded | `shape` circle · rounded. |
| 4 | content | do phần con | image · initials · placeholder | Không là prop: có `AvatarImage` thì là ảnh, `AvatarFallback` có chữ là initials, không chữ là placeholder. |
| 4b | Số chữ | không giới hạn | 2xs 1 chữ, từ xs 2 chữ | `AvatarFallback` ở 2xs tự lấy chữ đầu (hai chữ rộng hơn khung 16 nên luôn bị cắt). xs vừa hai chữ, trừ cặp rất rộng như "WM". |
| 5 | Màu | không có | color 8 (chỉ initials) | `color` trên Avatar, Fallback đọc qua context. Placeholder luôn gray như Figma. |
| 6 | Badge | span tự tô, bottom-right | status bottom 5, status top 6 | `AvatarBadge` `status` online · offline · busy · away · notification; không status thì icon (children) với `color` blue · violet · green · gray · red; `position` bottom · top. |
| 7 | A11y badge | không có | | Status là role="img" có tên sẵn (Online, Offline, Busy, Away, New notification); icon cần `label`, không có thì aria-hidden. Busy, away, offline khác hình, không chỉ khác màu. |
| 8 | Profile photo | không có | sm 72 · md 96 · lg 160 | size 4xl, 5xl, 6xl kèm `ring`: vành bg-primary 3, 4, 6, viền ngoài 1 border-secondary_alt, bóng không, xl, 2xl; dấu xác minh 20, 24, 32. Tâm dấu nằm trên đường tròn như mọi badge (Figma lùi vào 1.5 đến 2 px ở cỡ 72, 96). |
| 9 | Group | AvatarGroup, AvatarGroupCount | Avatar group | Component riêng, tệp `avatar-group.tsx` ([bảng](avatar-group.md)). |
| 10 | Khác Figma có chủ ý | | Reflection, bóng 3%, Avatar status icon count | Reflection là trang trí gradient, bỏ để chấm gọn khi nhỏ; số đếm dùng `CountBadge`. company, company-placeholder, image-placeholder, verified: xem mục 24/12/2026. |

## Lên Stable (17/12/2026)

Avatar status bottom (AvatarBadge status) Stable, Claude tự duyệt theo A13. Trang so 4 chấm trong khung 32: https://claude.ai/artifact/UfRvjvJ9Ptuz9AX17M5q9r
- Không sửa code. Type company (logo công ty) chưa có: truyền children vào AvatarBadge nếu cần.

## Lên Stable (17/12/2026)

Avatar status top (AvatarBadge position top) Stable, Claude tự duyệt theo A13. Trang so 6 badge trong khung 32: https://claude.ai/artifact/XrQRbivYkAE4su65F8f4d2
- Không sửa code. Giữ: verified của Figma là con dấu răng cưa, code là vòng tròn chứa icon badge-check.

## Lên Stable (17/12/2026)

Avatar empty icon (AvatarFallback trống) Stable, Claude tự duyệt theo A13. Trang so avatar-placeholder khung 40: https://claude.ai/artifact/XWnR2AKc8Qv2RDawiin6fQ
- Không sửa code. Profile photo và status icon giữ Aligned: hai set kiểu cũ khác Avatar mới (FB-83 chờ Linh).

## Avatar label group (17/12/2026)

Avatar label group 82:2793 là Blocks (bảng mapping): trang Avatar có mục Avatar kèm tên, 3 cỡ theo Figma (sm avatar 32, tên Text sm Semibold, dòng phụ xs; md 40, sm, sm; lg 48, md, md; cách 8; tên text-primary, dòng phụ text-tertiary). Test đo cao 36, 40, 48. Figma CS-130. Claude tự duyệt theo A13.

## Hình giữ chỗ công ty và ảnh, con dấu đã xác minh, logo công ty (24/12/2026, Claude tự duyệt theo A13)

Đọc lại 14350:66486, 14237:11641, 14237:11625 bằng Figma API (đường vẽ, biến màu, hiệu ứng).

- `AvatarFallback placeholder="person" · "company" · "image"` (mặc định person) thay cho cách truyền icon tay. Ba hình vẽ lại đúng đường của Figma trong khung 40: công ty là hai toà nhà 19 rộng, cửa sổ 4 bo 0.5, cắt ở đáy; ảnh là khung tranh 20 đặt giữa. Cửa sổ là lỗ thật (evenodd) nên nền màu nào cũng đúng.
- Màu: Figma tô company-placeholder, image-placeholder bằng fg-white vì các khung cũ đặt chúng trên nền utility màu; đặt vào Avatar mới (nền utility-neutral-200) thì gần như không thấy (1,3:1). Code dùng fg-tertiary cho cả ba, như avatar-placeholder; Figma đổi theo ở CS-343.
- `AvatarBadge status="verified"`: con dấu răng cưa đúng Figma (dấu 23, viền ngoài 2 màu bg-primary, dấu tích trắng 10, khung status 32), có tên đọc sẵn "Verified" (đổi được qua LabelsProvider). Trước đây là vòng tròn xanh chứa icon badge-check: hình con dấu nằm trong hình tròn, nhìn thừa một lớp. Cách cũ (children) vẫn chạy.
- `AvatarBadge image`: type company của Figma, khung trắng 20, logo 17.14 phủ kín hình tròn. Khung trắng ở cả nền tối, như Figma, để logo nền trong suốt vẫn rõ. Tên công ty ghi ở `label`.
- away: phần khuyết cắt bằng mask thay cho một hình tròn đè lên, nên mép không còn vệt màu mảnh.
- Giữ như cũ: không vẽ Reflection và bóng shadow-xs 3% (chấm 3 đến 12 px, hai lớp đó chỉ làm màu trạng thái nhạt đi).
- Test: ba hình khác nhau và ẩn với trình đọc, cỡ và viền con dấu ở sáng và tối, logo phủ kín kể cả ảnh nhỏ không vuông (7 phép phá đều bị bắt).

## Vành và một viền ở tương phản cao (26/12/2026, Claude tự duyệt theo A13)

- `ring` (số đo ở hàng 8 của bảng trên): cho ảnh tròn nằm chồng lên ảnh bìa, Figma vẽ thành set riêng Avatar profile photo 1217:108477. Ở code là prop của Avatar, không phải component riêng, vì mọi thứ khác giống hệt.
- `shape="rounded"` ở chế độ tương phản cao: từ 2xs đến 4xl chỉ kẻ khung ngoài, vì khung trong cách nó 1 đến 3 px, kẻ cả hai trông như một nét dày. Cỡ 5xl và 6xl lùi vào 4 và 6 px nên giữ cả hai khung.
